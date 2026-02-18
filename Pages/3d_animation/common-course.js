/* ==========================================================================
   MAAC Chandigarh - Common Course Page Logic
   Handles: FAQ Accordions, Testimonial Carousels, and Scroll Effects
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initFAQs();
    initTestimonials();
    initScrollEffects();
});

/**
 * FAQ Accordion Functionality
 */
function initFAQs() {
    const faqRows = document.querySelectorAll('.faq-row');

    faqRows.forEach(row => {
        const trigger = row.querySelector('.faq-trigger');
        const content = row.querySelector('.faq-content');

        trigger.addEventListener('click', () => {
            const isActive = row.classList.contains('active');

            // Close all other rows
            faqRows.forEach(otherRow => {
                otherRow.classList.remove('active');
                otherRow.querySelector('.faq-content').style.maxHeight = null;
            });

            // Toggle current row
            if (!isActive) {
                row.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
}

/**
 * Testimonial Carousel Functionality
 */
function initTestimonials() {
    const container = document.querySelector('.testimonial-container');
    const dots = document.querySelectorAll('.nav-dot');
    const items = document.querySelectorAll('.testimonial-item');

    if (!container || items.length === 0) return;

    let currentIndex = 0;

    function updateCarousel(index) {
        currentIndex = index;
        const isMobile = window.innerWidth <= 992;
        const gap = 32; // 2rem in px
        const moveAmount = isMobile ? index * 100 : index * 50;

        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        // Translate container
        // Using percentage for simplicity on different screens
        container.style.transform = `translateX(-${moveAmount}%)`;

        // Handle gap offset for desktop (where 2 items show)
        if (!isMobile) {
            // This is a simplified version. For precision, use item width calculation.
            const itemWidth = items[0].offsetWidth;
            const offset = index * (itemWidth + gap);
            container.style.transform = `translateX(-${offset}px)`;
        } else {
            const itemWidth = items[0].offsetWidth;
            const offset = index * (itemWidth + gap);
            container.style.transform = `translateX(-${offset}px)`;
        }
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => updateCarousel(index));
    });

    // Auto play (optional)
    setInterval(() => {
        const isMobile = window.innerWidth <= 992;
        const maxIndex = isMobile ? items.length - 1 : Math.ceil(items.length / 2) - 1;
        let nextIndex = currentIndex + 1;
        if (nextIndex > maxIndex) nextIndex = 0;
        // Auto-play suppressed to prevent UI jumps
    }, 5000);

    // Responsive adjustment
    window.addEventListener('resize', () => updateCarousel(0));
}

/**
 * Scroll Reveal & Navbar Effects
 */
function initScrollEffects() {
    const revealElements = document.querySelectorAll('.info-section, .curriculum-card, .tool-item, .career-tile, .why-card');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)";
        revealOnScroll.observe(el);
    });
}
