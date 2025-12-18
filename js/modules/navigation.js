/**
 * Navigation module
 * Handles mobile menu toggle, smooth scrolling, and scroll spy
 * Following Facebook/Google standards for component organization
 */

import { CONFIG } from '../core/constants.js';
import { $, $$, scrollToElement, throttle, supportsIntersectionObserver } from '../core/utils.js';

class Navigation {
  constructor() {
    this.navbar = $(CONFIG.SELECTORS.NAVBAR);
    this.navToggle = $(CONFIG.SELECTORS.NAV_TOGGLE);
    this.navMenu = $(CONFIG.SELECTORS.NAV_MENU);
    this.navLinks = $$(CONFIG.SELECTORS.NAV_LINKS);
    this.heroSection = $(CONFIG.SELECTORS.HERO_SECTION);
    this.anchorLinks = $$(CONFIG.SELECTORS.ANCHOR_LINKS);
    this.sections = $$(CONFIG.SELECTORS.SECTIONS);

    this.isMenuOpen = false;
    this.init();
  }

  /**
   * Initialize navigation functionality
   */
  init() {
    if (!this.navToggle || !this.navMenu) {
      // If navbar not loaded yet (dynamically loaded), wait for headerLoaded event
      window.addEventListener(
        'headerLoaded',
        () => {
          // Re-query elements after header loads
          this.navbar = $(CONFIG.SELECTORS.NAVBAR);
          this.navToggle = $(CONFIG.SELECTORS.NAV_TOGGLE);
          this.navMenu = $(CONFIG.SELECTORS.NAV_MENU);
          this.navLinks = $$(CONFIG.SELECTORS.NAV_LINKS);
          if (this.navToggle && this.navMenu) {
            this.initMobileMenu();
            this.initSmoothScrolling();
            this.initScrollSpy();
            this.initNavbarVisibility();
          }
        },
        { once: true }
      );
      return;
    }

    this.initMobileMenu();
    this.initSmoothScrolling();
    this.initScrollSpy();
    this.initNavbarVisibility();
  }

  /**
   * Initialize mobile menu toggle
   */
  initMobileMenu() {
    this.navToggle.addEventListener('click', () => {
      this.toggleMobileMenu();
    });

    // Close mobile menu when clicking on a link (except dropdown)
    this.navLinks.forEach((link) => {
      if (!link.classList.contains('nav-link-dropdown')) {
        link.addEventListener('click', () => {
          this.closeMobileMenu();
        });
      }
    });

    // Initialize dropdown menu
    this.initDropdownMenu();
  }

  /**
   * Initialize dropdown menu for Our Growers
   */
  initDropdownMenu() {
    const dropdown = document.querySelector('.nav-item-dropdown');
    if (!dropdown) return;

    const dropdownLink = dropdown.querySelector('.nav-link-dropdown');
    const dropdownMenu = dropdown.querySelector('.dropdown-menu');

    if (!dropdownLink || !dropdownMenu) return;

    // Always allow navigation to #growers section on click
    // The link should work like other navigation links
    // Dropdown menu shows on hover (desktop) or can be accessed via submenu items

    // Close mobile menu when navigating
    dropdownLink.addEventListener('click', () => {
      this.closeMobileMenu();
    });
  }

  /**
   * Toggle mobile menu
   * When opened, shows all nav items (including those hidden by CSS overflow)
   */
  toggleMobileMenu() {
    if (!this.navMenu || !this.navToggle) return;

    const wasOpen = this.isMenuOpen;
    this.isMenuOpen = !this.isMenuOpen;

    if (this.isMenuOpen) {
      // Show all nav items in the menu (they may be hidden in the nav bar by CSS)
      const allNavItems = this.navMenu.querySelectorAll(
        '.nav-item-1, .nav-item-2, .nav-item-3, .nav-item-4, .nav-item-5, .nav-item-6, .nav-item-7'
      );
      allNavItems.forEach((item) => {
        // Force display when menu is open, overriding CSS media query hides
        item.style.display = '';
        if (item.classList.contains('nav-item-dropdown')) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'block';
        }
      });
    } else {
      // When closing, let CSS media queries control visibility again
      const allNavItems = this.navMenu.querySelectorAll(
        '.nav-item-1, .nav-item-2, .nav-item-3, .nav-item-4, .nav-item-5, .nav-item-6, .nav-item-7'
      );
      allNavItems.forEach((item) => {
        item.style.display = ''; // Reset to let CSS control
      });
    }

    this.navMenu.classList.toggle('active');
    this.navToggle.classList.toggle('active');
    this.navToggle.setAttribute('aria-expanded', this.isMenuOpen ? 'true' : 'false');
    this.navToggle.setAttribute(
      'aria-label',
      this.isMenuOpen ? CONFIG.ARIA.NAV_TOGGLE_EXPANDED : CONFIG.ARIA.NAV_TOGGLE_COLLAPSED
    );

