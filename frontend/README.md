# Tanishq Kumar — Portfolio

A static React + Vite portfolio deployed on Vercel. No backend, database, API keys, or environment variables are required.

## Local development

From this directory, run `npm ci` and `npm run dev`. Use `npm run build` for a production build and `npm run lint` for code checks.

## Update content

Edit `src/data/portfolio.js` for projects, skills, education, achievements, and links. Project images and the résumé are stored in `public/assets/`. Contact links open the visitor's email app.

## Deployment

Vercel imports the repository root using `../vercel.json`. Push to `main` to publish updates automatically. The admin dashboard and database-backed contact form have been removed; portfolio content is maintained in source control.
