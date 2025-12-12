/**
 * Map module
 * Simple OpenStreetMap implementation with pin marker
 */

/**
 * Initialize map with OpenStreetMap tiles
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
      console.error('Leaflet failed to load');
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; padding: 1rem; text-align: center;">Map failed to load. Please refresh the page.</div>';
    }
  };

  checkLeaflet(() => {
    try {
      const L = window.L;

      // Alappuzha, Kerala, India coordinates
      const alappuzhaCoords = [9.4981, 76.3388];
      const zoomLevel = 13;

      // Initialize map
      const map = L.map('map', {
        center: alappuzhaCoords,
        zoom: zoomLevel,
        zoomControl: true,
        scrollWheelZoom: true,
      });

      // Add OpenStreetMap tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        subdomains: 'abc',
        maxZoom: 19,
        minZoom: 3,
      }).addTo(map);

      // Create pin marker icon
      const pinIcon = L.divIcon({
        className: 'map-pin-marker',
        html: '<div style="background-color: #8B4513; width: 24px; height: 24px; border-radius: 50% 50% 50% 0; border: 3px solid #ffffff; box-shadow: 0 3px 10px rgba(0,0,0,0.5); transform: rotate(-45deg); position: relative;"><div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(45deg); width: 8px; height: 8px; background: white; border-radius: 50%;"></div></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 24],
        popupAnchor: [0, -24],
      });

      // Add marker pin
      const marker = L.marker(alappuzhaCoords, {
        icon: pinIcon,
      }).addTo(map);

      // Add popup
      marker
        .bindPopup(
          '<div style="font-weight: 600; font-size: 14px; line-height: 1.4; text-align: center;">Bamberg Global<br><span style="font-size: 12px; color: #666;">Alappuzha, Kerala, India</span></div>',
          {
            maxWidth: 200,
            closeButton: true,
            autoPan: true,
          }
        )
        .openPopup();

      // Ensure proper rendering
      setTimeout(() => {
        map.invalidateSize();
        map.setView(alappuzhaCoords, zoomLevel);
      }, 100);

      // Handle window resize
      window.addEventListener('resize', () => {
        map.invalidateSize();
      });

      // Store references
      window.bambergMap = map;
      window.bambergMapMarker = marker;

      console.log('Map initialized: Alappuzha, Kerala, India');
    } catch (error) {
      console.error('Error initializing map:', error);
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; padding: 1rem; text-align: center;">Error loading map. Please refresh the page.</div>';
    }
  });

  return null;
}
