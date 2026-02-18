/**
 * MAAC Chandigarh - Hero Landing Page JavaScript
 * Handles form validation, counter animations, video modals, and carousel interactions
 */

(function () {
    'use strict';

    // ===== Carousel System =====
    class Carousel {
        constructor(carouselId) {
            this.carouselId = carouselId;
            this.carousel = document.querySelector(`[data-carousel-id="${carouselId}"]`);
            if (!this.carousel) return;

            this.track = this.carousel.querySelector('.carousel-track');
            this.cards = Array.from(this.track.children);
            this.prevBtn = document.querySelector(`[data-carousel="${carouselId}"].carousel-prev`);
            this.nextBtn = document.querySelector(`[data-carousel="${carouselId}"].carousel-next`);
            this.dotsContainer = document.querySelector(`[data-dots="${carouselId}"]`);

            this.currentIndex = 0;
            this.cardsPerView = this.getCardsPerView();
            this.totalSlides = Math.ceil(this.cards.length / this.cardsPerView);

            this.init();
        }

        init() {
            // Create dots
            this.createDots();

            // Set initial position
            this.updateCarousel();

            // Event listeners
            if (this.prevBtn) {
                this.prevBtn.addEventListener('click', () => this.prev());
            }
            if (this.nextBtn) {
                this.nextBtn.addEventListener('click', () => this.next());
            }

            // Dot navigation
            if (this.dotsContainer) {
                this.dotsContainer.addEventListener('click', (e) => {
                    if (e.target.classList.contains('carousel-dot')) {
                        const index = parseInt(e.target.dataset.index);
                        this.goToSlide(index);
                    }
                });
            }

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') this.prev();
                if (e.key === 'ArrowRight') this.next();
            });

            // Touch/swipe support
            this.addSwipeSupport();

            // Resize handler
            window.addEventListener('resize', () => {
                const newCardsPerView = this.getCardsPerView();
                if (newCardsPerView !== this.cardsPerView) {
                    this.cardsPerView = newCardsPerView;
                    this.totalSlides = Math.ceil(this.cards.length / this.cardsPerView);
                    this.currentIndex = Math.min(this.currentIndex, this.totalSlides - 1);
                    this.createDots();
                    this.updateCarousel();
                }
            });
        }

        getCardsPerView() {
            const width = window.innerWidth;
            if (width <= 768) return 1;
            if (width <= 1024) return 2;
            return 3;
        }

        createDots() {
            if (!this.dotsContainer) return;

            this.dotsContainer.innerHTML = '';
            for (let i = 0; i < this.totalSlides; i++) {
                const dot = document.createElement('button');
                dot.classList.add('carousel-dot');
                dot.dataset.index = i;
                if (i === this.currentIndex) {
                    dot.classList.add('active');
                }
                this.dotsContainer.appendChild(dot);
            }
        }

        updateCarousel() {
            // Calculate transform
            const cardWidth = this.cards[0].offsetWidth;
            const gap = 32; // 2rem gap
            const offset = -(this.currentIndex * this.cardsPerView * (cardWidth + gap));

            this.track.style.transform = `translateX(${offset}px)`;

            // Update dots
            if (this.dotsContainer) {
                const dots = this.dotsContainer.querySelectorAll('.carousel-dot');
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === this.currentIndex);
                });
            }

            // Update arrow states
            this.updateArrows();
        }

        updateArrows() {
            if (this.prevBtn) {
                this.prevBtn.classList.toggle('disabled', this.currentIndex === 0);
            }
            if (this.nextBtn) {
                this.nextBtn.classList.toggle('disabled', this.currentIndex >= this.totalSlides - 1);
            }
        }

        prev() {
            if (this.currentIndex > 0) {
                this.currentIndex--;
                this.updateCarousel();
            }
        }

        next() {
            if (this.currentIndex < this.totalSlides - 1) {
                this.currentIndex++;
                this.updateCarousel();
            }
        }

        goToSlide(index) {
            this.currentIndex = Math.max(0, Math.min(index, this.totalSlides - 1));
            this.updateCarousel();
        }

        addSwipeSupport() {
            let startX = 0;
            let currentX = 0;
            let isDragging = false;

            this.carousel.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
                isDragging = true;
            });

            this.carousel.addEventListener('touchmove', (e) => {
                if (!isDragging) return;
                currentX = e.touches[0].clientX;
            });

            this.carousel.addEventListener('touchend', () => {
                if (!isDragging) return;
                isDragging = false;

                const diff = startX - currentX;
                const threshold = 50;

                if (Math.abs(diff) > threshold) {
                    if (diff > 0) {
                        this.next();
                    } else {
                        this.prev();
                    }
                }
            });

            // Mouse drag support for desktop
            this.carousel.addEventListener('mousedown', (e) => {
                startX = e.clientX;
                isDragging = true;
                this.carousel.style.cursor = 'grabbing';
            });

            this.carousel.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                currentX = e.clientX;
            });

            this.carousel.addEventListener('mouseup', () => {
                if (!isDragging) return;
                isDragging = false;
                this.carousel.style.cursor = 'grab';

                const diff = startX - currentX;
                const threshold = 50;

                if (Math.abs(diff) > threshold) {
                    if (diff > 0) {
                        this.next();
                    } else {
                        this.prev();
                    }
                }
            });

            this.carousel.addEventListener('mouseleave', () => {
                if (isDragging) {
                    isDragging = false;
                    this.carousel.style.cursor = 'grab';
                }
            });
        }
    }

    // Initialize all carousels
    const carousels = [];
    ['placements', 'learning', 'testimonials'].forEach(id => {
        const carousel = new Carousel(id);
        if (carousel.carousel) {
            carousels.push(carousel);
        }
    });

    // ===== DOM Elements =====
    const videoModal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const playButtons = document.querySelectorAll('.play-button');
    const statNumbers = document.querySelectorAll('.stat-number');

    // ===== Statistics Counter Animation =====
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        statNumbers.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };

            updateCounter();
        });

        countersAnimated = true;
    }

    // ===== Intersection Observer for Counter Animation =====
    const statsSection = document.querySelector('.stats-section');

    if (statsSection) {
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                }
            });
        }, observerOptions);

        statsObserver.observe(statsSection);
    }

    // ===== Video Modal Functionality =====

    /**
     * Open video modal
     */
    function openVideoModal(videoId) {
        // Video URLs (replace with actual video URLs)
        const videoUrls = {
            'testimonial-1': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            'testimonial-2': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            'testimonial-3': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            'testimonial-4': 'https://www.youtube.com/embed/dQw4w9WgXcQ'
        };

        const videoUrl = videoUrls[videoId] || '';

        if (videoUrl) {
            videoPlayer.src = videoUrl + '?autoplay=1';
            videoModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    /**
     * Close video modal
     */
    function closeVideoModal() {
        videoModal.classList.remove('active');
        videoPlayer.src = '';
        document.body.style.overflow = '';
    }

    // Video play button click handlers
    playButtons.forEach(button => {
        button.addEventListener('click', function () {
            const videoId = this.getAttribute('data-video');
            openVideoModal(videoId);
        });
    });

    // Modal close button
    if (modalClose) {
        modalClose.addEventListener('click', closeVideoModal);
    }

    // Modal overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeVideoModal);
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });

    // ===== Smooth Scroll for Anchor Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#' || href.length <= 1) {
                e.preventDefault();
                return;
            }

            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();

                const headerHeight = 80; // Fixed header height
                const targetPosition = targetElement.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== Lazy Loading for Images =====
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ===== Scroll Animations =====
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.course-card, .placement-card, .career-card, .learning-card, .testimonial-card, .wm-card');

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(30px)';

                    setTimeout(() => {
                        entry.target.style.transition = 'all 0.6s ease';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);

                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        elements.forEach(el => observer.observe(el));
    };

    // Initialize scroll animations
    animateOnScroll();

    // ===== Phone Number Formatting =====
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            // Remove non-numeric characters
            let value = e.target.value.replace(/\D/g, '');

            // Limit to 10 digits
            if (value.length > 10) {
                value = value.slice(0, 10);
            }

            e.target.value = value;
        });
    }

    // ===== Form Input Focus Effects =====
    const formInputs = document.querySelectorAll('.form-group input, .form-group select');
    formInputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function () {
            this.parentElement.classList.remove('focused');
        });
    });

    // ===== Placeholder Images =====
    // Replace broken images with placeholder
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function () {
            // Create a placeholder SVG
            const placeholder = 'data:image/svg+xml,%3Csvg width="400" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="400" height="300" fill="%232a2a2a"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="%23666"%3EImage Placeholder%3C/text%3E%3C/svg%3E';
            this.src = placeholder;
        });
    });

    // ===== Hero Background Slider =====
    const heroSlides = document.querySelectorAll('.hero-slide');
    if (heroSlides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 4000; // 4 seconds

        function nextSlide() {
            heroSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % heroSlides.length;
            heroSlides[currentSlide].classList.add('active');
        }

        setInterval(nextSlide, slideInterval);
    }

    // ===== Initialize =====
    // console.log('MAAC Hero Page initialized successfully');

})();
