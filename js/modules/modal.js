/**
 * Modal/Lightbox module
 * Handles image modal functionality for grower photos
 * Completely rewritten to fix double-opening issue
 */

import { CONFIG } from '../core/constants.js';
import { $, $$, getDataAttribute, getGrowerConfig } from '../core/utils.js';

class Modal {
  constructor() {
    this.modal = $(CONFIG.SELECTORS.IMG_MODAL);
    this.modalContent = $(CONFIG.SELECTORS.IMG_MODAL_CONTENT);
    this.modalImg = $(CONFIG.SELECTORS.IMG_MODAL_IMG);
    this.modalTitle = $(CONFIG.SELECTORS.IMG_MODAL_TITLE);
    this.modalDesc = $(CONFIG.SELECTORS.IMG_MODAL_DESC);
    this.modalClose = $(CONFIG.SELECTORS.IMG_MODAL_CLOSE);
    this.growerThumbs = $$(CONFIG.SELECTORS.GROWER_THUMBS);

    this.currentOpenSrc = null;
    this.isProcessing = false; // Flag to prevent double-clicks
    this.init();
  }

  /**
   * Initialize modal functionality
   */
  init() {
    if (!this.modal || !this.modalContent) return;

    this.initGrowerThumbs();
    this.initCloseHandlers();
    this.initKeyboardHandlers();
  }

  /**
   * Initialize grower thumbnail click handlers
   */
  initGrowerThumbs() {
    if (!this.growerThumbs || this.growerThumbs.length === 0) return;

    this.growerThumbs.forEach((thumb) => {
      const src = getDataAttribute(thumb, 'full');
      const title = getDataAttribute(thumb, 'title');
      const desc = getDataAttribute(thumb, 'desc');

      const growerConfig = getGrowerConfig(src, title);

      // Single unified handler to prevent double-firing
      const handleGrowerClick = (e) => {
        // Prevent double-processing
        if (this.isProcessing) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          return false;
        }

        this.isProcessing = true;

        // Stop all event propagation immediately
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        // Reset processing flag after a short delay
        setTimeout(() => {
          this.isProcessing = false;
        }, 300);

        if (growerConfig) {
          // For Nagaland and Coorg: open dedicated page in new tab ONLY
          // Do NOT allow any navigation in current window
          const newWindow = window.open(growerConfig.page, '_blank', 'noopener,noreferrer');

          if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
            // Popup blocked - do nothing, don't redirect
            console.warn('Popup blocked. Please allow popups to view grower page.');
          }

          return false;
        } else {
          // For other growers: show modal
          if (!this.modal.hasAttribute('hidden') && this.currentOpenSrc === src) {
            this.close();
          } else {
            this.open(src, title, desc);
          }
        }

        return false;
      };

      // Remove any existing listeners first
      const newThumb = thumb.cloneNode(true);
      thumb.parentNode.replaceChild(newThumb, thumb);

      // Add single click listener (not capture phase to avoid conflicts)
      newThumb.addEventListener('click', handleGrowerClick, { once: false });

      // For touch devices, track movement to distinguish taps from scrolls
      let touchStartTime = 0;
      let touchStartX = 0;
      let touchStartY = 0;
      let touchMoved = false;
      
      newThumb.addEventListener(
        'touchstart',
        (e) => {
          touchStartTime = Date.now();
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchMoved = false;
        },
        { passive: true }
      );

      newThumb.addEventListener(
        'touchmove',
        (e) => {
          // Track if touch moved significantly (scrolling)
          if (touchStartX !== 0 && touchStartY !== 0) {
            const deltaX = Math.abs(e.touches[0].clientX - touchStartX);
            const deltaY = Math.abs(e.touches[0].clientY - touchStartY);
            // If moved more than 10px in any direction, consider it a scroll
            if (deltaX > 10 || deltaY > 10) {
              touchMoved = true;
            }
          }
        },
        { passive: true }
      );

      newThumb.addEventListener(
        'touchend',
        (e) => {
          // Only process if touch was quick AND didn't move (actual tap, not scroll)
          const touchDuration = Date.now() - touchStartTime;
          if (touchDuration < 300 && !touchMoved) {
            handleGrowerClick(e);
          }
          // Reset tracking
          touchStartX = 0;
          touchStartY = 0;
          touchMoved = false;
        },
        { passive: false }
      );

      // Keyboard support
      newThumb.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleGrowerClick(e);
        }
      });
    });
  }

  /**
   * Initialize close handlers
   */
  initCloseHandlers() {
    if (this.modalClose) {
      this.modalClose.addEventListener('click', () => {
        this.close();
      });
    }

    // Close on background click
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.close();
        }
      });
    }
  }

  /**
   * Initialize keyboard handlers
   */
  initKeyboardHandlers() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.modal.hasAttribute('hidden')) {
        this.close();
      }
    });
  }

  /**
   * Open modal with content
   * @param {string} src - Image source
   * @param {string} title - Modal title
   * @param {string} desc - Modal description (HTML)
   */
  open(src, title, desc) {
    if (!this.modal || !this.modalContent) return;

    // Prevent modal from opening for Nagaland and Coorg (they use dedicated pages)
    const growerConfig = getGrowerConfig(src, title);
    if (growerConfig) {
      return;
    }

    // If same image is already open, toggle close
    if (!this.modal.hasAttribute('hidden') && this.currentOpenSrc === src) {
      this.close();
      return;
    }

    this.currentOpenSrc = src;

    // Set background image on the content
    if (this.modalContent) {
      this.modalContent.style.backgroundImage = src ? `url('${src}')` : '';
    }

    // Set hidden img src for accessibility
    if (this.modalImg) {
      this.modalImg.src = src || '';
    }

    if (this.modalTitle) {
      this.modalTitle.textContent = title || '';
    }

    if (this.modalDesc) {
      this.modalDesc.innerHTML = desc || '';
    }

    // Show modal
    this.modal.removeAttribute('hidden');
    this.modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Focus management for accessibility
    if (this.modalClose) {
      this.modalClose.focus();
    }
  }

  /**
   * Close modal
   */
  close() {
    if (!this.modal) return;

    this.modal.classList.remove('open');
    document.body.style.overflow = '';

    setTimeout(() => {
      this.modal.setAttribute('hidden', '');
      this.currentOpenSrc = null;
    }, CONFIG.ANIMATION.MODAL_CLOSE_DELAY);
  }
}

export default Modal;
