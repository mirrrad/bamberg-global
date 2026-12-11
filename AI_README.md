# AI Readme

This file serves as a central directory for all Markdown documentation within the repository. Its purpose is to provide any agent interacting with the codebase a clear map of where to find relevant information.

## Documentation Files

### `/assets/brand-assets/brandbook.md`

This document outlines the brand identity for Bamberg Global. It includes guidelines on:

- Brand essence, voice, and tone.
- Logo usage rules for various lockups and mini-brandmarks.
- The official color palette, including swatches and accessibility ratios.
- Typography standards, specifying font families, weights, and line heights.
- Layout systems, detailing grid structure, spacing, and component styling.
- Photography and icon style guides.
- Application examples for web, PDFs, and labels.

### `/CHANGELOG.md`

A log of all notable changes to the project, following the "Keep a Changelog" format. It tracks added, changed, removed, and fixed features for each version, adhering to Semantic Versioning.

### `/PROGRESSIVE_IMAGES.md`

Explains the progressive image loading strategy used in the project. It details how low-quality, blurred placeholders are initially loaded and then replaced with high-resolution versions on scroll, improving performance and user experience.

### `/assets/documents/docs/ACCESSIBILITY.md`

A report on the accessibility improvements made during the codebase refactor. It covers enhancements in semantic HTML, ARIA attributes, image loading, and keyboard navigation. The document also includes a checklist and recommendations for future accessibility testing.

### `/assets/documents/docs/DECISIONS.md`

An architecture decision record (ADR) that logs key technical decisions made during the refactor. It justifies choices such as maintaining a static site architecture, removing dead code, using native lazy loading, and configuring security headers via Netlify.

### `/assets/documents/docs/DESIGN_SYSTEM.md`

Defines the design tokens and component patterns for the Bamberg Global website. It is a comprehensive guide to the visual language, including colors, typography, spacing, border-radius, shadows, and component styles.

### `/assets/documents/docs/OVERVIEW.md`

Provides a summary of the codebase refactor. It details the problems found (dead code, accessibility issues, lack of tooling), the fixes applied, and key metrics before and after the changes. It also lists remaining TODOs and confirms no breaking changes were introduced.

### `/assets/documents/docs/PERF_REPORT.md`

A performance report comparing metrics before and after the refactor. It analyzes improvements in JavaScript size, image loading, and caching, and provides estimated impacts on Lighthouse scores and Core Web Vitals.

### `/assets/documents/docs/REFACTOR_PLAN.md`

The original plan for the codebase refactor, aiming to align the project with enterprise-level standards from Meta and Google. It outlines a phased approach covering JavaScript modularization, performance optimization, accessibility, SEO, and security enhancements.

### `/assets/documents/docs/REFACTOR_SUMMARY.md`

A summary of the completed refactor tasks. It confirms the successful modularization of JavaScript, implementation of a CSS design system, and various performance, SEO, security, and accessibility enhancements.

### `/assets/documents/docs/SECURITY_NOTES.md`

Documents the security enhancements implemented in the project. It details the security headers added via `netlify.toml`, discusses dependency security, and provides best practices for secrets management and input validation.

## Project Structure

This project follows a logical and organized folder structure to improve maintainability and scalability.

