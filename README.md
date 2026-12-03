# charlea-site

Landing page and privacy policy for Charlea, a Spanish voice trainer for Russian- and
Ukrainian-speaking learners. Astro + Tailwind CSS, a static site for https://charlea.app.

```
npm install
npm run dev        # http://localhost:4321/
npm run build      # static site in dist/
```

## Pages

| Page | Russian | Ukrainian |
|---|---|---|
| Landing | `/` | `/uk/` |
| Privacy policy | `/privacy/` | `/uk/privacy/` |

The privacy policy address goes into the Google Play listing and the Data safety form.

A first-time visitor whose browser is set to Ukrainian is sent from a Russian page to its
Ukrainian twin; a language picked by hand is remembered and wins (`src/layouts/Layout.astro`).

The site has a light and a dark theme. It follows the system until the visitor presses the
button in the header; the choice is remembered. Every phone on the page carries the screen
in both themes of the app, so the screenshots match the theme of the site
(`src/components/Phone.astro`). The dark ones are taken in the app repository by
`node tools/make-screenshots.mjs http://localhost:4393 dark`.

## Texts

Everything shown on the landing lives in `src/i18n.ts`, in both languages. Ukrainian is
typed against Russian, so a missing translation is a build error.

## What comes from the app

Nothing here is drawn by hand. The screenshots, the icon and the policy are made in the
[charlea-mobile](https://github.com/Shimodos/charlea-mobile) repository and copied over.
To refresh them after the app changes (from this folder, with the app checked out next to it
as `transcouch-mobile`):

```powershell
Copy-Item ..\transcouch-mobile\store\screenshots\ru\0[1-5]-*.png src\assets\shots\light\ru
Copy-Item ..\transcouch-mobile\store\screenshots\uk\0[1-5]-*.png src\assets\shots\light\uk
Copy-Item ..\transcouch-mobile\store\screenshots-dark\ru\0[1-5]-*.png src\assets\shots\dark\ru
Copy-Item ..\transcouch-mobile\store\screenshots-dark\uk\0[1-5]-*.png src\assets\shots\dark\uk
Copy-Item ..\transcouch-mobile\store\icon-512.png public\icon-512.png
Copy-Item ..\transcouch-mobile\store\feature-graphic.png public\og.png
Copy-Item ..\transcouch-mobile\store\privacy-policy.ru.md src\policy\privacy.ru.md
Copy-Item ..\transcouch-mobile\store\privacy-policy.uk.md src\policy\privacy.uk.md
```

`public/favicon.svg` repeats the mark from `tools/make-assets.mjs` of the app.

## Deploy

Pushing to `main` builds and publishes the site to GitHub Pages
(`.github/workflows/deploy.yml`). One-time setup in the repository: Settings → Pages →
Source: "GitHub Actions", and the custom domain `charlea.app` on the same page.
