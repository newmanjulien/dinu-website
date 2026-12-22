---
name: create-contract-page
description: >-
  Use this skill when the user asks to create, add, update, or remove a
  company-specific contracts page (/<slug>-contracts) on dinu.co from local
  .docx files. Never call read_file on .docx files; read this SKILL.md first
  and inspect .docx files using scripts/contracts.ts.
---

# Create or Update a Company Contracts Page

Each company page lives at `/<slug>-contracts`, backed by
`src/lib/data/contract-pages.json` and `.docx` files in
`static/contracts/<slug>/`.

## Workflow

1. **Collect inputs**
   - Get the local path(s) to the `.docx` files or folder. (The company name is
     optional—if the user doesn't provide it, infer it from the contracts in
     step 3.)

2. **Inspect the `.docx` files**
   - **Never call `read_file` on `.docx` files** (binary `.docx` rendering can
     fail with a 400 media error). Always use the CLI inspector and quote paths
     that contain spaces or parentheses:
     ```bash
     node scripts/contracts.ts inspect "<path1>" ["<path2>" ...]
     ```
   - Read the extracted headers, comments, and text previews so the company
     name, titles, and descriptions reflect the actual documents rather than
     raw filenames.

3. **Draft metadata and confirm with the user**
   - **Infer the shorthand company name** (if not explicitly given):
     - Look across all inspected headers, body text, emails/domains, and
       filenames for the vendor/provider's defined shorthand (e.g. `("Clay")`),
       brand/product name, or legal entity name.
     - Strip corporate/legal boilerplate (`Inc.`, `LLC`, `Corp.`, `Ltd.`,
       `Labs`, `Technologies`, `Holdings`, etc.) and prefer the short everyday
       brand name used in the contract (e.g. `Clay` rather than
       `Clay Labs, Inc.` or `Clayton Tech`).
     - If the docs are blank templates or have conflicting company names,
       flag the ambiguity and ask the user.
   - Pick a clean lowercase hyphenated `slug` from that shorthand (e.g. `Clay`
     -> `clay` -> `/clay-contracts`).
   - **Check `src/lib/data/contract-pages.json` for an existing entry** with
     that slug:
     - If it already exists, explicitly flag it in your confirmation message
       (listing its current docs) and ask whether to **replace all docs**,
       **merge/update** (preserving untouched docs by passing their existing
       `file` paths, e.g. `acme/Acme-MSA.docx`, back as `sourcePath`), or
       **use a different slug**.
   - Order the documents logically (typically: MSA / Subscription Agreement,
     Order Form, DPA, Mutual NDA, Cheat Sheet / other addenda).
   - For each `.docx`, draft:
     - **Title**: clear document name (e.g. `Master Services Agreement (MSA)`).
     - **Description**: punchy, value-first 1-liner (**~6–9 words / under 50
       characters** so it doesn't truncate on the card). Lead with the concrete
       deal outcome (faster signatures, fewer redlines, less legal
       back-and-forth, pre-answering buyer pushback seen in the comments).
       **Never** describe the mechanism (do not say *"margin notes"*,
       *"comments"*, or *"annotated"*—the FAQ already explains how it works).
       Good examples:
       - *"Cuts redlines in half without touching your terms"*
       - *"Same order form, way less back and forth"*
       - *"Answers privacy questions before legal even asks"*
       - *"Gets signed in a day instead of a week"*
       - *"Handles buyer pushback before it stalls the deal"*
     - **Download filename**: clean `<Company>-<Short-Name>.docx` (e.g.
       `Acme-MSA.docx`).
   - Present the inferred **Company**, **URL** (`/<slug>-contracts`), and doc
     table to the user and **wait for their approval or edits before writing
     any files**.

4. **Apply via the CLI**
   - Pipe the approved JSON payload into `scripts/contracts.ts add` (upserts by
     slug, so the same command works for creating or updating):
     ```bash
     node scripts/contracts.ts add <<'EOF'
     {
       "company": "Acme",
       "slug": "acme",
       "docs": [
         {
           "sourcePath": "/path/to/local/MSA.docx",
           "title": "Master Services Agreement (MSA)",
           "description": "Your MSA, now with helpful margin notes",
           "filename": "Acme-MSA.docx"
         }
       ]
     }
     EOF
     ```
   - To remove a company page entirely, run:
     ```bash
     node scripts/contracts.ts remove <slug>
     ```

5. **Verify and offer to publish**
   - Run `npm run check` to verify Svelte types and contract file references.
   - Run `git status` and show the resulting files and URL
     (`https://dinu.co/<slug>-contracts`).
   - Ask the user if they want to commit and push to deploy (do not push
     without confirmation).
