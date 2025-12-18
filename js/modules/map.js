/**
 * Map module
 * OpenStreetMap implementation using Leaflet
 * Refactored for better structure and maintainability
 * Location: https://maps.app.goo.gl/pQGPvioV4SLEa9Jf8
 */

/**
 * Initialize OpenStreetMap
 */
export function initMap() {
  const mapElement = document.getElementById('map');

  if (!mapElement) {
    console.warn('Map element not found');
    return null;
  }

  // Check if Leaflet is loaded
  const checkLeaflet = (callback, attempts = 0) => {
    if (typeof window.L !== 'undefined' && window.L.map) {
      callback();
    } else if (attempts < 50) {
      setTimeout(() => checkLeaflet(callback, attempts + 1), 100);
    } else {
      console.error('Leaflet library failed to load');
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; padding: 1rem; text-align: center;">Map failed to load. Please refresh the page.</div>';
    }
  };

  checkLeaflet(() => {
    try {
      const L = window.L;

      // Location coordinates
      const location = {
        lat: 9.75788823637409,
        lng: 76.31795392714109,
      };
      const zoomLevel = 15;

      // Initialize map
      const map = L.map('map', {
        center: [location.lat, location.lng],
        zoom: zoomLevel,
        zoomControl: true,
        scrollWheelZoom: true,
        doubleClickZoom: true,
        boxZoom: true,
        dragging: true,
        keyboard: true,
        touchZoom: true,
      });

      // Add OpenStreetMap tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        subdomains: 'abc',
        maxZoom: 19,
        minZoom: 3,
      }).addTo(map);

      // Create custom marker icon (brown pin matching site theme)
      // Note: Using inline style with CSS variable would require getComputedStyle,
      // so we use the brand color directly to match --color-primary: #8b4513
      const markerIcon = L.divIcon({
        className: 'map-pin-marker',
        html: '<div style="background-color: #8b4513; width: 28px; height: 28px; border-radius: 50%; border: 4px solid #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.5);"></div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14],
      });

      // Add marker
      const marker = L.marker([location.lat, location.lng], {
        icon: markerIcon,
        zIndexOffset: 1000,
        riseOnHover: true,
      }).addTo(map);

      // Create popup content
      const popupContent = `
        <div style="font-weight: 600; font-size: 14px; line-height: 1.4; text-align: center;">
          Bamberg Global<br>
          <span style="font-size: 12px; color: #666;">Alappuzha, Kerala, India</span>
        </div>
      `;

      // Bind and open popup
      marker
        .bindPopup(popupContent, {
          maxWidth: 200,
          closeButton: true,
          autoPan: true,
          autoPanPadding: [20, 20],
        })
        .openPopup();

      // Ensure proper rendering
      const ensureRendering = () => {
        map.invalidateSize();
        map.setView([location.lat, location.lng], zoomLevel, { animate: false });
        if (!marker.isPopupOpen()) {
          marker.openPopup();
        }
      };

      // Call after map is ready
      setTimeout(ensureRendering, 100);
      setTimeout(ensureRendering, 500);

      // Handle window resize
      window.addEventListener('resize', () => {
        map.invalidateSize();
      });

      // Store references for debugging
      window.bambergMap = map;
      window.bambergMapMarker = marker;
    } catch (error) {
      console.error('Error initializing map:', error);
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; padding: 1rem; text-align: center;">Error loading map. Please refresh the page.</div>';
    }
  });

  return null;
}
