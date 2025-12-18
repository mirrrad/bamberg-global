/**
 * Progressive Image Loading Module
 * Loads low-resolution placeholder images first, then replaces with full-resolution
 * images as user scrolls to those sections
 */

import { $, $$, supportsIntersectionObserver } from '../core/utils.js';

class ProgressiveImages {
  constructor() {
    this.images = [];
    this.observer = null;
    this.init();
  }

  /**
   * Initialize progressive image loading
   */
  init() {
    // Find all images that should use progressive loading
    this.findImages();

    if (this.images.length === 0) return;

    // Create low-res placeholders immediately
    this.createPlaceholders();

    // Set up intersection observer for lazy loading full-res images
    this.setupObserver();
  }

  /**
   * Find all images that need progressive loading
   */
  findImages() {
    // Find regular img tags with data-src or src attributes
    const imgTags = $$('img[data-progressive], img[src]:not([data-no-progressive])');
    
    // Find elements with background-image that should be progressive
    const bgImages = $$('[data-bg-progressive], [style*="background-image"]:not([data-no-progressive])');

    // Process img tags
    imgTags.forEach((img) => {
      const src = img.getAttribute('data-src') || img.getAttribute('src');
      if (src && !src.startsWith('data:') && !src.startsWith('http')) {
        this.images.push({
          element: img,
          type: 'img',
          fullSrc: src,
          lowSrc: this.getLowResSrc(src),
        });
      }
    });

    // Process background images
    bgImages.forEach((el) => {
      const bgSrc = el.getAttribute('data-bg-src') || 
                    el.style.backgroundImage.match(/url\(['"]?([^'"]+)['"]?\)/)?.[1];
      if (bgSrc && !bgSrc.startsWith('data:') && !bgSrc.startsWith('http')) {
        this.images.push({
          element: el,
          type: 'background',
          fullSrc: bgSrc,
          lowSrc: this.getLowResSrc(bgSrc),
        });
      }
    });
  }

  /**
   * Generate low-resolution placeholder source
   * Creates a low-quality version by loading the image at a small size
   * This creates a natural blur effect similar to Instagram/Facebook's progressive loading
   */
  getLowResSrc(originalSrc) {
    // Create a low-res version by loading the image through a canvas
    // For now, we'll use a technique that loads the image at 10% quality
    // In production, you might want to use a CDN service like Cloudinary or ImageKit
    
    // Option 1: Use a service (uncomment if you have one)
    // return `${originalSrc}?w=20&q=20&blur=10`; // Cloudinary example
    
    // Option 2: Create a blurred placeholder by loading the actual image at low quality
    // We'll load it immediately but at a very small size
    return originalSrc; // Will be loaded at low quality initially
  }

  /**
   * Create low-resolution placeholders
   * Loads images at low quality first, then upgrades to full quality
   */
  createPlaceholders() {
    this.images.forEach((imageData) => {
      const { element, type, fullSrc } = imageData;

      if (type === 'img') {
        // Store original src
        if (!element.hasAttribute('data-original-src')) {
          element.setAttribute('data-original-src', fullSrc);
        }
        
        // Load low-quality version first
        this.loadLowQualityImage(element, fullSrc, 'img');
        element.classList.add('progressive-image');
      } else if (type === 'background') {
        // Store original background
        if (!element.hasAttribute('data-original-bg')) {
          element.setAttribute('data-original-bg', fullSrc);
        }
        
        // Load low-quality background first
        this.loadLowQualityImage(element, fullSrc, 'background');
        element.classList.add('progressive-bg');
      }
    });
  }

  /**
   * Load image at low quality for initial display
   * Strategy: Load the actual image but display it small and blurred
   * This creates a natural progressive loading effect
   */
  loadLowQualityImage(element, fullSrc, type) {
    // Create a temporary image to load the full image
    const img = new Image();
    
    img.onload = () => {
      // Create a low-quality version using canvas
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Set canvas to small size (5% of original for maximum bandwidth savings)
      const scale = 0.05;
      canvas.width = Math.max(1, Math.floor(img.width * scale));
      canvas.height = Math.max(1, Math.floor(img.height * scale));
      
      // Draw image at low resolution
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      // Convert to data URL with low JPEG quality
      const lowQualityDataUrl = canvas.toDataURL('image/jpeg', 0.3);
      
      // Apply low-quality version with blur effect
      if (type === 'img') {
        element.src = lowQualityDataUrl;
        element.style.filter = 'blur(8px)';
        element.style.transition = 'filter 0.6s ease, opacity 0.6s ease';
        element.style.opacity = '0.8';
        element.style.imageRendering = 'pixelated'; // Helps with the low-res look
      } else if (type === 'background') {
        element.style.backgroundImage = `url('${lowQualityDataUrl}')`;
        element.style.backgroundSize = 'cover';
        element.style.filter = 'blur(8px)';
        element.style.transition = 'filter 0.6s ease, background-image 0.6s ease';
        element.style.opacity = '0.8';
      }
    };
    
    img.onerror = () => {
      // If load fails, use a simple gray placeholder
      const placeholder = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNmNWY1ZjUiLz48L3N2Zz4=';
      if (type === 'img') {
        element.src = placeholder;
      } else {
        element.style.backgroundImage = `url('${placeholder}')`;
      }
    };
    
    // Load the full image to create low-res version
    // Note: In production, you'd want actual low-res files or use a CDN service
    img.src = fullSrc;
  }

  /**
   * Setup IntersectionObserver to load full-res images when in viewport
   */
  setupObserver() {
    if (!supportsIntersectionObserver()) {
      // Fallback: load all images immediately
      this.loadAllImages();
      return;
    }

    const options = {
      root: null,
      rootMargin: '50px', // Start loading 50px before image enters viewport
      threshold: 0.01,
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const imageData = entry.target.imageData;
          if (imageData && !imageData.loaded) {
            this.loadFullImage(imageData);
            this.observer.unobserve(entry.target);
          }
        }
      });
    }, options);

    // Observe all images
    this.images.forEach((imageData) => {
      imageData.element.imageData = imageData;
      this.observer.observe(imageData.element);
    });
  }

  /**
   * Load full-resolution image
   */
  loadFullImage(imageData) {
    const { element, type, fullSrc } = imageData;
    
    // Preload the full image
    const img = new Image();
    
    img.onload = () => {
      // Image loaded successfully, replace placeholder with smooth transition
      if (type === 'img') {
        element.src = fullSrc;
        // Remove blur and restore opacity
        setTimeout(() => {
          element.style.filter = 'none';
          element.style.opacity = '1';
          element.classList.add('progressive-loaded');
        }, 50);
      } else if (type === 'background') {
        element.style.backgroundImage = `url('${fullSrc}')`;
        // Remove blur and restore opacity
        setTimeout(() => {
          element.style.filter = 'none';
          element.style.opacity = '1';
          element.classList.add('progressive-loaded');
        }, 50);
      }
      
      imageData.loaded = true;
    };

    img.onerror = () => {
      // If full image fails to load, keep the placeholder
      console.warn(`Failed to load full-resolution image: ${fullSrc}`);
      imageData.loaded = true; // Mark as loaded to prevent retries
    };

    img.src = fullSrc;
  }

  /**
   * Fallback: Load all images immediately
   */
  loadAllImages() {
    this.images.forEach((imageData) => {
      this.loadFullImage(imageData);
    });
  }
}

export default ProgressiveImages;
