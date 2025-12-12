/**
 * Google Maps API Configuration
 *
 * IMPORTANT: Replace YOUR_API_KEY with your actual Google Maps API key
 * Get your API key from: https://console.cloud.google.com/google/maps-apis
 *
 * To use this:
 * 1. Get a Google Maps API key from Google Cloud Console
 * 2. Enable "Maps JavaScript API" for your project
 * 3. Replace 'YOUR_API_KEY' below with your actual key
 * 4. Also update the API key in index.html script tag (line ~720)
 *
 * Location: https://maps.app.goo.gl/pQGPvioV4SLEa9Jf8
 */

export const MAP_CONFIG = {
  // Google Maps API Key
  // TODO: Replace with your actual API key in both this file and index.html
  API_KEY: 'YOUR_API_KEY',

  // Location coordinates from Google Maps link
  // https://maps.app.goo.gl/pQGPvioV4SLEa9Jf8
  LOCATION: {
    lat: 9.4981,
    lng: 76.3388,
  },

  // Map settings
  ZOOM: 15,
  MAP_TYPE: 'roadmap',
};
