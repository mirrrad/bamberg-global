/**
 * Application-wide constants and configuration
 * Following Google/Facebook standards for configuration management
 */

export const CONFIG = {
  // Animation timings (in milliseconds)
  ANIMATION: {
    MODAL_CLOSE_DELAY: 240,
    SCROLL_DURATION: 300,
    TRANSITION_DURATION: 600,
  },

  // Scroll thresholds
  SCROLL: {
    BACK_TO_TOP_THRESHOLD: 300,
    NAVBAR_COMPACT_THRESHOLD: 100,
    INTERSECTION_THRESHOLD: 0.1,
    INTERSECTION_ROOT_MARGIN: '0px 0px -50px 0px',
  },

  // Grower pages configuration
  GROWERS: {
    NAGALAND: {
      src: '/assets/images/pages/nagaland/naga.jpg',
      title: 'Naga Arabica',
      page: 'src/pages/nagaland.html',
    },
    COORG: {
      src: '/assets/images/pages/coorg/coorg.jpg',
      title: 'Coorg — Cumbour Plantation',
      page: 'src/pages/coorg.html',
    },
  },

  // Selectors (cached for performance)
  SELECTORS: {
    NAVBAR: '.navbar',
    NAV_TOGGLE: '#nav-toggle',
    NAV_MENU: '#nav-menu',
    NAV_LINKS: '.nav-link',
    BACK_TO_TOP: '#back-to-top',
    FLOATING_PHONE: '#floating-phone',
    IMG_MODAL: '#img-modal',
    IMG_MODAL_CONTENT: '#img-modal-content',
    IMG_MODAL_CLOSE: '#img-modal-close',
    IMG_MODAL_TITLE: '#img-modal-title',
    IMG_MODAL_DESC: '#img-modal-desc',
    IMG_MODAL_IMG: '#img-modal-img',
    GROWER_THUMBS: '.grower-thumb',
    SECTIONS: 'section[id]',
    ANCHOR_LINKS: 'a[href^="#"]',
    HERO_SECTION: '#home',
  },

  // ARIA labels
  ARIA: {
    NAV_TOGGLE_EXPANDED: 'Close navigation menu',
    NAV_TOGGLE_COLLAPSED: 'Open navigation menu',
    PHONE_EXPANDED: 'Click again to call +91 88484 21012',
    PHONE_COLLAPSED: 'Call us',
  },

  // Contact information
  CONTACT: {
    PHONE: '+918848421012',
    EMAIL: 'contact@bambergglobal.com',
    WHATSAPP: '918848421012',
  },
};
