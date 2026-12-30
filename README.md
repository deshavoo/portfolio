# Mostafa Hadeer, portfolio

Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev
npm run build
```

## Where to edit

- `src/lib/profile.ts`: title, contact details, jobs, skills, certifications
- `src/lib/systems.ts`: systems, their `/work/...` pages and the hero requests
- `src/lib/sites.ts`: website gallery, with images in `src/images`
- `src/lib/ui.ts`: headings, buttons and labels in both languages
- `src/lib/arabic.ts`: Arabic text for jobs, systems and websites. Update it with the English files.
- `public/MostafaHadeerZakariaUpCv.pdf`: the CV visitors download

## Environment variables

The contact form uses EmailJS, with default IDs in `next.config.ts`. To override them, set these with either a `NEXT_PUBLIC_` or a `VITE_` prefix:
`EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`.

Set `NEXT_PUBLIC_SITE_URL` if the domain changes. Canonical links, the sitemap and share images use it.

`_old` holds the previous Vite version and the original images. It isn't deployed.
