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

      // Initialize map - the initMap function handles waiting for Leaflet internally
      if (document.getElementById('map')) {
        initMap();
      }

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
