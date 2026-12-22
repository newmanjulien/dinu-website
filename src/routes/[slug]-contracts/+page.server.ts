import { error } from '@sveltejs/kit';
import contractPages from '$lib/data/contract-pages.json';
import type { ContractDownload } from '$lib/components/contracts/ContractDownloads.svelte';
import type { EntryGenerator, PageServerLoad } from './$types';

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

const pages = contractPages as ContractPageEntry[];

function toPossessive(name: string): string {
  return name.endsWith('s') || name.endsWith('S') ? `${name}'` : `${name}'s`;
}

export const entries: EntryGenerator = () => pages.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
  const entry = pages.find((page) => page.slug === params.slug);
  if (!entry) error(404, 'Not found');

  const docs: ContractDownload[] = entry.docs.map((doc) => ({
    title: doc.title,
    description: doc.description,
    href: `/contracts/${doc.file.split('/').map(encodeURIComponent).join('/')}`,
    filename: doc.downloadName ?? doc.file.split('/').pop() ?? doc.file
  }));

  return {
    company: entry.company,
    possessive: toPossessive(entry.company),
    docs
  };
};
