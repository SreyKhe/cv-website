# Personal CV & Cover Letter Website

A static, personal CV/résumé and cover letter site — built with Next.js
(static export), TypeScript, and Tailwind CSS. No backend, no database, no
authentication.

## Editing your content

**Everything you need to change lives in one file:**

```
src/data/profile.ts
```

Update your name, photo, education, experience, projects, skills,
languages, certificates, contact links, and cover letter there — every
page (`/`, `/about`, `/cv`, `/cover-letter`, `/projects`, `/contact`)
renders directly from that data. No other file needs to change for content
updates.

Placeholder text in brackets like `[University Name]` marks content you
should replace with your real information.

To use your own photo, replace `public/profile-photo.svg` with a real
image (e.g. `profile-photo.jpg`) and update `photo` in `profile.ts`
accordingly.

## The CV & Cover Letter print/PDF flow

- `/cv` and `/cover-letter` render an on-screen "paper" (`.a4-page`,
  styled in `src/app/globals.css`) sized to A4 width.
- A **Print / Save as PDF** button on each page calls `window.print()`.
  In the browser print dialog, choose "Save as PDF" as the destination.
- `@page { size: A4; margin: ... }` plus `@media print` rules (in
  `globals.css`) hide the site header/footer/buttons (`print:hidden`),
  remove the on-screen shadow/padding, and mark each CV entry
  `break-inside-avoid` so printing reflows cleanly across multiple pages
  without splitting an entry in half.
- The **"Download CV"** button on the homepage links to `/cv?print=1` —
  `AutoPrint` (a small client component) detects that query param and
  opens the print dialog automatically on load.

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Building the static export

```bash
npm run build
```

`next.config.ts` sets `output: "export"`, so this emits a plain static
site into `out/` — no Next.js server required.

## Deploying to Vercel

1. Push this project to a Git repository.
2. In Vercel, **Add New Project** → import the repo. Vercel auto-detects
   Next.js and serves the static export — no environment variables or
   server functions needed.
3. Deploy.

(Since the output is fully static, it can equally be hosted on any static
file host.)

## Before going live

- [ ] Replace all placeholder text in `src/data/profile.ts`
- [ ] Replace `public/profile-photo.svg` with a real photo
- [ ] Update `siteUrl` in `src/app/layout.tsx` to your real deployed domain (used for SEO metadata)
- [ ] Update your LinkedIn URL in `profile.ts` (`social` array)
- [ ] Add real project screenshots under `public/projects/` and reference them via each project's `image` field