    // Prevent body scroll when menu is open
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
  }

  /**
   * Close mobile menu
   */
  closeMobileMenu() {
    if (!this.isMenuOpen) return;

    // Reset item visibility to let CSS control
    const allNavItems = this.navMenu.querySelectorAll(
      '.nav-item-1, .nav-item-2, .nav-item-3, .nav-item-4, .nav-item-5, .nav-item-6, .nav-item-7'
    );
    allNavItems.forEach((item) => {
      item.style.display = ''; // Let CSS media queries control visibility
    });

    this.isMenuOpen = false;
    this.navMenu.classList.remove('active');
    this.navToggle.classList.remove('active');
    this.navToggle.setAttribute('aria-expanded', 'false');
    this.navToggle.setAttribute('aria-label', CONFIG.ARIA.NAV_TOGGLE_COLLAPSED);
    document.body.style.overflow = '';
  }

  /**
   * Initialize smooth scrolling for anchor links
   */
  initSmoothScrolling() {
    this.anchorLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        // Extract anchor hash from href (handles both "#section" and "index.html#section")
        const hashMatch = href.match(/#(.+)$/);
        if (!hashMatch) return;

        const targetId = `#${hashMatch[1]}`;
        const targetElement = $(targetId);
        if (!targetElement) return;

        e.preventDefault();
        this.handleAnchorClick(targetElement);
      });
    });

    // Also handle nav-link-dropdown (Our Growers) to ensure it navigates
    const growersLink = document.querySelector('.nav-link-dropdown[href*="#growers"]');
    if (growersLink) {
      growersLink.addEventListener('click', (e) => {
        const href = growersLink.getAttribute('href');
        const hashMatch = href.match(/#(.+)$/);
        if (!hashMatch) return;

        const targetId = `#${hashMatch[1]}`;
        const targetElement = $(targetId);
        if (!targetElement) {
          // If not on index.html, navigate to index.html first
          if (href.includes('index.html')) {
            window.location.href = href;
            return;
          }
          return;
        }

        e.preventDefault();
        this.handleAnchorClick(targetElement);
      });
    }
  }

  /**
   * Handle anchor link click
   * @param {Element} targetElement - Target section element
   */
  handleAnchorClick(targetElement) {
    // Update navbar visibility based on target section
    if (targetElement.id === 'home' && this.navbar) {
      this.navbar.classList.remove('hidden');
      this.navbar.classList.remove('compact');
    } else if (this.navbar) {
      // Hide navbar completely when navigating to other sections
      this.navbar.classList.add('hidden');
      this.navbar.classList.remove('compact');
    }

    // Use requestAnimationFrame to ensure DOM updates before calculating scroll
    requestAnimationFrame(() => {
      const navHeight =
        this.navbar && !this.navbar.classList.contains('hidden') ? this.navbar.offsetHeight : 0;

      scrollToElement(targetElement, navHeight);
    });
  }

  /**
   * Initialize scroll spy for navigation
   */
  initScrollSpy() {
    const updateActiveNavLink = throttle(() => {
      let current = '';

      this.sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });

      this.navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }, 100);

    window.addEventListener('scroll', updateActiveNavLink, { passive: true });
    updateActiveNavLink(); // Initial call
  }

  /**
   * Initialize navbar visibility based on scroll position
   */
  initNavbarVisibility() {
    // Wait for navbar to be available (in case it's loaded dynamically)
    if (!this.navbar) {
      // Retry if navbar not loaded yet (for dynamically loaded headers)
      setTimeout(() => this.initNavbarVisibility(), 100);
      return;
    }

    if (!this.heroSection) return;

    if (supportsIntersectionObserver()) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Show full navbar when hero section is visible
              this.navbar.classList.remove('hidden');
              this.navbar.classList.remove('compact');
            } else {
              // Hide navbar completely when scrolling past hero section
              this.navbar.classList.add('hidden');
              this.navbar.classList.remove('compact');
            }
          });
        },
        { threshold: 0.05 }
      );
      io.observe(this.heroSection);
    } else {
      // Fallback for older browsers
      const updateNavbarVisibility = throttle(() => {
        const threshold = this.heroSection.offsetTop + this.heroSection.offsetHeight - 10;
        const pastHero = window.pageYOffset > threshold;

        if (pastHero) {
          // Hide navbar completely when past hero section
          this.navbar.classList.add('hidden');
          this.navbar.classList.remove('compact');
        } else {
          // Show full navbar when on hero section
          this.navbar.classList.remove('hidden');
          this.navbar.classList.remove('compact');
        }
      }, 100);

      window.addEventListener('scroll', updateNavbarVisibility, { passive: true });
      window.addEventListener('resize', updateNavbarVisibility);
      updateNavbarVisibility();
    }
  }
}

export default Navigation;
