# abdi.dev

Portfolio of Abdi Guna Setiawan, built with Next.js and Tailwind CSS.

```bash
npm install
npm run dev
```

## Editing content

- Projects: `src/data/projects.js`. Add an image named after the project's `slug` to `public/projects/` (WebP, 16:9). Set `featured: true` to show it as a card on the home page. Leave out `demo` or `source` when there is no link. What its own page says beyond the summary is in `src/data/projectDetails.js`.
- Certificates: `src/data/certificates.js`. All of them are on `/certificates`, each with its own page at its `slug`. The ones marked `featured` are also on the home page.
- Study, work and organisations: `src/data/history.js`, newest first, with the words in both languages.
- Social links and other tools: `src/data/site.js`.
- Colours: the variables at the top of `src/app/globals.css`.

The tool bars and counts on the home page come from the project data.

## Contact form

Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Set the same two variables on Vercel.
