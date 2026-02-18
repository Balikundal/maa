/**
 * MAAC Chandigarh - Dynamic Header Loader
 * Embeds header HTML directly to avoid file:// protocol CORS issues.
 */

(function () {
    // 1. Calculate Relative Path Prefix for Local Filesystem
    // This allows us to convert "/Pages/..." to "../../Pages/..." dynamically
    function getRelativePrefix() {
        const protocol = window.location.protocol;
        if (protocol !== 'file:') return ''; // For server usage, root relative is fine (empty prefix, keep /)

        // However, for file:// we need strict relative paths
        const pathname = window.location.pathname.replace(/\\/g, '/');
        const rootFolder = "Full Website";
        let pathSegments = pathname.split('/');

        // Handle leading empty segment usually found in pathnames like /C:/User...
        if (pathSegments[0] === '') pathSegments.shift();

        let rootIndex = -1;
        // Case-insensitive search
        for (let i = 0; i < pathSegments.length; i++) {
            if (decodeURIComponent(pathSegments[i]).toLowerCase() === rootFolder.toLowerCase()) {
                rootIndex = i;
                break;
            }
        }

        if (rootIndex === -1) return ''; // Fallback

        // Depth = segments after root - 1 (for the file itself)
        const depth = (pathSegments.length - 1) - (rootIndex + 1);

        let prefix = '';
        for (let i = 0; i < depth; i++) {
            prefix += '../';
        }
        return prefix;
    }

    const prefix = getRelativePrefix();

    // 2. Define Header HTML with placeholders or standard paths
    // We will replace 'href="/' and 'src="/' with the calculated prefix
    // Note: We removed the <link> tag from here to inject it manually with correct path
    let headerHTML = `
<header class="main-header">
    <div class="header-container">
        <!-- Logo Section -->
        <div class="logo-section">
            <a href="/Pages/hero.html" class="logo-link">
                <!-- Ensure strict referencing for logo -->
                <img src="/media/Logos and Icons/maac-chandigarh-1.png" alt="MAAC Chandigarh Logo" class="logo-image">
            </a>
        </div>

        <!-- Desktop Navigation Menu -->
        <nav class="desktop-nav">
            <ul class="nav-menu">
                <li class="nav-item"><a href="/Pages/hero.html" class="nav-link">Home</a></li>
                <li class="nav-item"><a href="/Pages/about.html" class="nav-link">About Us</a></li>

                <!-- Courses Dropdown -->
                <li class="nav-item has-dropdown">
                    <a href="#courses" class="nav-link">Courses <span class="dropdown-arrow">▼</span></a>
                    <ul class="dropdown-menu">
                        <!-- 3D Animation -->
                        <li class="has-submenu">
                            <a href="/Pages/3d_animation/3D_animation.html" class="dropdown-link dropdown-toggle">3D
                                Animation <span class="submenu-indicator">▶</span></a>
                            <ul class="submenu">
                                <li><a href="/Pages/3d_animation/3D/AD3D EDGE PLUS.html" class="dropdown-link">AD3D Edge
                                        Plus</a></li>
                                <li><a href="/Pages/3d_animation/3D/3d-and-realtime-design.html"
                                        class="dropdown-link">3D & Realtime Design</a></li>
                                <li><a href="/Pages/3d_animation/3D/d3d.html" class="dropdown-link">D3D</a></li>
                                <li><a href="/Pages/3d_animation/3D/dafm.html" class="dropdown-link">DAFM</a></li>
                            </ul>
                        </li>

                        <!-- VFX -->
                        <li class="has-submenu">
                            <a href="/Pages/3d_animation/vfx-visual-effects.html"
                                class="dropdown-link dropdown-toggle">VFX <span class="submenu-indicator">▶</span></a>
                            <ul class="submenu">
                                <li><a href="/Pages/3d_animation/Vfx/advfx-plus.html" class="dropdown-link">ADVFX
                                        Plus</a></li>
                                <li><a href="/Pages/3d_animation/Vfx/vfx-plus.html" class="dropdown-link">VFX Plus</a>
                                </li>
                                <li><a href="/Pages/3d_animation/Vfx/compositing-&-editing-plus.html"
                                        class="dropdown-link">Compositing & Editing</a></li>
                            </ul>
                        </li>

                        <!-- Game Design -->
                        <li class="has-submenu">
                            <a href="/Pages/3d_animation/game-designing.html" class="dropdown-link dropdown-toggle">Game
                                Design <span class="submenu-indicator">▶</span></a>
                            <ul class="submenu">
                                <li><a href="/Pages/3d_animation/Game/adidg-plus.html" class="dropdown-link">ADIDG
                                        Plus</a></li>
                                <li><a href="/Pages/3d_animation/Game/pmgdi.html" class="dropdown-link">PMGDI</a></li>
                                <li><a href="/Pages/3d_animation/Game/apgdi.html" class="dropdown-link">APGDI</a></li>
                                <li><a href="/Pages/3d_animation/Game/3dgai.html" class="dropdown-link">3D GAI</a></li>
                            </ul>
                        </li>

                        <!-- Digital Content Creation -->
                        <li class="has-submenu">
                            <a href="/Pages/3d_animation/Graphic-design.html"
                                class="dropdown-link dropdown-toggle">Digital Content <span
                                    class="submenu-indicator">▶</span></a>
                            <ul class="submenu">
                                <li><a href="/Pages/3d_animation/digital-content-creation/apdmd.html"
                                        class="dropdown-link">APDMD</a></li>
                                <li><a href="/Pages/3d_animation/digital-content-creation/apdmc-plus.html"
                                        class="dropdown-link">APDMC Plus</a></li>
                                <li><a href="/Pages/3d_animation/digital-content-creation/dgwa-plus.html"
                                        class="dropdown-link">DGWA Plus</a></li>
                                <li><a href="/Pages/3d_animation/digital-content-creation/ui-ux-design-pro.html"
                                        class="dropdown-link">UI/UX Design Pro</a></li>
                            </ul>
                        </li>

                        <!-- Broadcast -->
                        <li class="has-submenu">
                            <a href="/Pages/3d_animation/motion-graphics.html"
                                class="dropdown-link dropdown-toggle">Motion Graphics <span
                                    class="submenu-indicator">▶</span></a>
                            <ul class="submenu">
                                <li><a href="/Pages/3d_animation/MOTION GRAPHICS & BROADCAST/broadcast-plus.html"
                                        class="dropdown-link">Broadcast Plus</a></li>
                                <li><a href="/Pages/3d_animation/MOTION GRAPHICS & BROADCAST/APMG.html"
                                        class="dropdown-link">APMG</a></li>
                            </ul>
                        </li>

                        <!-- Filmmaking -->
                        <li class="has-submenu">
                            <a href="/Pages/3d_animation/filmmaking.html"
                                class="dropdown-link dropdown-toggle">Filmmaking <span
                                    class="submenu-indicator">▶</span></a>
                            <ul class="submenu">
                                <li><a href="/Pages/3d_animation/FILMMAKING/digital-film-making.html"
                                        class="dropdown-link">Digital Filmmaking</a></li>
                                <li><a href="/Pages/3d_animation/FILMMAKING/ppvp.html" class="dropdown-link">PPVP</a>
                                </li>
                            </ul>
                        </li>

                        <!-- Skill Enhancement -->
                        <li class="has-submenu">
                            <a href="#" class="dropdown-link dropdown-toggle">Skill Enhancement <span
                                    class="submenu-indicator">▶</span></a>
                            <ul class="submenu">
                                <li><a href="/Pages/3d_animation/skill-enhancement/Maya Pro.html"
                                        class="dropdown-link">Maya Pro</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/BLENDER PRO.html"
                                        class="dropdown-link">Blender Pro</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/advance-compositing.html"
                                        class="dropdown-link">Advance Compositing</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/compositing-plus.html"
                                        class="dropdown-link">Compositing Plus</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/design-viz-pro.html"
                                        class="dropdown-link">Design Viz Pro</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/digital-photography.html"
                                        class="dropdown-link">Digital Photography</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/gen-AI.html"
                                        class="dropdown-link">Gen AI</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>



                <!-- Locations Dropdown -->
                <li class="nav-item has-dropdown">
                    <a href="#locations" class="nav-link">Locations <span class="dropdown-arrow">▼</span></a>
                    <ul class="dropdown-menu">
                        <li><a href="/Pages/Chandigarh.html" class="dropdown-link">Chandigarh</a></li>
                        <li><a href="/Pages/Mohali.html" class="dropdown-link">Mohali</a></li>
                    </ul>
                </li>

                <li class="nav-item"><a href="/Pages/blog.html" class="nav-link">Blog</a></li>
                <li class="nav-item"><a href="/Pages/contact.html" class="nav-link">Contact</a></li>
            </ul>
        </nav>

        <!-- CTA Button -->
        <div class="cta-section">
            <a href="#book-demo" class="cta-button">Book Free Demo</a>
        </div>

        <!-- Mobile Hamburger Menu Icon -->
        <button class="hamburger-menu" aria-label="Toggle menu">
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
        </button>
    </div>
</header>

<!-- Mobile Side Panel -->
<div class="mobile-menu-overlay">
    <div class="mobile-menu-panel">
        <!-- Close Button -->
        <button class="close-menu" aria-label="Close menu">
            <span class="close-icon">&times;</span>
        </button>

        <!-- Mobile Navigation -->
        <nav class="mobile-nav">
            <ul class="mobile-nav-menu">
                <li class="mobile-nav-item"><a href="/Pages/hero.html" class="mobile-nav-link">Home</a></li>
                <li class="mobile-nav-item"><a href="/Pages/about.html" class="mobile-nav-link">About Us</a></li>

                <!-- Courses Dropdown -->
                <li class="mobile-nav-item mobile-has-dropdown">
                    <button class="mobile-dropdown-toggle">Courses <span class="mobile-arrow">▼</span></button>
                    <ul class="mobile-dropdown-menu">
                        <!-- 3D Animation -->
                        <li class="mobile-nav-item mobile-has-dropdown">
                            <button class="mobile-dropdown-toggle submenu-toggle">3D Animation <span
                                    class="mobile-arrow">▼</span></button>
                            <ul class="mobile-dropdown-menu">
                                <li><a href="/Pages/3d_animation/3D/AD3D EDGE PLUS.html"
                                        class="mobile-dropdown-link">AD3D Edge Plus</a></li>
                                <li><a href="/Pages/3d_animation/3D/3d-and-realtime-design.html"
                                        class="mobile-dropdown-link">3D & Realtime Design</a></li>
                                <li><a href="/Pages/3d_animation/3D/d3d.html" class="mobile-dropdown-link">D3D</a></li>
                                <li><a href="/Pages/3d_animation/3D/dafm.html" class="mobile-dropdown-link">DAFM</a>
                                </li>
                            </ul>
                        </li>

                        <!-- VFX -->
                        <li class="mobile-nav-item mobile-has-dropdown">
                            <button class="mobile-dropdown-toggle submenu-toggle">VFX <span
                                    class="mobile-arrow">▼</span></button>
                            <ul class="mobile-dropdown-menu">
                                <li><a href="/Pages/3d_animation/Vfx/advfx-plus.html" class="mobile-dropdown-link">ADVFX
                                        Plus</a></li>
                                <li><a href="/Pages/3d_animation/Vfx/vfx-plus.html" class="mobile-dropdown-link">VFX
                                        Plus</a></li>
                                <li><a href="/Pages/3d_animation/Vfx/compositing-&-editing-plus.html"
                                        class="mobile-dropdown-link">Compositing & Editing</a></li>
                            </ul>
                        </li>

                        <!-- Game Design -->
                        <li class="mobile-nav-item mobile-has-dropdown">
                            <button class="mobile-dropdown-toggle submenu-toggle">Game Design <span
                                    class="mobile-arrow">▼</span></button>
                            <ul class="mobile-dropdown-menu">
                                <li><a href="/Pages/3d_animation/Game/adidg-plus.html"
                                        class="mobile-dropdown-link">ADIDG Plus</a></li>
                                <li><a href="/Pages/3d_animation/Game/pmgdi.html" class="mobile-dropdown-link">PMGDI</a>
                                </li>
                                <li><a href="/Pages/3d_animation/Game/apgdi.html" class="mobile-dropdown-link">APGDI</a>
                                </li>
                                <li><a href="/Pages/3d_animation/Game/3dgai.html" class="mobile-dropdown-link">3D
                                        GAI</a></li>
                            </ul>
                        </li>

                        <!-- Digital Content -->
                        <li class="mobile-nav-item mobile-has-dropdown">
                            <button class="mobile-dropdown-toggle submenu-toggle">Digital Content <span
                                    class="mobile-arrow">▼</span></button>
                            <ul class="mobile-dropdown-menu">
                                <li><a href="/Pages/3d_animation/digital-content-creation/apdmd.html"
                                        class="mobile-dropdown-link">APDMD</a></li>
                                <li><a href="/Pages/3d_animation/digital-content-creation/apdmc-plus.html"
                                        class="mobile-dropdown-link">APDMC Plus</a></li>
                                <li><a href="/Pages/3d_animation/digital-content-creation/dgwa-plus.html"
                                        class="mobile-dropdown-link">DGWA Plus</a></li>
                                <li><a href="/Pages/3d_animation/digital-content-creation/ui-ux-design-pro.html"
                                        class="mobile-dropdown-link">UI/UX Design Pro</a></li>
                            </ul>
                        </li>

                        <!-- Motion Graphics -->
                        <li class="mobile-nav-item mobile-has-dropdown">
                            <button class="mobile-dropdown-toggle submenu-toggle">Motion Graphics <span
                                    class="mobile-arrow">▼</span></button>
                            <ul class="mobile-dropdown-menu">
                                <li><a href="/Pages/3d_animation/MOTION GRAPHICS & BROADCAST/broadcast-plus.html"
                                        class="mobile-dropdown-link">Broadcast Plus</a></li>
                                <li><a href="/Pages/3d_animation/MOTION GRAPHICS & BROADCAST/APMG.html"
                                        class="mobile-dropdown-link">APMG</a></li>
                            </ul>
                        </li>

                        <!-- Filmmaking -->
                        <li class="mobile-nav-item mobile-has-dropdown">
                            <button class="mobile-dropdown-toggle submenu-toggle">Filmmaking <span
                                    class="mobile-arrow">▼</span></button>
                            <ul class="mobile-dropdown-menu">
                                <li><a href="/Pages/3d_animation/FILMMAKING/digital-film-making.html"
                                        class="mobile-dropdown-link">Digital Filmmaking</a></li>
                                <li><a href="/Pages/3d_animation/FILMMAKING/ppvp.html"
                                        class="mobile-dropdown-link">PPVP</a></li>
                            </ul>
                        </li>

                        <!-- Skill Enhancement -->
                        <li class="mobile-nav-item mobile-has-dropdown">
                            <button class="mobile-dropdown-toggle submenu-toggle">Skill Enhancement <span
                                    class="mobile-arrow">▼</span></button>
                            <ul class="mobile-dropdown-menu">
                                <li><a href="/Pages/3d_animation/skill-enhancement/Maya Pro.html"
                                        class="mobile-dropdown-link">Maya Pro</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/BLENDER PRO.html"
                                        class="mobile-dropdown-link">Blender Pro</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/advance-compositing.html"
                                        class="mobile-dropdown-link">Advance Compositing</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/compositing-plus.html"
                                        class="mobile-dropdown-link">Compositing Plus</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/design-viz-pro.html"
                                        class="mobile-dropdown-link">Design Viz Pro</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/digital-photography.html"
                                        class="mobile-dropdown-link">Digital Photography</a></li>
                                <li><a href="/Pages/3d_animation/skill-enhancement/gen-AI.html"
                                        class="mobile-dropdown-link">Gen AI</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>


                <!-- Locations Dropdown -->
                <li class="mobile-nav-item mobile-has-dropdown">
                    <button class="mobile-dropdown-toggle">Locations <span class="mobile-arrow">▼</span></button>
                    <ul class="mobile-dropdown-menu">
                        <li><a href="/Pages/Chandigarh.html" class="mobile-dropdown-link">Chandigarh</a></li>
                        <li><a href="/Pages/Mohali.html" class="mobile-dropdown-link">Mohali</a></li>
                    </ul>
                </li>

                <li class="mobile-nav-item"><a href="/Pages/blog.html" class="mobile-nav-link">Blog</a></li>
                <li class="mobile-nav-item"><a href="/Pages/contact.html" class="mobile-nav-link">Contact</a></li>
            </ul>

            <!-- Mobile CTA Button -->
            <div class="mobile-cta-section">
                <a href="/Pages/book-demo.html" class="mobile-cta-button">Book Free Demo</a>
            </div>
        </nav>
    </div>
</div>
    `;

    // 3. Pre-process HTML to rectify paths immediately
    // If we are utilizing the prefix, we replace plain root '/' paths
    if (prefix) {
        // Replace href="/ with href="prefix
        headerHTML = headerHTML.replace(/href="\//g, `href="${prefix}`);
        // Replace src="/ with src="prefix
        headerHTML = headerHTML.replace(/src="\//g, `src="${prefix}`);
    }

    // 4. Define function to inject header
    function injectHeader() {
        // Check if container exists, if not create it at top of body
        let container = document.getElementById('header-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'header-container';
            document.body.prepend(container);
        }

        // Parse and Inject HTML
        const parser = new DOMParser();
        const doc = parser.parseFromString(headerHTML, 'text/html');

        // Extract header and mobile menu
        const header = doc.querySelector('header');
        const mobileMenu = doc.querySelector('.mobile-menu-overlay');

        // Clear container to prevent duplicates
        container.innerHTML = '';
        if (header) container.appendChild(header);

        const existingMobileMenu = document.querySelector('.mobile-menu-overlay');
        if (existingMobileMenu) existingMobileMenu.remove();

        if (mobileMenu) document.body.appendChild(mobileMenu);

        // 5. Inject globals.css and layout.css (Combined Header/Footer)
        // We use the computed prefix to find the files
        const globalsPath = `${prefix}assets/css/globals.css`;
        const layoutPath = `${prefix}assets/css/layout.css`;

        if (!document.querySelector(`link[href*="globals.css"]`)) {
            const globalLink = document.createElement('link');
            globalLink.rel = 'stylesheet';
            globalLink.href = globalsPath;
            document.head.appendChild(globalLink);
        }

        if (!document.querySelector(`link[href*="layout.css"]`)) {
            const layoutLink = document.createElement('link');
            layoutLink.rel = 'stylesheet';
            layoutLink.href = layoutPath;
            document.head.appendChild(layoutLink);
        }


        // 6. Initialize Header Logic (Mobile Menu, Scroll, etc.)
        // We run this directly here instead of loading an external script to avoid race conditions
        initHeaderLogic();
    }

    function initHeaderLogic() {
        // ===== Mobile Menu Logic =====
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
            toggle.onclick = null; // Clean slate
            toggle.onclick = function (e) {
                e.preventDefault();
                e.stopPropagation();

                const parent = this.closest('.mobile-nav-item');
                if (!parent) return;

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
                setTimeout(closeMenu, 200);
            };
        });

        // ===== Window Resize Handler =====
        let resizeTimer;
        window.onresize = function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                if (window.innerWidth > 768 && mobileMenuOverlay && mobileMenuOverlay.classList.contains('active')) {
                    closeMenu();
                }
            }, 250);
        };

        // ===== Header Scroll Effect =====
        const header = document.querySelector('.main-header');
        if (header) {
            window.onscroll = function () {
                if (window.pageYOffset > 10) {
                    header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                } else {
                    header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                }
            };
        }
    }

    // Run injection
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectHeader);
    } else {
        injectHeader();
    }
})();
