/**
 * Map module
 * Handles Leaflet map initialization
 * Completely rewritten for reliability
 */

/**
 * Initialize map after DOM and Leaflet are fully loaded
 */
export function initMap() {
  const mapElement = document.getElementById('map');

  if (!mapElement) {
    console.warn('Map element not found');
    return null;
  }

  // Wait for Leaflet to be fully loaded
  const waitForLeaflet = (callback, maxAttempts = 50) => {
    let attempts = 0;

    const checkLeaflet = () => {
      attempts++;

      if (typeof window.L !== 'undefined' && window.L.map) {
        callback();
      } else if (attempts < maxAttempts) {
        setTimeout(checkLeaflet, 100);
      } else {
        console.error('Leaflet library failed to load after maximum attempts');
      }
    };

    checkLeaflet();
  };

  waitForLeaflet(() => {
    try {
      const L = window.L;

      // Map center coordinates (Thuravoor, Alappuzha, Kerala)
      const mapCenter = [9.757629019099083, 76.31779143641334];
      const mapZoom = 15;

      // Initialize the map
      const map = L.map('map', {
        center: mapCenter,
        zoom: mapZoom,
        zoomControl: true,
        scrollWheelZoom: true,
      });

      // Add tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
        minZoom: 3,
      }).addTo(map);

      // Create custom marker icon with better visibility
      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: '<div style="background-color: #8B4513; width: 28px; height: 28px; border-radius: 50%; border: 4px solid #ffffff; box-shadow: 0 3px 10px rgba(0,0,0,0.4); position: relative; z-index: 700;"></div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14],
      });

      // Add marker
      const marker = L.marker(mapCenter, {
        icon: customIcon,
        zIndexOffset: 700,
        riseOnHover: true,
      }).addTo(map);

      // Add popup with better styling
      marker
        .bindPopup(
          '<div style="font-weight: 600; font-size: 14px; line-height: 1.4;">Bamberg Global<br><span style="font-size: 12px; color: #666;">Thuravoor, Alappuzha, Kerala</span></div>',
          {
            className: 'custom-popup',
            maxWidth: 200,
            closeButton: true,
            autoPan: true,
            autoPanPadding: [20, 20],
          }
        )
        .openPopup();

      // Invalidate size multiple times to ensure proper rendering
      setTimeout(() => {
        map.invalidateSize();
        // Ensure popup is visible
        if (marker.isPopupOpen()) {
          marker.openPopup();
        }
      }, 100);

      setTimeout(() => {
        map.invalidateSize();
        // Re-center and ensure marker is visible
        map.setView(mapCenter, mapZoom);
        if (marker.isPopupOpen()) {
          marker.openPopup();
        }
      }, 500);

      console.log('Map initialized successfully');
      return map;
    } catch (error) {
      console.error('Error initializing map:', error);
      return null;
    }
  });

  return null;
}