```
/
├── .editorconfig
├── .eslintrc.json
├── .gitattributes
├── .gitignore
├── .htmlvalidate.json
├── .npmrc
├── .prettierignore
├── .prettierrc.json
├── .stylelintrc.json
├── netlify.toml
├── package-lock.json
├── package.json
├── CODEX.md
├── README.md
├── .github/
│   └── workflows/
│       └── ci.yml
├── assets/
│   ├── brand-assets/
│   │   ├── brandbook.md
│   │   └── templates/
│   │       ├── email-signature.html
│   │       ├── invoice-header.html
│   │       └── letterhead.html
│   ├── documents/
│   │   ├── docs/
│   │   └── cupping-results/
│   │       ├── coorg/
│   │       │   ├── mm-arabica-a.pdf
│   │       │   ├── mm-arabica-aa.pdf
│   │       │   ├── mm-arabica-pb.pdf
│   │       │   ├── mm-robusta-a.pdf
│   │       │   ├── mm-robusta-aa.pdf
│   │       │   └── mm-robusta-pb.pdf
│   │       └── nagaland/
│   │           ├── naga-arabica-a.pdf
│   │           ├── naga-arabica-aa.pdf
│   │           └── naga-arabica-pb.pdf
│   └── images/
│       ├── favicons/
│       │   ├── apple-touch-icon.png
│       │   ├── favicon-96x96.png
│       │   ├── favicon.ico
│       │   ├── favicon.svg
│       │   ├── mini-mark-512.png
│       │   └── site.webmanifest
│       ├── icons/
│       │   └── coffee-bean-icon-clean.svg
│       ├── logos/
│       │   ├── apeda-logo.png
│       │   ├── coffee-board-logo.png
│       │   ├── dpiit-india-startup-logo.png
│       │   ├── fssai-logo.png
│       │   ├── iec-logo.png
│       │   ├── ksum-logo.svg
│       │   ├── Logo.png
│       │   ├── mini-mark-1c.svg
│       │   ├── mini-mark.png
│       │   ├── mini-mark.svg
│       │   ├── npop-logo.png
│       │   ├── primary.png
│       │   └── wordmark.png
│       ├── pages/
│       │   ├── coorg/
│       │   │   ├── coorg-detail-1.jpg
│       │   │   ├── coorg-gallery-1.jpg
│       │   │   ├── coorg-gallery-2.jpg
│       │   │   ├── coorg-gallery-3.jpg
│       │   │   ├── coorg-gallery-4.jpg
│       │   │   └── coorg.jpg
│       │   ├── home/
│       │   │   ├── about-photo.jpg
│       │   │   ├── contact.jpg
│       │   │   ├── hero-background.jpg
│       │   │   ├── origin-photo.jpg
│       │   │   ├── quality.jpg
│       │   │   └── values-photo.jpg
│       │   └── nagaland/
│       │       ├── naga-detail-1.jpg
│       │       ├── naga-gallery-1.jpg
│       │       ├── naga-gallery-2.jpg
│       │       ├── naga-gallery-3.jpg
│       │       ├── naga-gallery-4.jpg
│       │       └── naga.jpg
│       └── team/
│           ├── anoop.jpg
│           └── mithun.jpg
└── src/
    ├── css/
    │   └── styles.css
    ├── js/
    │   ├── components/
    │   │   ├── contact-floaters.html
    │   │   ├── footer.html
    │   │   ├── header.html
    │   │   └── loader.js
    │   ├── core/
    │   │   ├── constants.js
    │   │   └── utils.js
    │   └── modules/
    │       ├── map.js
    │       ├── modal.js
    │       ├── navigation.js
    │       ├── progressive-images.js
    │       └── scroll.js
    ├── pages/
    │   ├── coorg.html
    │   ├── index.html
    │   └── nagaland.html
    ├── static/
    │   ├── brand-book.html
    │   ├── brand-book.css
    │   ├── data.js
    │   ├── grower-page.css
    │   ├── mockup-nagaland-popup.html
    │   └── script.js
    └── styles/
        ├── components.css
        └── tokens.css
```

## Shop analytics script: keep two copies in sync (Dec 2026)

The shop (Zoho Header Code) no longer loads `https://kavaru.co/src/js/kv-analytics.js`. It runs an inline copy, so a push to this repo can never change code on shop.kavaru.co by itself (security audit finding F1).

Whenever `src/js/kv-analytics.js` changes, in the same pull request:

1. Run `sh scripts/build-zoho-analytics.sh` and commit `zoho/kv-analytics-inline.html`. CI (`zoho-sync` job) fails if you forget.
2. After the PR is merged, in Zoho Commerce: Settings > Online Store > Code > Header Code, replace the block that starts with `<!-- Kavaru analytics + cookie notice: inline copy` with the new file contents, Save, then Online Store > "Update Now".
3. Check a shop page: no request to `kavaru.co/src/js/kv-analytics.js`, the cookie banner shows for a new visitor, and the comment's sha256 matches the repo.
