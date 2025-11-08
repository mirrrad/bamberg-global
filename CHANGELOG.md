# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Added ESLint configuration for JavaScript linting
- Added Prettier configuration for code formatting
- Added Stylelint configuration for CSS linting
- Added html-validate for HTML validation
- Added `.editorconfig` for consistent editor settings
- Added `.gitattributes` for consistent line endings
- Added security headers to `netlify.toml`:
  - X-Content-Type-Options
  - X-Frame-Options
  - X-XSS-Protection
  - Referrer-Policy
  - Permissions-Policy
  - Strict-Transport-Security
- Added cache headers for static assets (CSS, JS, images, fonts)
- Added `loading="lazy"` attribute to all below-the-fold images
- Added explicit `width` and `height` attributes to logo image
- Added `<main>` landmark wrapper for better accessibility
- Added `aria-expanded` attribute to mobile menu toggle button
- Added documentation in `docs/refactor/`:
  - OVERVIEW.md
  - PERF_REPORT.md
  - SECURITY_NOTES.md
  - ACCESSIBILITY.md
  - DECISIONS.md

### Changed

- Changed mobile menu toggle from `<div>` to `<button>` for better accessibility
- Updated JavaScript to properly manage `aria-expanded` state on mobile menu toggle
- Updated `.gitignore` to exclude node_modules, build outputs, and environment files

### Removed

- Removed ~150 lines of dead JavaScript code:
  - Products grid population code (no corresponding HTML element)
  - Values grid population code (no corresponding HTML element)
  - Canvas map rendering code (no corresponding HTML element)
  - Contact form handling code (no corresponding HTML element)
- Removed unused data structures from `data.js` (kept file as empty object for future use)

### Fixed

- Fixed accessibility issue: mobile menu toggle now uses proper button semantics
- Fixed accessibility issue: added main landmark for screen readers
- Fixed performance issue: added lazy loading to images
- Fixed CLS risk: added explicit dimensions to logo image

## [1.0.0] - 2025-01-XX

### Added

- Initial website launch
- Hero section with background image
- About section
- Values section
- Our Growers section with image lightbox
- Quality/Certifications section
- Team section
- Contact section
- Footer with navigation links
- Mobile-responsive navigation
- Smooth scrolling
- Intersection Observer animations
- Floating contact badge

[Unreleased]: https://github.com/mirrrad/bamberg-global/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/mirrrad/bamberg-global/releases/tag/v1.0.0
