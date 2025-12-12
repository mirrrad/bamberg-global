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

      // Create custom marker icon
      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: '<div style="background-color: #8B4513; width: 24px; height: 24px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12],
      });

      // Add marker
      const marker = L.marker(mapCenter, { icon: customIcon }).addTo(map);

      // Add popup
      marker.bindPopup('Bamberg Global<br>Thuravoor, Alappuzha, Kerala').openPopup();

      // Invalidate size after a short delay to ensure proper rendering
      setTimeout(() => {
        map.invalidateSize();
      }, 100);

      console.log('Map initialized successfully');
      return map;
    } catch (error) {
      console.error('Error initializing map:', error);
      return null;
    }
  });

  return null;
}
