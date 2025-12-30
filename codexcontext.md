# Bamberg Global - Codebase Context

## Project Overview

**Bamberg Global** is a static website for an Indian organic food and coffee export company. The site showcases coffee origins (Coorg, Nagaland), company values, certifications, team, and contact information. It's a single-page application (SPA) with dedicated pages for specific coffee origins.

**Tech Stack:** Vanilla HTML/CSS/JavaScript (ES6 modules), no build process, deployed on Netlify.

## Architecture

### File Structure

```
/
├── index.html              # Main homepage (SPA)
├── coorg.html              # Coorg coffee origin page
├── nagaland.html           # Nagaland coffee origin page
├── styles.css              # Main stylesheet with CSS variables
├── grower-page.css         # Shared styles for origin pages
├── data.js                 # Currently empty (kept for future use)
├── js/
│   ├── main.js             # Application entry point
│   ├── core/
│   │   ├── constants.js    # Centralized config (CONFIG object)
│   │   └── utils.js        # Utility functions ($, $$, throttle, debounce, etc.)
│   ├── modules/
│   │   ├── navigation.js   # Mobile menu, smooth scroll, scroll spy
│   │   ├── modal.js        # Image lightbox/modal functionality
│   │   ├── scroll.js       # Back-to-top, scroll animations
│   │   ├── map.js          # Leaflet map initialization
│   │   └── progressive-images.js  # Progressive image loading
│   └── components/
│       ├── loader.js       # Dynamic component loader (header/footer/floaters)
│       ├── header.html     # Shared header component
│       ├── footer.html     # Shared footer component
│       └── contact-floaters.html  # Floating contact buttons
├── netlify.toml            # Netlify config (security headers, redirects)
└── docs/refactor/          # Documentation from refactoring
```

### Module System

**ES6 Modules:** All JavaScript uses ES6 `import`/`export`. Entry point is `js/main.js` which initializes all modules.

**App Class:** `js/main.js` exports an `App` class that manages module lifecycle:

- Navigation (mobile menu, smooth scrolling, scroll spy)
- Modal (image lightbox)
- ScrollManager (back-to-top button, scroll animations)
- Map (Leaflet OpenStreetMap)
- ProgressiveImages (lazy loading with blur-up effect)

**Component Loader:** `js/components/loader.js` dynamically loads shared components (header, footer, contact floaters) via fetch. Handles path resolution for nested pages.

## Key Patterns & Conventions

### JavaScript

- **Class-based modules:** Each feature is a class (Navigation, Modal, etc.)
- **Constants:** All selectors, config in `js/core/constants.js` (CONFIG object)
- **Utilities:** DOM helpers (`$`, `$$`), performance (`throttle`, `debounce`) in `js/core/utils.js`
- **Error handling:** Try/catch blocks, null checks
- **JSDoc:** All functions documented with JSDoc comments
- **Event delegation:** Uses event listeners, not inline handlers
- **Accessibility:** ARIA attributes, keyboard navigation, focus management

### CSS

- **CSS Variables:** Design tokens in `:root` (colors, fonts, spacing, shadows)
- **Mobile-first:** Responsive design with breakpoints (480px, 768px, 900px, 1200px)
- **BEM-like naming:** Classes use descriptive names (`.grower-card`, `.nav-link`)
- **Design system:** See `docs/refactor/DESIGN_SYSTEM.md` for full token list

### HTML

- **Semantic HTML:** `<main>`, `<nav>`, `<section>`, proper landmarks
- **Accessibility:** ARIA labels, `aria-expanded` for toggles, skip links
- **Performance:** `loading="lazy"` on images, `fetchpriority="high"` on hero
- **SEO:** JSON-LD structured data (Organization, LocalBusiness schemas)

## Design System

### Colors

- **Primary:** `#8b4513` (SaddleBrown) - brand color
- **Text:** `#2f2f2f` (primary), `#666666` (muted)
- **Backgrounds:** `#ffffff`, `#f8f8f8`, `#fafafa`
- **Semantic:** Success green, warning yellow
- **Floating actions:** Phone blue, email ochre, WhatsApp green

### Typography

- **Serif:** `DM Serif Display` - headings
- **Sans:** `Manrope` - body text
- **Accent:** `Quicksand` - buttons, nav
- **Decorative:** `Kalam` - sparingly used
- **Sizes:** Responsive with `clamp()` (H1: 2.6rem-4.8rem, H2: 2.8rem-3.6rem)

### Spacing

- Scale: 0.5rem (XS) → 1rem (SM) → 1.5rem (MD) → 2rem (LG) → 3rem (XL) → 4rem (XXL)
- Section padding: 6rem-8rem vertical

## Key Features

### Navigation

- **Mobile menu:** Toggle button with `aria-expanded`, closes on link click
- **Smooth scrolling:** Anchor links scroll smoothly with offset for navbar
- **Scroll spy:** Highlights active nav link based on scroll position
- **Navbar visibility:** Hides when scrolling past hero, shows on hero
- **Dropdown:** "Our Growers" dropdown (hover on desktop, click on mobile)

### Modal/Lightbox

- **Image modal:** Fullscreen lightbox for grower photos
- **Special handling:** Coorg and Nagaland thumbnails navigate to dedicated pages instead of opening modal
- **Keyboard:** ESC to close, focus management
- **Touch:** Distinguishes taps from scrolls on mobile

### Progressive Images

- **Blur-up effect:** Low-res placeholder (5% scale, blurred) → full-res on scroll
- **IntersectionObserver:** Lazy loads images when near viewport
- **Fallback:** Loads all images immediately if IntersectionObserver unsupported

### Dynamic Components

