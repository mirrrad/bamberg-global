/**
 * Main entry point
 * Initializes all application modules
 * Following Facebook/Google standards for application initialization
 */

import Navigation from './modules/navigation.js';
import Modal from './modules/modal.js';
import ScrollManager from './modules/scroll.js';
import { initMap } from './modules/map.js';
import ProgressiveImages from './modules/progressive-images.js';

/**
 * Application class
 * Manages initialization and lifecycle of all modules
 */
class App {
  constructor() {
    this.modules = {
      navigation: null,
      modal: null,
      scroll: null,
      map: null,
      progressiveImages: null,
    };
  }

  /**
   * Initialize email link decoding (anti-spam)
   */
  initEmailDecoding() {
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
  }

  /**
   * Initialize application
   */
  init() {
    try {
      // Decode email addresses (anti-spam protection)
      this.initEmailDecoding();

      // Initialize navigation
      this.modules.navigation = new Navigation();

      // Initialize modal
      this.modules.modal = new Modal();

      // Initialize scroll manager
      this.modules.scroll = new ScrollManager();

      // Initialize map - the initMap function handles waiting for Leaflet internally
      if (document.getElementById('map')) {
        initMap();
      }

      // Initialize progressive image loading
      this.modules.progressiveImages = new ProgressiveImages();

      // Application initialized successfully
    } catch (error) {
      console.error('Error initializing application:', error);
    }
  }
}

// Initialize application when DOM is ready
let app;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    app = new App();
    window.App = app; // Make available globally for component loader
    app.init();
  });
} else {
  // DOM is already ready
  app = new App();
  window.App = app; // Make available globally for component loader
  app.init();
}

// Export for potential external access
export default App;
