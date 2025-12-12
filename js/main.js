/**
 * Main entry point
 * Initializes all application modules
 * Following Facebook/Google standards for application initialization
 */

import Navigation from './modules/navigation.js';
import Modal from './modules/modal.js';
import ScrollManager from './modules/scroll.js';
import { initMap } from './modules/map.js';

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
    };
  }

  /**
   * Initialize application
   */
  init() {
    try {
      // Initialize navigation
      this.modules.navigation = new Navigation();

      // Initialize modal
      this.modules.modal = new Modal();

      // Initialize scroll manager
      this.modules.scroll = new ScrollManager();

      // Initialize map after a short delay to ensure Leaflet is loaded
      if (document.getElementById('map')) {
        // Check if Leaflet is available
        if (typeof L !== 'undefined') {
          this.modules.map = initMap();
        } else {
          // Wait for Leaflet to load
          const checkLeaflet = setInterval(() => {
            if (typeof L !== 'undefined') {
              clearInterval(checkLeaflet);
              this.modules.map = initMap();
            }
          }, 100);

          // Timeout after 5 seconds
          setTimeout(() => {
            clearInterval(checkLeaflet);
            if (typeof L === 'undefined') {
              console.warn('Leaflet library failed to load');
            }
          }, 5000);
        }
      }

      // Application initialized successfully
    } catch (error) {
      console.error('Error initializing application:', error);
    }
  }
}

// Initialize application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
  });
} else {
  // DOM is already ready
  const app = new App();
  app.init();
}

// Export for potential external access
export default App;
