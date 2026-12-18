# Technical Architect Portfolio

A responsive, dark premium portfolio built with React 19, Vite, TypeScript and SCSS. It is a static site; no backend is required.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Personalise before publishing

Update the content in `src/data/portfolio.ts`:

- Name, headline, introduction and contact details
- Skills and technology groups
- Experience timeline
- Project descriptions and outcomes
- Social profile URLs

Replace the sample email and social URLs with your real contact details. The project deliberately uses no profile photo.

## Deploy to GitHub Pages

1. Create a GitHub repository, for example `technical-architect-portfolio`.
2. Push this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Edit `.github/workflows/deploy.yml` and replace `YOUR_REPOSITORY_NAME` with your repository name.
5. Commit and push. GitHub Actions builds the Vite app and publishes `dist`.

For a repository named `YOUR_USERNAME.github.io`, change the workflow's `BASE_PATH` to `/`. For a regular project repository, keep it as `/YOUR_REPOSITORY_NAME/`.

## Notes

- All portfolio copy and project details are editable in `src/data/portfolio.ts`.
- The contact form uses a `mailto:` action and does not require a server.
- Icons are rendered with Lucide React.
- No proprietary UI libraries or paid services are required.
