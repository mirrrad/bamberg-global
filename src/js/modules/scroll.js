/**
 * Scroll and animation module
 * Handles scroll-based animations, back-to-top button, and floating actions
 * Following Facebook/Google standards for component organization
 */

import { CONFIG } from '../core/constants.js';
import { $, getScrollPosition, throttle } from '../core/utils.js';

class ScrollManager {
  constructor() {
    this.backToTopButton = $(CONFIG.SELECTORS.BACK_TO_TOP);
    this.floatingPhone = $(CONFIG.SELECTORS.FLOATING_PHONE);
    this.sections = document.querySelectorAll(CONFIG.SELECTORS.SECTIONS);

    this.isPhoneExpanded = false;
    this.init();
  }

  /**
   * Initialize scroll functionality
   */
  init() {
    this.initBackToTop();
    this.initFloatingPhone();
    this.initScrollAnimations();
  }

  /**
   * Initialize back-to-top button
   */
  initBackToTop() {
    if (!this.backToTopButton) return;

    const floatingActions = document.querySelector('.floating-actions');

    const toggleBackToTop = throttle(() => {
      const scrollY = getScrollPosition();

      if (scrollY > CONFIG.SCROLL.BACK_TO_TOP_THRESHOLD) {
        this.backToTopButton.removeAttribute('hidden');
        // Add class to body to trigger CSS for moving floating actions up
        document.body.classList.add('back-to-top-visible');
        // Also add class to floating actions container for more reliable targeting
        if (floatingActions) {
          floatingActions.classList.add('back-to-top-active');
        }
      } else {
        this.backToTopButton.setAttribute('hidden', '');
        document.body.classList.remove('back-to-top-visible');
        if (floatingActions) {
          floatingActions.classList.remove('back-to-top-active');
        }
      }
    }, 100);

    // Initial check
    toggleBackToTop();

    // Update on scroll
    window.addEventListener('scroll', toggleBackToTop, { passive: true });

    // Scroll to top on click
    this.backToTopButton.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  /**
   * Initialize floating phone button
   */
  initFloatingPhone() {
    if (!this.floatingPhone) return;

    const handlePhoneClick = (e) => {
      e.stopPropagation();
      e.stopImmediatePropagation();

      if (!this.isPhoneExpanded) {
        // First click: expand to show phone number
        this.isPhoneExpanded = true;
        this.floatingPhone.classList.add('expanded');
        this.floatingPhone.setAttribute('aria-label', CONFIG.ARIA.PHONE_EXPANDED);
      } else {
        // Second click: initiate call
        window.location.href = `tel:${CONFIG.CONTACT.PHONE}`;
      }
    };

    this.floatingPhone.addEventListener('click', handlePhoneClick);
    this.floatingPhone.addEventListener('touchend', handlePhoneClick, { passive: false });

    // Collapse when clicking outside or after a delay
    document.addEventListener('click', (e) => {
      if (this.isPhoneExpanded && !this.floatingPhone.contains(e.target)) {
        this.collapsePhone();
      }
    });

    // Also collapse on scroll
    window.addEventListener(
      'scroll',
      () => {
        if (this.isPhoneExpanded) {
          this.collapsePhone();
        }
      },
      { passive: true }
    );
  }

  /**
   * Collapse floating phone button
   */
  collapsePhone() {
    this.isPhoneExpanded = false;
    this.floatingPhone.classList.remove('expanded');
    this.floatingPhone.setAttribute('aria-label', CONFIG.ARIA.PHONE_COLLAPSED);
  }

  /**
   * Initialize scroll-based animations
   */
  initScrollAnimations() {
    if (!window.IntersectionObserver) return;

    const observerOptions = {
      threshold: CONFIG.SCROLL.INTERSECTION_THRESHOLD,
      rootMargin: CONFIG.SCROLL.INTERSECTION_ROOT_MARGIN,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe all sections for animation
    this.sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const isInView = rect.top < window.innerHeight - 20 && rect.bottom > 20;

      section.style.transition = `opacity ${CONFIG.ANIMATION.TRANSITION_DURATION}ms ease, transform ${CONFIG.ANIMATION.TRANSITION_DURATION}ms ease`;

      if (!isInView) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
      } else {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      }

      observer.observe(section);
    });

    // Animate hero section immediately
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.style.opacity = '1';
      hero.style.transform = 'translateY(0)';
    }
  }
}

export default ScrollManager;
