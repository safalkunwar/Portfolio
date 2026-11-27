# Safal Kunwar — Portfolio

A responsive portfolio built with React, TypeScript, Vite, and a small amount of Framer Motion. The page presents Safal’s education, teaching and research experience, selected software projects, and technologies drawn from public project repositories.

## Run locally

```sh
npm ci
npm run dev
```

Check types with `npm run check` and create a production build with `npm run build`. The site output is written to `dist/public`.

## Publish

The GitHub Actions workflow in `.github/workflows/deploy.yml` publishes the site to GitHub Pages when `main` is updated. The existing `CNAME` file sets the custom domain to `safal9.com.np`.

## Update portfolio content

Edit `client/src/content/portfolio.ts` to update the profile, experience, project links, and skill groups. Check `CONTENT-TO-COMPLETE.md` before adding missing education dates, internship details, research documents, or optional contact material. Do not add unsupported dates, qualifications, numbers, or achievements.
