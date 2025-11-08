# Security Notes

**Date:** 2025-01-XX  
**Branch:** `chore/refactor-codebase-wide`

## Security Headers Added

The following security headers have been configured in `netlify.toml`:

### Global Headers (All Routes)

1. **X-Content-Type-Options: nosniff**
   - Prevents MIME type sniffing
   - Protects against content-type confusion attacks

2. **X-Frame-Options: DENY**
   - Prevents the site from being embedded in frames/iframes
   - Protects against clickjacking attacks

3. **X-XSS-Protection: 1; mode=block**
   - Enables XSS filtering in older browsers
   - Note: Modern browsers have built-in XSS protection, but this helps with legacy support

4. **Referrer-Policy: strict-origin-when-cross-origin**
   - Controls referrer information sent with requests
   - Balances privacy and functionality

5. **Permissions-Policy: geolocation=(), microphone=(), camera=()**
   - Disables geolocation, microphone, and camera access
   - This is a static site, so these features aren't needed

6. **Strict-Transport-Security: max-age=31536000; includeSubDomains; preload**
   - Forces HTTPS connections
   - Prevents protocol downgrade attacks
   - Note: Only effective if site is served over HTTPS (Netlify provides this)

### Cache Headers

- **CSS/JS**: `Cache-Control: public, max-age=31536000, immutable`
- **Images**: `Cache-Control: public, max-age=31536000, immutable`
- **Fonts**: `Cache-Control: public, max-age=31536000, immutable`

These headers enable aggressive caching for static assets, improving performance while maintaining security.

## Dependency Security

### Current Dependencies

This is a static HTML/CSS/JS site with **no runtime dependencies**. All dependencies are dev-only:

- `eslint`: Code linting
- `prettier`: Code formatting
- `stylelint`: CSS linting
- `html-validate`: HTML validation

### Security Audit

Run `npm audit` regularly to check for vulnerabilities in dev dependencies:

```bash
npm audit
npm audit fix
```

## Secrets Management

### Current State

- ✅ No secrets in codebase
- ✅ No `.env` files committed
- ✅ `.gitignore` excludes `.env*` files

### Best Practices

1. **Never commit secrets** to the repository
2. **Use environment variables** for any future API keys or secrets
3. **Use Netlify environment variables** for deployment-specific config
4. **Rotate secrets regularly** if any are added in the future

## Content Security Policy (CSP)

**Status:** Not implemented

**Recommendation:** Consider adding a CSP header if the site grows in complexity or uses third-party scripts.

Example CSP for this site:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src 'self' fonts.gstatic.com; img-src 'self' data:; connect-src 'self';
```

**Note:** This site uses inline styles and scripts, so `'unsafe-inline'` is required. For better security, consider extracting inline code to external files.

## Input Validation

### Current State

- ✅ No user input forms (contact section uses mailto/tel links)
- ✅ No dynamic content rendering
- ✅ No XSS vulnerabilities identified

### Future Considerations

If forms are added in the future:

1. **Sanitize all user input** on both client and server
2. **Use Netlify Forms** or similar service (already has code for this, but no form exists)
3. **Validate input** on client and server
4. **Use CSRF tokens** for form submissions
5. **Rate limit** form submissions

## Third-Party Resources

### Google Fonts

- **URL**: `fonts.googleapis.com`, `fonts.gstatic.com`
- **Risk**: Low (trusted CDN)
- **Recommendation**: Consider self-hosting fonts for better privacy and performance

### Netlify

- **Hosting**: Netlify CDN
- **Risk**: Low (trusted platform)
- **HTTPS**: Enabled by default

## Recommendations

1. ✅ **Security headers**: Implemented
2. ✅ **Cache headers**: Implemented
3. ⚠️ **CSP**: Consider adding if site grows
4. ⚠️ **Font hosting**: Consider self-hosting Google Fonts
5. ✅ **Secrets management**: No secrets, properly configured
6. ✅ **Dependency audit**: Run `npm audit` regularly

## Security Checklist

- [x] Security headers configured
- [x] Cache headers configured
- [x] No secrets in codebase
- [x] `.gitignore` properly configured
- [x] No XSS vulnerabilities
- [x] No user input (no validation needed)
- [ ] CSP header (optional, recommended for future)
- [ ] Self-hosted fonts (optional, recommended for privacy)
