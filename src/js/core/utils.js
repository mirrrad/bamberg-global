/**
 * Utility functions
 * Following Google/Facebook standards for utility organization
 */

import { CONFIG } from './constants.js';

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @param {boolean} immediate - Whether to call immediately
 * @returns {Function} Debounced function
 */
export function debounce(func, wait = 300, immediate = false) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
}

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
export function throttle(func, limit = 300) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Safely get element by selector
 * @param {string} selector - CSS selector
 * @param {Element} context - Context element (default: document)
 * @returns {Element|null} Element or null
 */
export function $(selector, context = document) {
  try {
    return context.querySelector(selector);
  } catch (error) {
    console.error(`Invalid selector: ${selector}`, error);
    return null;
  }
}

/**
 * Safely get all elements by selector
 * @param {string} selector - CSS selector
 * @param {Element} context - Context element (default: document)
 * @returns {NodeList} NodeList of elements
 */
export function $$(selector, context = document) {
  try {
    return context.querySelectorAll(selector);
  } catch (error) {
    console.error(`Invalid selector: ${selector}`, error);
    return [];
  }
}

/**
 * Check if element is in viewport
 * @param {Element} element - Element to check
 * @param {number} threshold - Threshold percentage (0-1)
 * @returns {boolean} Whether element is in viewport
 */
export function isInViewport(element, threshold = 0) {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;

  return (
    rect.top >= -rect.height * threshold &&
    rect.left >= -rect.width * threshold &&
    rect.bottom <= windowHeight + rect.height * threshold &&
    rect.right <= windowWidth + rect.width * threshold
  );
}

/**
 * Smooth scroll to element
 * @param {Element|string} target - Target element or selector
 * @param {number} offset - Offset from top in pixels
 */
export function scrollToElement(target, offset = 0) {
  const element = typeof target === 'string' ? $(target) : target;
  if (!element) return;

  const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
  const targetPosition = elementTop - offset;

  window.scrollTo({
    top: Math.max(0, targetPosition),
    behavior: 'smooth',
  });
}

/**
 * Get scroll position
 * @returns {number} Current scroll position
 */
export function getScrollPosition() {
  return window.pageYOffset || document.documentElement.scrollTop;
}

/**
 * Check if browser supports IntersectionObserver
 * @returns {boolean} Whether IntersectionObserver is supported
 */
export function supportsIntersectionObserver() {
  return 'IntersectionObserver' in window;
}

/**
 * Safely get data attribute
 * @param {Element} element - Element to get attribute from
 * @param {string} attribute - Attribute name (without 'data-' prefix)
 * @returns {string|null} Attribute value or null
 */
export function getDataAttribute(element, attribute) {
  if (!element) return null;
  return element.dataset?.[attribute] || element.getAttribute(`data-${attribute}`);
}

/**
 * Check if grower should open in new tab
 * @param {string} src - Image source
 * @param {string} title - Grower title
 * @returns {Object|null} Grower config or null
 */
export function getGrowerConfig(src, title) {
  const { GROWERS } = CONFIG;

  if (src === GROWERS.NAGALAND.src || title === GROWERS.NAGALAND.title) {
    return GROWERS.NAGALAND;
  }

  if (src === GROWERS.COORG.src || title === GROWERS.COORG.title) {
    return GROWERS.COORG;
  }

  return null;
}

/**
 * Open URL in new tab with security best practices
 * @param {string} url - URL to open
 * @param {string} _fallbackUrl - Fallback URL if popup blocked (unused, kept for API compatibility)
 */
export function openInNewTab(url, _fallbackUrl = null) {
  const newWindow = window.open(url, '_blank', 'noopener,noreferrer');

  // If popup blocked, don't redirect main page - let user handle it manually
  // This prevents accidental redirects when popup blockers are active
  if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
    console.warn('Popup blocked. Please allow popups or navigate manually.');
    // Don't redirect - this prevents affecting the main page
  }
}
