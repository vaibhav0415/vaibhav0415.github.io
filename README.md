# Portfolio

Personal portfolio of Vaibhav Varshney. Next.js (static export), TypeScript, Tailwind CSS, next-themes and GSAP.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

## Check

```bash
npm run lint && npm test && npm run build && npm run typecheck
```

## Edit content

| What | File |
|---|---|
| Name, about, links, skills, experience | `src/data/profile.ts` |
| Projects | `src/data/projects.ts` |

- Photo: follows the GitHub profile picture.
- Résumé: set `resumeUrl` in the profile to a shareable link.
- Project screenshot: put it in `public/projects/` and set `image` on the project.

## Deploy

In the GitHub repo, set **Settings > Pages > Source** to **GitHub Actions**. Every push to `main` then tests, builds and publishes the site.
