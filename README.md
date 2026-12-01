# Renad Alhejaili — Portfolio

موقع أعمال شخصي ثنائي اللغة مبني باستخدام **HTML وCSS وJavaScript فقط**، ومجهز للنشر على GitHub Pages. صُمم لعرض مشاريع حقيقية وأدوار تنفيذية واضحة مع تجربة متجاوبة على الجوال والكمبيوتر.

## Features | المزايا

- ✅ One-page landing portfolio with semantic `header`, `main`, `section`, `article`, `nav` and `footer`.
- ✅ Real projects (8), generated from **`js/data.js`** with a reusable HTML `<template>` — all user-facing project text is rendered with `textContent`.
- ✅ Category filters with **All** and accessible `aria-pressed` state.
- ✅ Skills section generated from the **same separate data file**.
- ✅ Persisted light/dark theme using `localStorage`, across every page.
- ✅ Arabic RTL / English LTR switch, saved across case study navigation.
- ✅ Responsive desktop/tablet/mobile layout tested at 320, 360, 390, 768 and 1440 pixels.
- ✅ Eight real case-study pages, with clear personal contributions and evidence.
- ✅ Four polished achievement cards, generated from `js/achievements-data.js`, each opening an accessible image gallery with original, unretouched photographs.
- ✅ Research paper included as an original PDF with a first-page preview; photos from Hajj Conference, Best Poster Award, Innovation Hackathon, and Amanati are included.
- ✅ Keyboard gallery navigation, full-size original image links, and Arabic/English descriptions.
- ✅ Clickable email, LinkedIn, WhatsApp, phone and CV links.
- ✅ Open Graph and Twitter Card preview metadata; local share-image asset at `assets/og-preview.jpg`.
- ✅ Scroll and hover polish, keyboard focus indications and reduced-motion support.

## Project files

```text
portfolio/
├── index.html                 # Main page; keep this in the repository root
├── 404.html
├── README.md
├── .nojekyll
├── robots.txt
├── js/
│   ├── data.js                # Projects + skills data — edit here, not in HTML
│   └── portfolio.js           # Data rendering, category filters, achievements gallery
├── assets/
│   ├── styles.css             # Shared responsive styles and both themes
│   ├── site.js                # Language, dark mode and contact dialog
│   ├── og-preview.jpg         # Social share preview (1200 × 630)
│   ├── portrait.png
│   ├── hajj-poster-showcase.webp
│   ├── hajj-conference-discussion.webp
│   └── *.webp                 # Eight project covers
└── projects/
    ├── darbi.html
    ├── amanati.html
    └── ...                     # Eight case study pages total
```

## Run locally | التجربة محليًا

Open the **repository folder** in VS Code and run `index.html` using Live Server, or run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

## Publish to GitHub Pages | النشر

> **Important:** Files are prepared but not published automatically by this ZIP.

1. Sign in to GitHub (account previously used for Darbi: **`Renad0Alhejaili`**; verify you are signed into the correct account).
2. Create a repository named **`portfolio`** exactly, and set visibility to **Public**.
3. Upload the **unzipped folder contents**, not the ZIP itself. `index.html` must be at the **root**, alongside `assets`, `js` and `projects`.
4. Open **Settings → Pages** → Build and deployment → **Deploy from a branch** → `main` / `(root)` → **Save**.
5. Once published, the expected URL for the GitHub account above is:
   `https://renad0alhejaili.github.io/portfolio/`
6. Open the real URL on a phone and desktop. Confirm the 8 project cards, filters, dark mode and language switch.
7. Confirm `https://renad0alhejaili.github.io/portfolio/assets/og-preview.jpg` loads. If the GitHub username/repo differs, update `og:image`, `og:url`, `canonical` and `twitter:image` in `index.html` to match the **actual published URL**.
8. Send the **published** site URL to yourself on WhatsApp (or another app that displays a link preview), wait for the image/title to load, and take a **real screenshot** of the link-preview card. Save it as `Renad_Preview.png`. Do **not** submit `og-preview.jpg` as the screenshot — the bootcamp requests a screenshot of the actual link preview.
9. Submit **(a) the live GitHub Pages link and (b) the screenshot** on Pathy before **Tuesday, December 1, 2026, 7:00 PM (Saudi time)**: https://learn.pathy.sa/join/2mdd73p7wkp2jhmkn5hr

If the web GitHub uploader struggles with folders, upload via Git:

```bash
git init
git add .
git commit -m "Build bilingual personal portfolio for Zero to Portfolio bootcamp"
git branch -M main
git remote add origin https://github.com/Renad0Alhejaili/portfolio.git
git push -u origin main
```

Only run `git remote add origin` if the repository has no existing remote. Do not overwrite any existing repository accidentally.

## How to edit the portfolio

- **Projects:** Edit the `window.PORTFOLIO_DATA.projects` array in `js/data.js`. Assign an existing category (`app`, `ux`, `web`, `ai`, `systems`) and real case-study path.
- **Skills:** Edit `window.PORTFOLIO_DATA.skills` in `js/data.js`.
- **Colors and themes:** Edit CSS variables and theme overrides in `assets/styles.css`.
- **Personal links:** Check the email, phone, LinkedIn and Google Drive CV links in `index.html`.
- **Images:** Replace photos in `assets/` only with real, authorized images. The existing project covers are presentation visuals, not always app screenshots.

## Official guide checklist (source: organizer's Final Project Guide)

| Required item | Prepared locally | Needs publication? |
|---|---|---|
| Seven base sections / genuine content | ✅ | — |
| At least three data-driven projects | ✅ Eight | — |
| Category filters incl. All | ✅ | — |
| Persisted dark mode | ✅ | — |
| 360px mobile layout | ✅ Tested | Verify on real phone |
| Open Graph preview card | ✅ Image + markup | **Live HTTPS / actual share screenshot** |
| Creative interaction | ✅ Gallery, language, phone modal | — |
| Published on GitHub Pages | ⚠️ Not yet published | **Required** |
| Pathy link + preview screenshot | ⚠️ Not submitted | **Required** |

### Notes for the reviewer

The eight academic/practical case studies distinguish individual contributions from team outcomes. For example: Naïve Bayes is Renad's machine-learning contribution, while SVM was developed by another pair; the sequential part belongs to Renad in the concurrent-computing project. These distinctions are kept intentionally for accuracy.

**This is not copied from the workshop reference site; the presentation, projects, graphics, texts and technical content follow Renad's own portfolio identity.**


## Achievements / الإنجازات

The four cards include: (1) Research Presentation at Hajj Conference & Exhibition 2026 (with original photograph beside the poster), (2) Best Poster at the UQU Injaz Exhibition, (3) Mayda Innovation Hackathon finalist, and (4) Amanati presentation to Holy Makkah Municipality staff.

To edit a title, description, or picture, update `js/achievements-data.js` instead of changing the HTML. All original photographs are included as supplied; no pixels were changed.
