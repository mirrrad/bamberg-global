/**
 * Map module
 * Simplified and reliable implementation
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

  // Function to check if Leaflet is loaded
  const isLeafletLoaded = () => {
    return (
      typeof window.L !== 'undefined' &&
      window.L.map &&
      window.L.tileLayer &&
      window.L.marker &&
      window.L.divIcon
    );
  };

  // Wait for Leaflet
  const waitForLeaflet = (callback, attempt = 0, maxAttempts = 50) => {
    if (isLeafletLoaded()) {
      callback();
      return;
    }

    if (attempt >= maxAttempts) {
      console.error('Leaflet library failed to load');
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; font-size: 14px; padding: 1rem;">Map failed to load. Please refresh the page.</div>';
      return;
    }

    setTimeout(() => {
      waitForLeaflet(callback, attempt + 1, maxAttempts);
    }, 100);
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

      // Add tile layer - use OpenStreetMap as primary
      const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        subdomains: 'abc',
        maxZoom: 19,
        minZoom: 3,
      }).addTo(map);

      // Create marker icon - use a simple, visible design
      const markerIcon = L.divIcon({
        className: 'custom-map-marker',
        html: '<div style="background-color: #8B4513; width: 32px; height: 32px; border-radius: 50%; border: 4px solid #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.6);"></div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
      });

      // Add marker immediately
      const marker = L.marker(mapCenter, {
        icon: markerIcon,
        zIndexOffset: 1000,
      }).addTo(map);

      // Bind and open popup
      marker
        .bindPopup(
          '<div style="font-weight: 600; font-size: 14px; line-height: 1.4; text-align: center;">Bamberg Global<br><span style="font-size: 12px; color: #666;">Thuravoor, Alappuzha, Kerala</span></div>',
          {
            className: 'custom-popup',
            maxWidth: 200,
            closeButton: true,
            autoPan: true,
          }
        )
        .openPopup();

      // Ensure map renders properly
      const ensureRendering = () => {
        map.invalidateSize();
        map.setView(mapCenter, mapZoom, { animate: false });
        // Ensure popup is open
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

      // Store reference
      window.bambergMap = map;
      window.bambergMapMarker = marker;

      console.log('Map initialized successfully with marker');
    } catch (error) {
      console.error('Error initializing map:', error);
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; font-size: 14px; padding: 1rem;">Error loading map. Please refresh the page.</div>';
    }
  });

  return null;
}
