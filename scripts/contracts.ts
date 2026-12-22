import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

interface ContractDocEntry {
  title: string;
  description: string;
  file: string;
  downloadName?: string;
}

interface ContractPageEntry {
  slug: string;
  company: string;
  docs: ContractDocEntry[];
}

interface AddPayload {
  company: string;
  slug?: string;
  docs: Array<{
    sourcePath: string;
    title: string;
    description: string;
    filename?: string;
  }>;
}

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA_PATH = path.join(ROOT, 'src/lib/data/contract-pages.json');
const CONTRACTS_DIR = path.join(ROOT, 'static/contracts');
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LARGE_FILE_BYTES = 2 * 1024 * 1024;
const PREVIEW_CHARS = 1800;

function fail(message: string): never {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function expandHome(inputPath: string): string {
  if (inputPath === '~') return os.homedir();
  return inputPath.startsWith('~/') ? path.join(os.homedir(), inputPath.slice(2)) : inputPath;
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function sanitizeFilename(raw: string): string {
  const cleaned = path
    .basename(raw.trim())
    .replace(/[<>:"/\\|?*\u0000-\u001f]+/g, '')
    .replace(/\s+/g, '-')
    .replace(/^\.+/, '');
  const stem = cleaned.replace(/\.docx$/i, '');
  if (!stem) fail(`Invalid filename: "${raw}"`);
  return `${stem}.docx`;
}

function formatBytes(bytes: number): string {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function readPages(): ContractPageEntry[] {
  const parsed: unknown = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  if (!Array.isArray(parsed)) fail(`${DATA_PATH} must contain a JSON array.`);
  return parsed as ContractPageEntry[];
}

function writePages(pages: ContractPageEntry[]): void {
  fs.writeFileSync(DATA_PATH, `${JSON.stringify(pages, null, 2)}\n`, 'utf8');
}

function collectDocxPaths(inputs: string[]): string[] {
  const results: string[] = [];
  const walk = (target: string): void => {
    const resolved = path.resolve(expandHome(target));
    if (!fs.existsSync(resolved)) fail(`Path not found: ${target}`);
    const stat = fs.statSync(resolved);
    if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(resolved).sort()) {
        if (!entry.startsWith('.') && !entry.startsWith('~$')) walk(path.join(resolved, entry));
      }
    } else if (stat.isFile() && resolved.toLowerCase().endsWith('.docx')) {
      results.push(resolved);
    }
  };
  for (const input of inputs) walk(input);
  return [...new Set(results)];
}

function xmlToPlainText(xml: string): string {
  return xml
    .replace(/<w:del\b[\s\S]*?<\/w:del>/g, '')
    .replace(/<w:(?:br|cr)\b[^>]*\/>/g, '\n')
    .replace(/<w:tab\b[^>]*\/>/g, ' ')
    .replace(/<\/w:p>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#([0-9]+);/g, (_, dec: string) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function readZipXml(filePath: string, pattern: string): string {
  return execFileSync('unzip', ['-p', filePath, pattern], {
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore']
  });
}

function extractDocxPreview(filePath: string): string {
  const sections: string[] = [];

  try {
    const header = xmlToPlainText(readZipXml(filePath, 'word/header*.xml')).slice(0, 300);
    if (header) sections.push(`Header: ${header}`);
  } catch {
    // No header XML in this docx.
  }

  try {
    const commentsXml = readZipXml(filePath, 'word/comments.xml');
    const count = (commentsXml.match(/<w:comment\b/g) ?? []).length;
    const text = xmlToPlainText(commentsXml);
    if (text) {
      const preview = text.length > 1000 ? `${text.slice(0, 1000)}...` : text;
      sections.push(`Comments (${count}):\n${preview}`);
    }
  } catch {
    // No comments XML in this docx.
  }

  const body = xmlToPlainText(readZipXml(filePath, 'word/document.xml'));
  sections.push(body.length > PREVIEW_CHARS ? `${body.slice(0, PREVIEW_CHARS)}...` : body);
  return sections.join('\n\n');
}

function cmdInspect(args: string[]): void {
  if (args.length === 0) fail('Usage: node scripts/contracts.ts inspect <file-or-dir...>');
  const files = collectDocxPaths(args);
  if (files.length === 0) fail('No .docx files found.');

  for (const filePath of files) {
    const { size } = fs.statSync(filePath);
    const largeWarning = size > LARGE_FILE_BYTES ? ' [WARNING: >2 MB]' : '';
    console.log(`=== ${path.basename(filePath)} (${formatBytes(size)}${largeWarning}) ===`);
    console.log(`Path: ${filePath}`);
    try {
      console.log(extractDocxPreview(filePath));
    } catch (err) {
      console.log(`(Could not extract preview: ${err instanceof Error ? err.message : String(err)})`);
    }
    console.log('');
  }
}

function resolveSourceFile(sourcePath: string): string {
  const direct = path.resolve(expandHome(sourcePath));
  if (fs.existsSync(direct)) return direct;

  const insideContracts = path.resolve(CONTRACTS_DIR, sourcePath);
  if (fs.existsSync(insideContracts)) return insideContracts;

  fail(`Source file not found: ${sourcePath}`);
}

function cmdAdd(): void {
  let payload: AddPayload;
  try {
    payload = JSON.parse(fs.readFileSync(0, 'utf8')) as AddPayload;
  } catch (err) {
    fail(`Invalid JSON on stdin: ${err instanceof Error ? err.message : String(err)}`);
  }

  const company = payload.company?.trim();
  if (!company) fail('Payload requires a non-empty "company".');

  const slug = (payload.slug?.trim() || slugify(company)).toLowerCase();
  if (!SLUG_RE.test(slug)) fail(`Invalid slug "${slug}". Use lowercase letters, numbers, and hyphens.`);
  if (!Array.isArray(payload.docs) || payload.docs.length === 0) {
    fail('Payload requires a non-empty "docs" array.');
  }

  const pages = readPages();
  const existingIndex = pages.findIndex((p) => p.slug === slug);

  const usedFilenames = new Set<string>();
  const resolvedDocs = payload.docs.map((doc) => {
    const title = doc.title?.trim();
    const description = doc.description?.trim();
    if (!title || !description || !doc.sourcePath?.trim()) {
      fail('Every doc requires non-empty "sourcePath", "title", and "description".');
    }

    const src = resolveSourceFile(doc.sourcePath);
    const stat = fs.statSync(src);
    if (!stat.isFile() || !src.toLowerCase().endsWith('.docx')) {
      fail(`Source must be a .docx file: ${src}`);
    }
    if (stat.size > LARGE_FILE_BYTES) {
      console.warn(`Warning: ${path.basename(src)} is ${formatBytes(stat.size)} (>2 MB).`);
    }

    const filename = sanitizeFilename(doc.filename ?? path.basename(src));
    if (usedFilenames.has(filename.toLowerCase())) {
      fail(`Duplicate destination filename "${filename}" for slug "${slug}".`);
    }
    usedFilenames.add(filename.toLowerCase());

    return { src, filename, title, description };
  });

  // Stage into a temp dir first so renames, case-only renames on macOS, swaps, and orphan cleanup are atomic.
  fs.mkdirSync(CONTRACTS_DIR, { recursive: true });
  const targetDir = path.join(CONTRACTS_DIR, slug);
  const tmpDir = fs.mkdtempSync(path.join(CONTRACTS_DIR, `.${slug}-tmp-`));
  try {
    for (const doc of resolvedDocs) {
      fs.copyFileSync(doc.src, path.join(tmpDir, doc.filename));
    }
    fs.rmSync(targetDir, { recursive: true, force: true });
    fs.renameSync(tmpDir, targetDir);
  } catch (err) {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    throw err;
  }

  const entry: ContractPageEntry = {
    slug,
    company,
    docs: resolvedDocs.map(({ title, description, filename }) => ({
      title,
      description,
      file: `${slug}/${filename}`
    }))
  };

  if (existingIndex === -1) pages.push(entry);
  else pages[existingIndex] = entry;
  writePages(pages);

  console.log(`${existingIndex === -1 ? 'Added' : 'Updated'} "${company}" (${resolvedDocs.length} docs).`);
  console.log(`Local: http://127.0.0.1:5173/${slug}-contracts`);
  console.log(`Prod:  https://dinu.co/${slug}-contracts`);
}

function cmdRemove(args: string[]): void {
  const slug = args[0]?.trim().toLowerCase();
  if (!slug || !SLUG_RE.test(slug)) fail('Usage: node scripts/contracts.ts remove <slug>');

  const pages = readPages();
  const next = pages.filter((p) => p.slug !== slug);
  if (next.length === pages.length) fail(`Slug "${slug}" not found.`);

  writePages(next);
  fs.rmSync(path.join(CONTRACTS_DIR, slug), { recursive: true, force: true });
  console.log(`Removed "${slug}" (/${slug}-contracts).`);
}

function cmdValidate(): void {
  const pages = readPages();
  const slugs = new Set<string>();
  let docCount = 0;

  for (const page of pages) {
    if (!page.slug || !SLUG_RE.test(page.slug)) fail(`Invalid slug: "${page.slug}"`);
    if (slugs.has(page.slug)) fail(`Duplicate slug: "${page.slug}"`);
    slugs.add(page.slug);

    if (!page.company?.trim()) fail(`Page "${page.slug}" is missing a company name.`);
    if (!Array.isArray(page.docs) || page.docs.length === 0) {
      fail(`Page "${page.slug}" must have at least one doc.`);
    }

    for (const doc of page.docs) {
      if (!doc.title?.trim() || !doc.description?.trim() || !doc.file?.trim()) {
        fail(`Page "${page.slug}" has a doc with empty title, description, or file.`);
      }
      if (!doc.file.toLowerCase().endsWith('.docx')) {
        fail(`Page "${page.slug}" doc "${doc.file}" must be a .docx file.`);
      }
      const resolved = path.resolve(CONTRACTS_DIR, doc.file);
      if (!resolved.startsWith(`${CONTRACTS_DIR}${path.sep}`)) {
        fail(`Page "${page.slug}" doc "${doc.file}" escapes static/contracts/.`);
      }
      if (!fs.existsSync(resolved)) {
        fail(`Page "${page.slug}" references missing file: static/contracts/${doc.file}`);
      }
      docCount++;
    }
  }

  console.log(`Validated ${pages.length} contract page(s), ${docCount} doc(s).`);
}

const [command, ...rest] = process.argv.slice(2);
switch (command) {
  case 'inspect':
    cmdInspect(rest);
    break;
  case 'add':
    if (rest.length > 0) fail('Usage: node scripts/contracts.ts add < spec.json');
    cmdAdd();
    break;
  case 'remove':
    cmdRemove(rest);
    break;
  case 'validate':
    cmdValidate();
    break;
  default:
    fail('Usage: node scripts/contracts.ts <inspect|add|remove|validate> [args]');
}
