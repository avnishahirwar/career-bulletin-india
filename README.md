# Career Bulletin India

Independent India government-jobs and exam-information portal.

## Current scope

The frontend organizes recruitment and exam information into latest jobs, results, admit cards, answer keys, admissions, syllabi, exam calendars, scholarships and official-source guidance. It includes Hindi/English interface support.

**Important:** The current seed records are visibly marked as sample/demo data. They are not real vacancies, examination results or official deadlines. The portal is independent and is not a government website. No application or fee payment should be made through this demo. Live notices must be checked against the recruiting authority's official source before publication.

## Development

This project uses TanStack Start, React, TypeScript, Vite and Tailwind CSS.

```sh
bun install
bun run dev
```

Run the current checks:

```sh
bun run test
bun run build
```

## Cloudflare Workers deployment

The project is configured for Cloudflare Workers using the Cloudflare Vite plugin and Wrangler.

```sh
bun run build
bunx wrangler deploy
```

The connected Cloudflare Workers Build pipeline is configured to deploy commits from `main`. Feature branches can create previews when preview builds are enabled.

## Content integrity

- Publish a notice only after verifying its official recruitment/exam-authority source.
- Store the canonical official notice URL and the official application URL separately.
- Do not invent vacancy counts, eligibility, fees, age limits, dates or application links.
- Avoid duplicate notices by comparing official URLs and notification identifiers.
- Keep sample data clearly labelled until verified live content replaces it.
