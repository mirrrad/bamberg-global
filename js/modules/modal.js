/**
 * Modal/Lightbox module
 * Handles image modal functionality for grower photos
 * Following Facebook/Google standards for component organization
 */

import { CONFIG } from '../core/constants.js';
import { $, $$, getDataAttribute, getGrowerConfig, openInNewTab } from '../core/utils.js';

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

      // Handle both click and touch events for mobile compatibility
      const handleGrowerClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        if (growerConfig) {
          // Open dedicated page in new tab
          openInNewTab(growerConfig.page, growerConfig.page);
          return false;
        } else {
          // Toggle modal for other growers
          if (!this.modal.hasAttribute('hidden') && this.currentOpenSrc === src) {
            this.close();
          } else {
            this.open(src, title, desc);
          }
        }
      };

      thumb.addEventListener('click', handleGrowerClick, { capture: true });
      thumb.addEventListener('touchend', handleGrowerClick, { capture: true, passive: false });

      thumb.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (growerConfig) {
            openInNewTab(growerConfig.page, growerConfig.page);
          } else {
            if (!this.modal.hasAttribute('hidden') && this.currentOpenSrc === src) {
              this.close();
            } else {
              this.open(src, title, desc);
            }
          }
        }
      });
    });
  }

  /**
   * Initialize close handlers
   */
  initCloseHandlers() {
    // Close button
    if (this.modalClose) {
      this.modalClose.addEventListener('click', () => {
        this.close();
      });
    }

    // Click outside modal to close
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.close();
        }
      });
    }

    // Click modal content to close
    if (this.modalContent) {
      this.modalContent.addEventListener('click', (e) => {
        if (e.target === this.modalContent || e.target === this.modalImg) {
          this.close();
        }
      });
    }
  }

  /**
   * Initialize keyboard handlers
   */
  initKeyboardHandlers() {
    window.addEventListener('keydown', (e) => {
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

    // Animate out
    this.modal.classList.remove('open');

    // Small delay to allow CSS transition, then hide
    setTimeout(() => {
      this.modal.setAttribute('hidden', '');
      document.body.style.overflow = '';

      // Clean up
      if (this.modalImg) {
        this.modalImg.src = '';
      }
      if (this.modalTitle) {
        this.modalTitle.textContent = '';
      }
      if (this.modalDesc) {
        this.modalDesc.innerHTML = '';
      }
      if (this.modalContent) {
        this.modalContent.style.backgroundImage = '';
      }

      this.currentOpenSrc = null;
    }, CONFIG.ANIMATION.MODAL_CLOSE_DELAY);
  }
}

export default Modal;
