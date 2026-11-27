# Safal Kunwar — Portfolio

A responsive portfolio built with React, TypeScript, Vite, and Framer Motion. It presents Safal’s education, teaching and research experience, selected software projects, verified project technologies, a lightweight interactive 3D technology map, certificates, and athletics.

## Run locally

```sh
npm ci
npm run dev
```

Check types with `npm run check` and create a production build with `npm run build`. The site output is written to `dist/public`.

## Resume

The site serves the one-page PDF at `/cv/safal-kunwar-cv.pdf`. The editable DOCX and its generator are in `resume/`. With Python installed, add the two generator packages and rebuild both files:

```sh
python -m pip install python-docx reportlab
python resume/build_cv.py
```

## Publish

The GitHub Actions workflow in `.github/workflows/deploy.yml` publishes the site to GitHub Pages when `main` is updated. The existing `CNAME` file sets the custom domain to `safal9.com.np`.

## Update portfolio content

Edit `client/src/content/portfolio.ts` to update the profile, experience, project links, skill groups, certificates, and athletics. Update `resume/build_cv.py` as well when changing the information shared with the downloadable resume. Check `CONTENT-TO-COMPLETE.md` before adding missing education dates, internship details, research documents, or optional contact material. Do not add unsupported dates, qualifications, numbers, or achievements.
