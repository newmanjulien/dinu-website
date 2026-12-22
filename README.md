# Dinu Website

SvelteKit marketing site for [dinu.co](https://dinu.co).

## Development

```bash
npm run dev    # Start local dev server (http://127.0.0.1:5173)
npm run check  # Type-check and validate data/contracts
npm run build  # Check + production build
```

## Company Contracts Pages (`/<slug>-contracts`)

Company-specific contracts pages are defined in `src/lib/data/contract-pages.json` with `.docx` files stored under `static/contracts/<slug>/`. Every page is statically prerendered with `noindex, nofollow`.

### Using the AI skill (recommended)

This repo includes a skill at `.agents/skills/create-contract-page/SKILL.md`. Point the agent at a local folder or list of `.docx` files—you don't need to specify the company name:

> Create a contracts page from `~/Desktop/acme-contracts`

The agent will:
1. Inspect the `.docx` headers and body text.
2. Infer the company's short brand name and URL slug (`/<slug>-contracts`).
3. Draft titles, 1-line descriptions, and clean download filenames for your approval.
4. Copy the files into `static/contracts/<slug>/`, update `src/lib/data/contract-pages.json`, and run `npm run check`.

You can also ask the agent to update an existing company's docs or remove a page (e.g. `"Remove the acme contracts page"`).

### Using the CLI directly

```bash
# Preview headers + text from local .docx files or a folder
node scripts/contracts.ts inspect ~/Desktop/acme-contracts

# Create or update (upsert) a company page from JSON on stdin
node scripts/contracts.ts add <<'EOF'
{
  "company": "Acme",
  "docs": [
    {
      "sourcePath": "/path/to/MSA.docx",
      "title": "Master Services Agreement (MSA)",
      "description": "Your MSA, now with helpful margin notes",
      "filename": "Acme-MSA.docx"
    }
  ]
}
EOF

# Remove a company page and its static files
node scripts/contracts.ts remove acme

# Validate all entries and referenced .docx files (also runs in `npm run check`)
node scripts/contracts.ts validate
```
