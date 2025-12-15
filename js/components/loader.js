/**
 * Shared Component Loader
 * Loads footer and contact floaters into all pages
 */

(function () {
  'use strict';

  // Determine base path for component files
  const getBasePath = () => {
    const currentPath = window.location.pathname;
    if (currentPath.includes('/')) {
      const depth = currentPath.split('/').length - 2;
      return depth > 0 ? '../'.repeat(depth) : '';
    }
    return '';
  };

  const basePath = getBasePath();

  // Load component HTML into target element
  const loadComponent = async (componentName, targetId) => {
    try {
      const response = await fetch(`${basePath}js/components/${componentName}.html`);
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

        // Fix header links for index.html (use # instead of index.html#)
        if (componentName === 'header' && isIndexPage) {
          html = html.replace(/href="index\.html#/g, 'href="#');
          html = html.replace(/href="index\.html"/g, 'href="#"');
        }

        target.innerHTML = html;

        // Re-initialize any scripts that depend on the loaded content
        if (componentName === 'contact-floaters') {
          initContactFloaters();
        }

        if (componentName === 'header') {
          // Dispatch event so Navigation module can re-initialize if needed
          window.dispatchEvent(new CustomEvent('headerLoaded'));

          // Re-initialize Navigation module if it exists (for main page)
          if (window.App && window.App.modules && window.App.modules.navigation) {
            window.App.modules.navigation.initNavbarVisibility();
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

      // Close menu when clicking on a nav link
      const navLinks = navMenu.querySelectorAll('.nav-link');
      navLinks.forEach((link) => {
        link.addEventListener('click', function () {
          navMenu.classList.remove('active');
          navToggle.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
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
