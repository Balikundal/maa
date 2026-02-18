/**
 * MAAC Chandigarh - Modern Footer Logic
 * Handles responsive behavior for details/summary
 */

document.addEventListener('DOMContentLoaded', function () {
    // 1. Dynamic Copyright Year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // 2. Responsive Details/Summary Logic
    const detailsElements = document.querySelectorAll('footer.modern-footer details');

    function handleResize() {
        const isMobile = window.innerWidth < 768;

        detailsElements.forEach(detail => {
            if (isMobile) {
                // On mobile, default to closed (compact)
                // Only close if it wasn't manually interacted with? 
                // For simplicity, we just ensure the attribute is removed if we are switching from desktop
                if (!detail.hasAttribute('data-user-toggled')) {
                    detail.removeAttribute('open');
                }
            } else {
                // On desktop, always open
                detail.setAttribute('open', '');
            }
        });
    }

    // Initial check
    handleResize();

    // Listener
    window.addEventListener('resize', handleResize);

    // 3. Mark user interaction to prevent auto-closing on resize if they opened it
    detailsElements.forEach(detail => {
        detail.addEventListener('toggle', () => {
            if (window.innerWidth < 768) {
                detail.setAttribute('data-user-toggled', 'true');
            }
        });
    });

    console.log('MAAC Modern Footer Loaded');
});
