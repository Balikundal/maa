/**
 * MAAC Chandigarh - Dynamic Footer Loader (Modern Compact Design)
 * Embeds footer HTML directly to allow usage across all pages.
 * Auto-detects root path to ensure CSS/Images load correctly from any subfolder.
 */

(function () {
    // 1. Determine Root Path from Script Location
    function getRootPath() {
        const script = document.currentScript;
        if (script && script.src) {
            const url = script.src;
            // Handle different URL structures (local file vs server)
            try {
                const urlObj = new URL(url);
                const path = urlObj.pathname;
                const folderIndex = path.indexOf('/Footer/');
                if (folderIndex !== -1) {
                    return path.substring(0, folderIndex) + '/';
                }
            } catch (e) {
                // Fallback for file:// protocol or relative paths
                const parts = url.split('/');
                let footerIdx = parts.findIndex(p => p === 'Footer');
                if (footerIdx !== -1) {
                    return parts.slice(0, footerIdx).join('/') + '/';
                }
            }
        }
        console.warn('MAAC Footer: Could not determine root path. Defaulting to relative.');
        return '../'; // Default fallback
    }

    const rootPath = getRootPath();

    // 2. Define Footer HTML (The NEW Design)
    let footerHTML = `
<footer class="modern-footer">
    <!-- 1. Integrated CTA Strip -->
    <div class="footer-cta-strip">
        <div class="cta-content">
            <h3>Ready to start your creative career?</h3>
            <p>Book a free demo class today.</p>
        </div>
        <a href="{{ROOT}}Pages/contact.html" class="cta-button">
            Get Started <i class="fas fa-arrow-right"></i>
        </a>
    </div>

    <div class="footer-main">
        <div class="footer-grid">
            <!-- Brand Section -->
            <div class="brand-section">
                <img src="{{ROOT}}media/Logos and Icons/maac-chandigarh-1.png" alt="MAAC Chandigarh" class="brand-logo">
                <p class="brand-desc">
                    Premier institute for 3D Animation, VFX, and Gaming. 
                    Learning centers in Sec 34, Sec 17, and Mohali.
                </p>
                <div class="brand-socials">
                    <a href="https://www.instagram.com/maacchandigarh" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                    <a href="https://www.linkedin.com/company/maac-chandigarh" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <a href="https://www.youtube.com/@MAACChandigarh" target="_blank" rel="noopener" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                    <a href="https://www.facebook.com/maacchandigarh" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                </div>
            </div>

            <!-- Accordion Menus -->
            
            <div class="links-group">
                <details open>
                    <summary>Courses <i class="fas fa-chevron-down"></i></summary>
                    <ul>
                        <li><a href="{{ROOT}}Pages/3d_animation/3D_animation.html">3D Animation</a></li>
                        <li><a href="{{ROOT}}Pages/3d_animation/vfx-visual-effects.html">VFX (Visual Effects)</a></li>
                        <li><a href="{{ROOT}}Pages/3d_animation/game-designing.html">Game Design</a></li>
                        <li><a href="{{ROOT}}Pages/3d_animation/Graphic-design.html">Graphic & Web</a></li>
                        <li><a href="{{ROOT}}Pages/3d_animation/MOTION GRAPHICS & BROADCAST/broadcast-plus.html">Broadcast</a></li>
                    </ul>
                </details>
            </div>

            <div class="links-group">
                <details open>
                    <summary>Institute <i class="fas fa-chevron-down"></i></summary>
                    <ul>
                        <li><a href="{{ROOT}}Pages/Chandigarh.html#placements">Placements</a></li>
                        <li><a href="{{ROOT}}Pages/about.html">Our Faculty</a></li>
                        <li><a href="{{ROOT}}Pages/Chandigarh.html">Student Works</a></li>
                        <li><a href="{{ROOT}}Pages/blog.html">Latest Blog</a></li>
                        <li><a href="{{ROOT}}Pages/contact.html">Contact Us</a></li>
                    </ul>
                </details>
            </div>

            <!-- Compact Contact Block -->
            <div class="contact-group">
                <details open>
                    <summary>Locations <i class="fas fa-chevron-down"></i></summary>
                    <div class="contact-cards">
                        <div class="contact-card">
                            <i class="fas fa-map-pin"></i>
                            <div>
                                <strong>Sec 34</strong>
                                <a href="tel:+917814502266">781-450-2266</a>
                            </div>
                        </div>
                        <div class="contact-card">
                            <i class="fas fa-map-pin"></i>
                            <div>
                                <strong>Sec 17</strong>
                                <a href="tel:+917307420777">730-742-0777</a>
                            </div>
                        </div>
                        <div class="contact-card">
                            <i class="fas fa-map-pin"></i>
                            <div>
                                <strong>Mohali</strong>
                                <a href="tel:+917303658358">730-365-8358</a>
                            </div>
                        </div>
                    </div>
                </details>
            </div>
        </div>
    </div>

    <!-- Minimal Bottom Bar -->
    <div class="footer-bottom">
        <div class="copyright">
            &copy; <span id="current-year">2026</span> MAAC Chandigarh.
        </div>
        <div class="legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
        </div>
        <!-- Simple Floating Action Button (Integrated visually) -->
        <div class="mobile-fab">
            <a href="tel:+917814502266" class="fab-btn"><i class="fas fa-phone"></i> Call</a>
            <a href="https://wa.me/917814502266" class="fab-btn whatsapp"><i class="fab fa-whatsapp"></i> Chat</a>
        </div>
    </div>
</footer>
    `;

    // 3. Process HTML Logic
    // Replace {{ROOT}} with calculated path
    footerHTML = footerHTML.replace(/{{ROOT}}/g, rootPath);

    // 4. Inject Function
    function injectFooter() {
        // Find or create container
        let container = document.getElementById('maac-footer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'maac-footer';
            document.body.appendChild(container);
        }

        container.innerHTML = footerHTML;

        // Inject CSS if needed (layout.css handles both header/footer)
        const cssPath = `${rootPath}assets/css/layout.css`;
        // Check if css is already loaded by checking href suffix to avoid duplicates
        const isCssLoaded = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(link => link.href.includes('layout.css'));

        if (!isCssLoaded) {
            const cssLink = document.createElement('link');
            cssLink.rel = 'stylesheet';
            cssLink.href = cssPath;
            document.head.appendChild(cssLink);
        }

        // Inject FontAwesome if needed
        if (!document.querySelector('link[href*="font-awesome"]') && !document.querySelector('script[src*="font-awesome"]')) {
            const fa = document.createElement('link');
            fa.rel = 'stylesheet';
            fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';
            document.head.appendChild(fa);
        }

        initFooterLogic();
    }

    // 5. Initialize Interactive Logic (Accordion etc)
    function initFooterLogic() {
        // Year
        const yearSpan = document.getElementById('current-year');
        if (yearSpan) yearSpan.textContent = new Date().getFullYear();

        // Responsive Details/Summary Logic
        const detailsElements = document.querySelectorAll('footer.modern-footer details');

        function handleResize() {
            const isMobile = window.innerWidth < 768;

            detailsElements.forEach(detail => {
                if (isMobile) {
                    if (!detail.hasAttribute('data-user-toggled')) {
                        detail.removeAttribute('open');
                    }
                } else {
                    detail.setAttribute('open', '');
                }
            });
        }

        // Init and Listen
        handleResize();
        window.addEventListener('resize', handleResize);

        detailsElements.forEach(detail => {
            detail.addEventListener('toggle', () => {
                if (window.innerWidth < 768) {
                    detail.setAttribute('data-user-toggled', 'true');
                }
            });
        });
    }

    // Run Injection
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectFooter);
    } else {
        injectFooter();
    }

})();
