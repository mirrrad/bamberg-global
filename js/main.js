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

      // Initialize map - wait for Leaflet to load
      if (document.getElementById('map')) {
        const initMapWhenReady = () => {
          // Check both window.L and leafletLoaded flag
          if (typeof window.L !== 'undefined' && window.leafletLoaded) {
            this.modules.map = initMap();
          } else {
            // Wait for Leaflet to load
            setTimeout(initMapWhenReady, 50);
          }
        };

        // Start checking after a small delay to allow script to execute
        setTimeout(initMapWhenReady, 100);

        // Fallback timeout
        setTimeout(() => {
          if (typeof window.L !== 'undefined' && !this.modules.map) {
            this.modules.map = initMap();
          }
        }, 3000);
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
