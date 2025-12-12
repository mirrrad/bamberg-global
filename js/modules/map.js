/**
 * Map module
 * Completely rewritten with robust error handling and fallbacks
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
    return typeof window.L !== 'undefined' && window.L.map && window.L.tileLayer && window.L.marker;
  };

  // Wait for Leaflet with exponential backoff
  const waitForLeaflet = (callback, attempt = 0, maxAttempts = 100) => {
    if (isLeafletLoaded()) {
      callback();
      return;
    }

    if (attempt >= maxAttempts) {
      console.error('Leaflet library failed to load after maximum attempts');
      // Show error message in map container
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; font-size: 14px;">Map failed to load. Please refresh the page.</div>';
      return;
    }

    // Exponential backoff: start fast, then slow down
    const delay = attempt < 10 ? 50 : attempt < 30 ? 100 : 200;
    setTimeout(() => {
      waitForLeaflet(callback, attempt + 1, maxAttempts);
    }, delay);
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
        doubleClickZoom: true,
        boxZoom: true,
        dragging: true,
        keyboard: true,
        touchZoom: true,
      });

      // Try multiple tile layer providers with fallback
      const tileProviders = [
        {
          url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          subdomains: 'abc',
          maxZoom: 19,
        },
        {
          url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
          subdomains: 'abcd',
          maxZoom: 19,
        },
        {
          url: 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hot.openstreetmap.org/" target="_blank">HOT</a>',
          subdomains: 'abc',
          maxZoom: 19,
        },
      ];

      let tileLayerAdded = false;
      let markerAdded = false;
      let currentProviderIndex = 0;

      // Function to add marker after tiles are loaded
      const addMarker = () => {
        if (markerAdded) return;
        markerAdded = true;

        console.log('Adding marker at coordinates:', mapCenter);

        // Create custom marker icon with better visibility
        const customIcon = L.divIcon({
          className: 'custom-map-marker',
          html: '<div style="background-color: #8B4513; width: 32px; height: 32px; border-radius: 50%; border: 4px solid #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.5); display: block; position: absolute; top: 0; left: 0;"></div>',
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });

        // Add marker with explicit options
        const marker = L.marker(mapCenter, {
          icon: customIcon,
          zIndexOffset: 1000,
          riseOnHover: true,
          keyboard: true,
          title: 'Bamberg Global',
          alt: 'Bamberg Global location',
        });

        // Add to map
        marker.addTo(map);

        // Verify marker was added
        if (map.hasLayer(marker)) {
          console.log('Marker successfully added to map');
        } else {
          console.error('Marker failed to add to map');
        }

        // Add popup
        marker.bindPopup(
          '<div style="font-weight: 600; font-size: 14px; line-height: 1.4; text-align: center;">Bamberg Global<br><span style="font-size: 12px; color: #666;">Thuravoor, Alappuzha, Kerala</span></div>',
          {
            className: 'custom-popup',
            maxWidth: 200,
            closeButton: true,
            autoPan: true,
            autoPanPadding: [20, 20],
            closeOnClick: false,
          }
        );

        // Open popup after a delay to ensure map is ready
        setTimeout(() => {
          marker.openPopup();
          console.log('Popup opened');
        }, 500);

        // Store marker reference for later use
        window.bambergMapMarker = marker;
      };

      const addTileLayer = (index) => {
        if (index >= tileProviders.length) {
          console.error('All tile providers failed to load');
          mapElement.innerHTML =
            '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; font-size: 14px;">Map tiles failed to load. Please check your internet connection.</div>';
          return;
        }

        const provider = tileProviders[index];
        const tileLayer = L.tileLayer(provider.url, {
          attribution: provider.attribution,
          subdomains: provider.subdomains,
          maxZoom: provider.maxZoom,
          minZoom: 3,
        });

        let tilesLoaded = 0;
        const minTilesForMarker = 3; // Wait for at least 3 tiles before adding marker

        tileLayer
          .addTo(map)
          .on('tileload', () => {
            tilesLoaded++;
            if (!tileLayerAdded && tilesLoaded >= minTilesForMarker) {
              tileLayerAdded = true;
              console.log(`Map tiles loaded successfully from provider ${index + 1}`);
              // Add marker after tiles are confirmed loaded
              setTimeout(addMarker, 200);
            }
          })
          .on('load', () => {
            // Fallback: if tileload events didn't fire, add marker on load
            if (!markerAdded) {
              console.log('Tile layer loaded event fired');
              setTimeout(addMarker, 300);
            }
          })
          .on('tileerror', (error, tile) => {
            console.warn(`Tile error from provider ${index + 1}:`, error);
            if (!tileLayerAdded && index < tileProviders.length - 1) {
              // Try next provider
              setTimeout(() => {
                map.removeLayer(tileLayer);
                addTileLayer(index + 1);
              }, 1000);
            }
          });
      };

      // Start with first provider
      addTileLayer(0);

      // Fallback: add marker after a timeout if tiles don't load
      setTimeout(() => {
        if (!markerAdded) {
          console.log('Fallback: Adding marker after timeout');
          addMarker();
        }
      }, 2000);

      // Ensure map renders properly
      const ensureMapRenders = () => {
        map.invalidateSize();
        // Force a view reset to trigger tile loading
        map.setView(mapCenter, mapZoom, { animate: false });

        // Ensure marker and popup are visible if marker exists
        if (window.bambergMapMarker) {
          const marker = window.bambergMapMarker;
          if (marker.isPopupOpen()) {
            marker.openPopup();
          } else {
            setTimeout(() => {
              marker.openPopup();
            }, 500);
          }
        }
      };

      // Call multiple times to ensure rendering
      setTimeout(ensureMapRenders, 100);
      setTimeout(ensureMapRenders, 500);
      setTimeout(ensureMapRenders, 1000);
      setTimeout(ensureMapRenders, 2000);

      // Also call when window resizes
      window.addEventListener('resize', () => {
        map.invalidateSize();
      });

      console.log('Map initialized successfully');
      return map;
    } catch (error) {
      console.error('Error initializing map:', error);
      mapElement.innerHTML =
        '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666; font-size: 14px;">Error loading map. Please refresh the page.</div>';
      return null;
    }
  });

  return null;
}
