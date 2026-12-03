# Zhihu Xu academic website

Website: https://zhihu3456.github.io/Personal_website/

A bilingual English/Chinese static academic website, with visual inspiration from Dominic Royé’s academic site. Content is based on the academic CV supplied by Zhihu Xu. No framework or third-party runtime dependencies.

## Run locally

```sh
npm run build
npm run dev
```

Open http://127.0.0.1:4173. Rebuild after editing source files, then reload the browser.

## Update content

- `data.mjs`: biography, bilingual text, profiles, publications, and dated citation metrics.
- `render.mjs`: page templates.
- `engagement.mjs`: bilingual AIHW, Ambulance Victoria, policy and industry report citations, research coverage, youth statement and primary care training citations, scholarship support, and open analysis code links. Sources checked in November–December 2026.
- `style.css`: visual design and responsive layouts.
- `app.js`: language switch, publication filters, citation copying, and mobile navigation.
- `assets/portrait.jpg`: supplied portrait, displayed with CSS cropping.
- `assets/Zhihu_Xu_Academic_CV.docx`: supplied downloadable CV.

Run `npm run check` and `npm run build` after changes. The generated `dist/` directory can be deployed to any static host. All six pages are rendered as HTML at build time; no JavaScript is needed to read the English content. JavaScript enables switching languages, filtering publications, and copying citations. Language choice is stored locally when storage is available.

## Content provenance

Biographical facts, academic history, selected publications, author order, DOI links, and profile URLs come from the academic CV supplied by Zhihu Xu. The 63 publications, 764 citations, h-index 16, and i10-index 21 are CV-reported Google Scholar metrics as of 29 September 2026, not live metrics. The outdoor portrait was supplied by Zhihu Xu on 27 November 2026. The abstract radial illustration is generated locally and represents no measured dataset. No reference-site text or assets are reused.

The Nature Health paper has no DOI in the supplied CV, so no DOI is guessed. Publication titles remain in their original English when switching to Chinese.

## GitHub Pages

The included Actions workflow builds and deploys `dist/`. After pushing this project to your GitHub repository, select **Settings → Pages → Source → GitHub Actions**. The workflow deploys on pushes to `main` or manual dispatch. Relative asset and navigation URLs support both a user site and a project site. The source repository is https://github.com/zhihu3456/Personal_website.
