# Progressive Image Loading

This module implements progressive image loading to improve page load performance and user experience.

## How It Works

1. **Initial Load**: Images are loaded at very low quality (10% size, 10% JPEG quality) with a blur effect
2. **On Scroll**: As images enter the viewport, full-resolution versions are loaded
3. **Smooth Transition**: The blur effect fades out as the full image loads

## Usage

### Automatic Detection

The module automatically detects and processes:

- `<img>` tags with `src` attribute (except those with `data-no-progressive`)
- Elements with `data-progressive` attribute
- Elements with `data-bg-progressive` attribute (for background images)
- Elements with inline `background-image` styles

### Manual Marking

To explicitly mark an image for progressive loading:

```html
<!-- Regular image -->
<img src="photo.jpg" data-progressive alt="Description" />

<!-- Background image -->
<div data-bg-progressive data-bg-src="background.jpg"></div>
```

### Excluding Images

To exclude an image from progressive loading:

```html
<img src="logo.png" data-no-progressive alt="Logo" />
```

## Benefits

- **Faster Initial Load**: Low-quality placeholders load instantly
- **Reduced Bandwidth**: Only loads full images when needed
- **Better UX**: Users see content immediately, even on slow connections
- **Smooth Transitions**: Blur-to-sharp effect provides visual feedback

## Technical Details

- Uses `IntersectionObserver` API for efficient scroll detection
- Falls back to immediate loading if IntersectionObserver is not supported
- Creates low-quality versions using HTML5 Canvas
- Applies CSS blur filter for smooth visual transition

## Performance Tips

1. **Optimize Images**: Ensure your source images are properly optimized
2. **Use WebP**: Consider using WebP format for better compression
3. **CDN Integration**: For production, consider using a CDN service (Cloudinary, ImageKit) that can generate low-res versions server-side

## Example Integration

The module is automatically initialized in `main.js`. No additional setup required!
