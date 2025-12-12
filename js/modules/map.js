/**
 * Map module
 * Google Maps API implementation
 * Refactored for better structure and maintainability
 * Location: https://maps.app.goo.gl/pQGPvioV4SLEa9Jf8
 */

import { MAP_CONFIG } from '../core/map-config.js';

/**
 * Initialize Google Maps
 */
export function initMap() {
  const mapElement = document.getElementById('map');

  if (!mapElement) {
    console.warn('Map element not found');
    return null;
  }

  // Check if Google Maps API is loaded
  const checkGoogleMaps = (callback, attempts = 0) => {
    if (typeof window.google !== 'undefined' && window.google.maps && window.google.maps.Map) {
      callback();
    } else if (attempts < 50) {
      setTimeout(() => checkGoogleMaps(callback, attempts + 1), 100);
    } else {
      console.error('Google Maps API failed to load');
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; padding: 1rem; text-align: center;">Map failed to load. Please refresh the page.</div>';
    }
  };

  checkGoogleMaps(() => {
    try {
      const { LOCATION, ZOOM, MAP_TYPE } = MAP_CONFIG;

      // Initialize map
      const map = new google.maps.Map(mapElement, {
        center: LOCATION,
        zoom: ZOOM,
        mapTypeId: MAP_TYPE,
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        scaleControl: true,
        streetViewControl: false,
        rotateControl: false,
        fullscreenControl: true,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'on' }],
          },
        ],
      });

      // Create custom marker icon (brown pin matching site theme)
      const markerIcon = {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 12,
        fillColor: '#8B4513',
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 3,
        anchor: new google.maps.Point(0, 0),
      };

      // Add marker
      const marker = new google.maps.Marker({
        position: LOCATION,
        map: map,
        icon: markerIcon,
        title: 'Bamberg Global',
        animation: google.maps.Animation.DROP,
      });

      // Create info window
      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="font-weight: 600; font-size: 14px; line-height: 1.4; text-align: center; padding: 0.5rem;">
            Bamberg Global<br>
            <span style="font-size: 12px; color: #666;">Alappuzha, Kerala, India</span>
          </div>
        `,
      });

      // Open info window
      infoWindow.open(map, marker);

      // Add click listener to marker
      marker.addListener('click', () => {
        infoWindow.open(map, marker);
      });

      // Handle window resize
      const handleResize = () => {
        google.maps.event.trigger(map, 'resize');
        map.setCenter(LOCATION);
      };
      window.addEventListener('resize', handleResize);

      // Store references for debugging
      window.bambergMap = map;
      window.bambergMapMarker = marker;
      window.bambergMapInfoWindow = infoWindow;

      console.log('Google Maps initialized successfully');
    } catch (error) {
      console.error('Error initializing Google Maps:', error);
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; padding: 1rem; text-align: center;">Error loading map. Please refresh the page.</div>';
    }
  });

  return null;
}
