/**
 * Shared Component Loader
 * Loads footer and contact floaters into all pages
 */

(function () {
  'use strict';

  // True on kavaru.co (and on the /kavaru-index.html preview page)
  const isKavaruSite = () =>
    /(^|\.)kavaru\.co$/.test(window.location.hostname) ||
    window.location.pathname.startsWith('/kavaru-index');

  // Load component HTML into target element
  const loadComponent = async (componentName, targetId) => {
    try {
      const componentPath = `/src/js/components/${componentName}.html`;
      const response = await fetch(componentPath);
      if (!response.ok) {
        throw new Error(`Failed to load ${componentName}: ${response.statusText}`);
      }
      let html = await response.text();
      const target = document.getElementById(targetId);
      if (target) {
        const isIndexPage =
          window.location.pathname.endsWith('index.html') ||
          window.location.pathname === '/' ||
          window.location.pathname.endsWith('/');

        // Fix footer links for index.html (use # instead of index.html#)
        if (componentName === 'footer' && isIndexPage) {
          html = html.replace(/href="index\.html#/g, 'href="#');
        }

        // Update current year in footer
        if (componentName === 'footer') {
          const currentYear = new Date().getFullYear();
          html = html.replace(
            /<span id="current-year">\d{4}<\/span>/,
            `<span id="current-year">${currentYear}</span>`
          );
        }

        // Fix header links for index.html (use # instead of index.html#)
        if (componentName === 'header' && isIndexPage) {
          html = html.replace(/href="index\.html#/g, 'href="#');
          html = html.replace(/href="index\.html"/g, 'href="#"');
        }

        // kavaru.co: swap in the KAVARU logo and add a Shop link (bambergglobal.com unchanged)
        if (componentName === 'header' && isKavaruSite()) {
          html = html
            .replace(
              /src="\/assets\/images\/logos\/bamberg-og-logo\.png"/,
              'src="https://lyra.zohoecommerce.com/60098124143/settings-images/logo-1795854360008.png"'
            )
            .replace('alt="Bamberg Global"', 'alt="KAVARU"')
            .replace('aria-label="Bamberg Global - Home"', 'aria-label="KAVARU - Home"')
            .replace('class="logo-image"', 'class="logo-image logo-kavaru" style="filter:brightness(0)"')
            .replace('width="1044"', 'width="800"')
            .replace('height="239"', 'height="184"')
            .replace(
              /(<a href="(?:\/)?#home" class="nav-link" data-nav-link>Home<\/a>\s*<\/li>)/,
              '$1\n        <li class="nav-item">\n          <a href="/#shop" class="nav-link" data-nav-link>Shop</a>\n        </li>'
            );
        }

        target.innerHTML = html;

        // Re-initialize any scripts that depend on the loaded content
        if (componentName === 'contact-floaters') {
          initContactFloaters();
          decodeEmailLinks(); // Decode email addresses after loading
        }

        // Decode email links after header loads (in case email is in header)
        if (componentName === 'header') {
          decodeEmailLinks();
        }

        if (componentName === 'header') {
          // Dispatch event so Navigation module can re-initialize if needed
          window.dispatchEvent(new CustomEvent('headerLoaded'));

          // Re-initialize Navigation module if it exists (for main page)
          if (window.App && window.App.modules && window.App.modules.navigation) {
            window.App.modules.navigation.initNavbarVisibility();
            // Re-initialize dropdown menu
            if (window.App.modules.navigation.initDropdownMenu) {
              window.App.modules.navigation.initDropdownMenu();
            }
          }

          // Basic nav toggle for pages without Navigation.js (grower pages)
          if (!window.App) {
            initBasicNavToggle();
          }
        }
      }
    } catch (error) {
      console.error(`Error loading ${componentName}:`, error);
    }
  };

  // Decode email links (anti-spam protection)
  const decodeEmailLinks = () => {
    const emailLinks = document.querySelectorAll('.email-link[data-email]');
    emailLinks.forEach((link) => {
      const obfuscated = link.getAttribute('data-email');
      if (obfuscated) {
        const decoded = obfuscated.replace(/\[at\]/g, '@').replace(/\[dot\]/g, '.');
        const subject = link.getAttribute('data-subject');
        // Build mailto URL with optional subject
        const mailtoUrl = subject ? `mailto:${decoded}?subject=${subject}` : `mailto:${decoded}`;
        link.href = mailtoUrl;
        // Update aria-label if it contains the email
        const ariaLabel = link.getAttribute('aria-label');
        if (ariaLabel && ariaLabel.includes('@')) {
          link.setAttribute(
            'aria-label',
            ariaLabel.replace(/contact@bambergglobal\.com/g, decoded)
          );
        }
      }
    });
  };

  // Initialize contact floaters functionality
  const initContactFloaters = () => {
    const phoneButton = document.getElementById('floating-phone');
    if (phoneButton) {
      phoneButton.addEventListener('click', function () {
        window.location.href = 'tel:+918848421012';
      });
    }
  };

  // Basic nav toggle for pages without Navigation.js module
  const initBasicNavToggle = () => {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', function () {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded ? 'true' : 'false');
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
      });

      // Close menu when clicking on a nav link (except dropdown)
      const navLinks = navMenu.querySelectorAll('.nav-link:not(.nav-link-dropdown)');
      navLinks.forEach((link) => {
        link.addEventListener('click', function () {
          navMenu.classList.remove('active');
          navToggle.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });

      // Initialize dropdown menu
      initDropdownMenu();
    }
  };

  // Initialize dropdown menu for Our Growers
  const initDropdownMenu = () => {
    const dropdown = document.querySelector('.nav-item-dropdown');
    if (!dropdown) return;

    const dropdownLink = dropdown.querySelector('.nav-link-dropdown');
    const dropdownMenu = dropdown.querySelector('.dropdown-menu');

    if (!dropdownLink || !dropdownMenu) return;

    // Check if mobile
    const checkMobile = () => window.matchMedia('(max-width: 768px)').matches;

    // Mobile: toggle on click, prevent navigation
    if (checkMobile()) {
      dropdownLink.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        dropdown.classList.toggle('active');
      });

      // Close dropdown when clicking outside
      document.addEventListener('click', function (e) {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove('active');
        }
      });
    }
    // Desktop: dropdown shows on hover via CSS, clicking navigates normally
  };

  // Load components when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      loadComponent('header', 'shared-header');
      loadComponent('footer', 'shared-footer');
      loadComponent('contact-floaters', 'shared-contact-floaters');
    });
  } else {
    loadComponent('header', 'shared-header');
    loadComponent('footer', 'shared-footer');
    loadComponent('contact-floaters', 'shared-contact-floaters');
  }
})();
