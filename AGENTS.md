# Project

This is Immanuel Peter's portfolio at ipeter.dev, built with Next.js and hosted on Hostess. Its primary audience is engineers and technical recruiters.

# Portfolio content

Treat Immanuel's latest instructions as the source of truth for his background and projects. Existing site copy and external sources may be out of date. Ask when a missing detail would require guessing.

Portfolio facts, projects, experience, open source, and education live in `lib/portfolio.ts` (links in `lib/links.ts`), which feeds the homepage, `/llms.txt`, `/llms.md`, `/profile.md`, and `/api/chat`. Run `npm test` to verify cross-surface invariants.

# Verification

For page, styling, or interaction changes, run the Next.js dev server with `npm run dev`. Open the affected pages in Chrome DevTools, exercise changed interactions, and check for browser errors. Check a narrow viewport when layout changes. Stop the dev server when finished.

For other changes, run the relevant lint or build checks.
