/**
 * Kaapi Origin — Interactive behaviour
 * Mouse-move parallax for hero geometric blocks
 */

function initKaapiOrigin() {
    const shapes = document.querySelectorAll('.ko-geo-block');

    if (shapes.length === 0) return;

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const rotate = (x * 30) - 15;

        shapes.forEach((shape) => {
            shape.style.transform = `rotate(${rotate}deg)`;
        });
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initKaapiOrigin);
} else {
    initKaapiOrigin();
}

export default initKaapiOrigin;
