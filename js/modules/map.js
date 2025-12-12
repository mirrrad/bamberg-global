/**
 * Map module
 * Handles Leaflet map initialization
 * Following Facebook/Google standards for component organization
 */

/**
 * Initialize map after DOM is loaded
 * @param {string} mapId - ID of the map container element
 * @param {Object} options - Map configuration options
 */
export function initMap(mapId = 'map', options = {}) {
  const mapElement = document.getElementById(mapId);
  // Check for Leaflet on window object (since it's loaded via script tag)
  if (!mapElement || typeof window.L === 'undefined') {
    console.warn('Map element or Leaflet library not found');
    return null;
  }

  const defaultOptions = {
    center: [9.757629019099083, 76.31779143641334], // Thuravoor, Alappuzha
    zoom: 15,
    ...options,
  };

  try {
    // Initialize map using window.L
    const map = window.L.map(mapId).setView(defaultOptions.center, defaultOptions.zoom);

    // Add CartoDB Positron tiles (clean, minimal style)
    window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    // Add custom marker with brown color to match site theme
    const brownIcon = window.L.divIcon({
      className: 'custom-marker',
      html: '<div style="background-color: var(--color-primary, #8B4513); width: 20px; height: 20px; border-radius: 50%; border: 3px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>',
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    // Add marker
    window.L.marker(defaultOptions.center, { icon: brownIcon })
      .addTo(map)
      .bindPopup('Bamberg Global<br>Thuravoor, Alappuzha, Kerala')
      .openPopup();

    return map;
  } catch (error) {
    console.error('Error initializing map:', error);
    return null;
  }
}
