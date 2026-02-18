/**
 * MAAC Chandigarh - Dynamic Header JavaScript
 * Handles mobile menu toggle and dropdown interactions
 */

(function () {
    'use strict';

    // ===== DOM Elements =====
    // ===== Mobile Menu Logic =====
    function initMobileMenu() {
        // Re-query elements strictly inside this function to ensure they exist
        const hamburgerMenu = document.querySelector('.hamburger-menu');
        const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
        const closeMenuBtn = document.querySelector('.close-menu');
        const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-dropdown-link');
        const body = document.body;

        // Open Menu
        if (hamburgerMenu) {
            hamburgerMenu.onclick = function (e) {
                e.preventDefault();
                mobileMenuOverlay.classList.add('active');
                hamburgerMenu.classList.add('active');
                body.classList.add('menu-open');
                body.style.overflow = 'hidden';
            };
        }

        // Close Menu Function
        function closeMenu() {
            if (mobileMenuOverlay) mobileMenuOverlay.classList.remove('active');
            if (hamburgerMenu) hamburgerMenu.classList.remove('active');
            body.classList.remove('menu-open');
            body.style.overflow = '';

            // Close all dropdowns when menu closes
            document.querySelectorAll('.mobile-has-dropdown.active').forEach(el => el.classList.remove('active'));
        }

        if (closeMenuBtn) {
            closeMenuBtn.onclick = closeMenu;
        }

        if (mobileMenuOverlay) {
            mobileMenuOverlay.onclick = function (e) {
                if (e.target === mobileMenuOverlay) closeMenu();
            };
        }

        // Dropdown Toggles
        mobileDropdownToggles.forEach(toggle => {
            // Remove old listeners if any to prevent duplicates (though typically clean slate)
            toggle.onclick = null;

            toggle.onclick = function (e) {
                e.preventDefault();
                e.stopPropagation();

                const parent = this.closest('.mobile-nav-item');
                if (!parent) return;

                // If this is a top-level toggle (Courses, Events, Locations)
                // We might want to close other top-level items? 
                // Let's implement accordion-style behavior for top level
                const isTopLevel = parent.parentElement.classList.contains('mobile-nav-menu');

                if (isTopLevel) {
                    const currentlyActive = document.querySelector('.mobile-nav-menu > .mobile-nav-item.mobile-has-dropdown.active');
                    if (currentlyActive && currentlyActive !== parent) {
                        currentlyActive.classList.remove('active');
                    }
                }

                parent.classList.toggle('active');
            };
        });

        // Close menu on link click
        mobileNavLinks.forEach(link => {
            link.onclick = function () {
                // Allow navigation to happen, then close
                setTimeout(closeMenu, 200);
            };
        });
    }

    // Attempt to init immediately
    initMobileMenu();

    // Also listen for a custom event 'headerLoaded' if we were to dispatch it, 
    // but simplified: Retry a few times in case of race conditions with injection
    setTimeout(initMobileMenu, 100);
    setTimeout(initMobileMenu, 500);

    // ===== Keyboard Navigation =====

    // Close menu on Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileMenuOverlay.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // ===== Window Resize Handler =====

    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            // Close mobile menu if window is resized to desktop size
            if (window.innerWidth > 768 && mobileMenuOverlay.classList.contains('active')) {
                closeMobileMenu();
            }
        }, 250);
    });

    // ===== Smooth Scroll for Anchor Links =====

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#" or "#book-demo" etc. (you can customize this)
            if (href === '#' || href.length <= 1) {
                e.preventDefault();
                return;
            }

            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();

                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== Header Scroll Effect (Optional Enhancement) =====

    let lastScroll = 0;
    const header = document.querySelector('.main-header');

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        // Add shadow on scroll
        if (currentScroll > 10) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });

    // ===== Initialize =====

    // ===== Local Path Correction for File Protocol =====
    function rectifyLocalPaths() {
        const pathname = window.location.pathname;
        const normalizedPath = pathname.replace(/\\/g, '/');

        // Identify root folder
        const rootFolder = "Full Website";
        let pathSegments = normalizedPath.split('/');
        if (pathSegments[0] === '') pathSegments.shift();

        let rootIndex = -1;
        for (let i = 0; i < pathSegments.length; i++) {
            if (decodeURIComponent(pathSegments[i]).toLowerCase() === rootFolder.toLowerCase()) {
                rootIndex = i;
                break;
            }
        }

        if (rootIndex !== -1) {
            // Calculate depth: number of segments after root, minus 1 for the filename
            const depth = (pathSegments.length - 1) - (rootIndex + 1);

            let prefix = '';
            for (let i = 0; i < depth; i++) {
                prefix += '../';
            }

            // Update links only if we are deep in the folders (depth > 0) or even at root to handle / correctly
            // Actually / always needs to remain / if served from root, but file:// needs ../ relative
            // So we always apply prefix.

            const elements = document.querySelectorAll('a[href^="/"], link[href^="/"], img[src^="/"], script[src^="/"]');

            elements.forEach(el => {
                if (el.hasAttribute('href')) {
                    const href = el.getAttribute('href');
                    if (href.startsWith('/')) {
                        el.setAttribute('href', prefix + href.substring(1));
                    }
                }
                if (el.hasAttribute('src')) {
                    const src = el.getAttribute('src');
                    if (src.startsWith('/')) {
                        el.setAttribute('src', prefix + src.substring(1));
                    }
                }
            });
        }
    }

    // Run immediately to fix links as they appear
    rectifyLocalPaths();

    console.log('MAAC Header initialized successfully');

})();
