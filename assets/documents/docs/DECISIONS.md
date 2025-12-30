# Architecture Decisions

**Date:** 2025-01-XX  
**Branch:** `chore/refactor-codebase-wide`

## Decision Log

This document records architectural decisions made during the codebase refactor.

### ADR-001: Keep Static Site Architecture

**Status:** Accepted  
**Context:** The site is currently a static HTML/CSS/JS site with no build process.

**Decision:** Keep the static site architecture without adding a build process (Webpack, Vite, etc.).

**Rationale:**

- Site is simple and doesn't require complex tooling
- No build process means faster development iteration
- Easier to deploy and maintain
- Current file sizes are manageable without minification

**Alternatives Considered:**

- Add Webpack/Vite for bundling and minification
- Add PostCSS for CSS processing
- Add a static site generator (11ty, Jekyll)

**Consequences:**

- ✅ Simpler development workflow
- ✅ No build step required
- ⚠️ Manual minification if needed in future
- ⚠️ No tree-shaking or code splitting

### ADR-002: Remove Dead Code Instead of Commenting

**Status:** Accepted  
**Context:** Found ~150 lines of unused JavaScript code.

**Decision:** Remove dead code entirely instead of commenting it out.

**Rationale:**

- Dead code adds maintenance burden
- Git history preserves the code if needed
- Cleaner codebase is easier to understand
- No performance impact of commented code, but cleaner is better

**Alternatives Considered:**

- Comment out dead code with explanation
- Keep dead code for "future use"

**Consequences:**

- ✅ Cleaner codebase
- ✅ Reduced file size
- ✅ Easier to maintain
- ⚠️ Code lost if needed later (but git history preserves it)

### ADR-003: Keep data.js as Empty Object

**Status:** Accepted  
**Context:** `data.js` contained unused data structures.

**Decision:** Keep `data.js` file but make it an empty object with a comment explaining why.

**Rationale:**

- File might be used in future
- Maintains existing structure
- Easy to add data back if needed
- Minimal impact (empty object is tiny)

**Alternatives Considered:**

- Delete `data.js` entirely
- Keep all data structures "just in case"

**Consequences:**

- ✅ File structure maintained
- ✅ Easy to extend in future
- ⚠️ Slight confusion if someone expects data (mitigated by comment)

### ADR-004: Use Native Lazy Loading

**Status:** Accepted  
**Context:** Need to improve page load performance.

**Decision:** Use native `loading="lazy"` attribute instead of JavaScript-based lazy loading.

**Rationale:**

- Native lazy loading is supported in all modern browsers
- No JavaScript overhead
- Simpler implementation
- Better performance

**Alternatives Considered:**

- Use Intersection Observer API with JavaScript
- Use a lazy loading library (lozad.js, etc.)

**Consequences:**

- ✅ Better performance (native implementation)
- ✅ No JavaScript overhead
- ✅ Simpler code
- ⚠️ Slight browser support concern (but all modern browsers support it)

### ADR-005: Add Security Headers via Netlify Config

**Status:** Accepted  
**Context:** Need to add security headers to the site.

**Decision:** Configure security headers in `netlify.toml` instead of server-side code.

**Rationale:**

- Netlify handles header configuration
- No code changes needed
- Easier to maintain
- Standard practice for Netlify deployments

**Alternatives Considered:**

- Add headers via `_headers` file
- Add headers via serverless function
- Add headers via HTML meta tags (limited support)

**Consequences:**

- ✅ Easy to configure and maintain
- ✅ Works for all routes automatically
- ✅ No code changes required
- ✅ Standard Netlify practice

### ADR-006: Use Prettier for Code Formatting

**Status:** Accepted  
**Context:** Need consistent code formatting.

**Decision:** Use Prettier with default configuration, integrated with ESLint.

**Rationale:**

- Industry standard
- Automatic formatting
- Integrates well with ESLint
- Minimal configuration needed

**Alternatives Considered:**

- Use ESLint formatting rules only
- Use EditorConfig only
- Manual formatting

**Consequences:**

- ✅ Consistent code style
- ✅ Automatic formatting
- ✅ Less time spent on formatting discussions
- ⚠️ Requires team to use Prettier (but it's standard)

### ADR-007: Keep Inline Styles for Background Images

**Status:** Accepted  
**Context:** Some elements use inline `style` attributes for background images.

**Decision:** Keep inline styles for background images (used in grower cards).

**Rationale:**

- Dynamic content (images loaded from data attributes)
- Inline styles are appropriate for dynamic content
- No security risk (no user input)
- Simpler than CSS custom properties

**Alternatives Considered:**

- Move to CSS custom properties
- Use JavaScript to set CSS classes
- Use `<img>` tags instead of background images

**Consequences:**

- ✅ Simpler implementation
- ✅ Works with dynamic content
- ⚠️ Slightly harder to override with CSS (but not needed)

### ADR-008: Don't Add Build Process Yet

**Status:** Accepted  
**Context:** Considered adding a build process for minification and optimization.

**Decision:** Don't add a build process at this time.

**Rationale:**

- Current file sizes are manageable
- No build process = simpler workflow
- Can add later if needed
- Premature optimization

**Alternatives Considered:**

- Add Webpack for bundling
- Add Vite for faster builds
- Add PostCSS for CSS processing

**Consequences:**

- ✅ Simpler development
- ✅ Faster iteration
- ⚠️ Manual optimization if needed
- ⚠️ No automatic minification

## Future Considerations

### Potential Future Decisions

1. **Add Build Process**: If file sizes grow or optimization becomes critical
2. **Add TypeScript**: If JavaScript complexity increases
3. **Add Testing Framework**: If functionality grows
4. **Add CI/CD Pipeline**: For automated testing and deployment
5. **Convert to Static Site Generator**: If content management becomes complex
6. **Add Image Optimization Pipeline**: If image optimization becomes critical

## Decision Process

All decisions were made with the following priorities:

1. **Simplicity**: Prefer simpler solutions
2. **Maintainability**: Choose solutions that are easy to maintain
3. **Performance**: Consider performance impact
4. **Standards**: Follow industry best practices
5. **Future-proofing**: Consider future needs but don't over-engineer