- **Header/Footer:** Loaded via `loader.js` from `js/components/*.html`
- **Path resolution:** Automatically adjusts paths for nested pages (e.g., `coorg.html`)
- **Link fixing:** Converts `index.html#section` to `#section` on index page
- **Event dispatch:** Fires `headerLoaded` event for modules to re-initialize

### Contact Floaters

- **Floating buttons:** Phone, email, WhatsApp (bottom-right on mobile, fixed on desktop)
- **Email obfuscation:** `[at]` and `[dot]` replaced with `@` and `.` on load (anti-spam)

### Map

- **Leaflet:** OpenStreetMap integration
- **Lazy initialization:** Only initializes if `#map` element exists
- **External dependency:** Loaded from CDN with integrity hash

## Configuration

### CONFIG Object (`js/core/constants.js`)

```javascript
CONFIG = {
  ANIMATION: { MODAL_CLOSE_DELAY, SCROLL_DURATION, TRANSITION_DURATION },
  SCROLL: { BACK_TO_TOP_THRESHOLD, NAVBAR_COMPACT_THRESHOLD, ... },
  GROWERS: { NAGALAND: { src, title, page }, COORG: { src, title, page } },
  SELECTORS: { NAVBAR, NAV_TOGGLE, NAV_MENU, ... },
  ARIA: { NAV_TOGGLE_EXPANDED, NAV_TOGGLE_COLLAPSED, ... },
  CONTACT: { PHONE, EMAIL, WHATSAPP }
}
```

### Netlify Config

- **Security headers:** CSP, X-Frame-Options, HSTS, etc.
- **Cache headers:** Long cache for static assets (CSS, JS, images, fonts)
- **Redirects:** SPA routing (all routes → index.html), favicon redirect

## Development Workflow

### Scripts (`package.json`)

- `npm run lint` - ESLint check
- `npm run lint:fix` - ESLint auto-fix
- `npm run format` - Prettier format
- `npm run format:check` - Prettier check
- `npm run stylelint` - CSS linting
- `npm run validate:html` - HTML validation
- `npm run precommit` - Pre-commit checks

### Code Quality

- **ESLint:** Configured for browser environment
- **Prettier:** Code formatting
- **Stylelint:** CSS linting (standard rules)
- **HTML Validate:** HTML validation

### Browser Support

- **Modern browsers:** ES6 modules required (Chrome 61+, Firefox 60+, Safari 10.1+, Edge 16+)
- **Fallback:** Warning message for non-ES6 browsers
- **Progressive enhancement:** Features degrade gracefully

## Important Notes

### Grower Pages

- **Coorg & Nagaland:** Have dedicated pages (`coorg.html`, `nagaland.html`)
- **Thumbnail behavior:** Clicking thumbnails navigates to page (not modal)
- **Shared styles:** Both use `grower-page.css` for consistency

### Email Protection

- **Obfuscation:** Email addresses use `[at]` and `[dot]` in HTML
- **Decoding:** JavaScript replaces on load (in `main.js` and `loader.js`)
- **Multiple locations:** Both App class and loader handle decoding

### Image Loading

- **Hero image:** `fetchpriority="high"`, `loading="eager"` (above fold)
- **Other images:** `loading="lazy"` (below fold)
- **Progressive:** Images with `data-progressive` or without `data-no-progressive` use blur-up
- **Cert logos:** Use `data-no-progressive` to skip progressive loading

### Accessibility

- **ARIA:** Proper labels, `aria-expanded` for toggles, `aria-hidden` for decorative
- **Keyboard:** Full keyboard navigation, focus management in modals
- **Semantic HTML:** Proper landmarks, skip links
- **Screen readers:** Alt text, descriptive labels

### Performance

- **Resource hints:** `dns-prefetch`, `preconnect` for external resources
- **Lazy loading:** Images, IntersectionObserver for scroll-based loading
- **Throttling:** Scroll events throttled (100ms)
- **Cache:** Long cache headers for static assets

## Common Tasks

### Adding a New Module

1. Create class in `js/modules/`
2. Import in `js/main.js`
3. Initialize in `App.init()`
4. Add to `App.modules` object

### Adding a New Grower

1. Add config to `CONFIG.GROWERS` in `constants.js`
2. Add thumbnail card in `index.html` (growers section)
3. Create dedicated page (e.g., `grower-name.html`)
4. Update `getGrowerConfig()` in `utils.js` if needed

### Modifying Navigation

- **Selectors:** Update `CONFIG.SELECTORS` in `constants.js`
- **Behavior:** Modify `Navigation` class in `js/modules/navigation.js`
- **HTML:** Update `js/components/header.html`

### Styling Changes

- **Use CSS variables:** Check `styles.css` `:root` for available tokens
- **Responsive:** Use mobile-first approach, test at breakpoints
- **Design system:** Follow patterns in `docs/refactor/DESIGN_SYSTEM.md`

## External Dependencies

- **Leaflet 1.9.4:** OpenStreetMap (CDN, integrity hash)
- **Google Fonts:** DM Serif Display, Manrope, Quicksand, Kalam
- **No npm dependencies:** Pure static site, devDependencies only for linting

## Deployment

- **Platform:** Netlify
- **Build:** No build process (static files)
- **Headers:** Security and cache headers in `netlify.toml`
- **Redirects:** SPA routing configured

## Documentation

- `docs/refactor/OVERVIEW.md` - Refactor summary
- `docs/refactor/DESIGN_SYSTEM.md` - Design tokens and patterns
- `docs/refactor/REFACTOR_SUMMARY.md` - Code standards implementation
- `PROGRESSIVE_IMAGES.md` - Progressive image loading details
