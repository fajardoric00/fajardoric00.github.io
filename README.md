# Alson Fajardo — Portfolio

Single-page portfolio built with Astro + Tailwind CSS. Static output, no backend.

## Edit content

All text lives in **`src/data/profile.ts`**. Any string starting with `TODO:` shows
on the page as a highlighted box. Replace or delete it before you share the site.

- CV: put your file at `public/cv.pdf`. The "Download CV" button switches on automatically.
- Photo: `src/assets/headshot.jpg`. Images are regenerated from `ProfilePictureLINKEDIN.png` with `npm run assets`.

## Run locally

Requires Node.js 20+ (22 LTS recommended).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serves dist/ at http://localhost:4321
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch.
   `linkedin.pdf` is git-ignored because it contains your phone number.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` (or run the workflow manually under **Actions**). The workflow in
   `.github/workflows/deploy.yml` builds the site and publishes it.
4. The site URL is `https://<username>.github.io/<repo>/`. If you name the repo
   `<username>.github.io`, it is served at the root instead. The base path and absolute
   URLs are set automatically.
