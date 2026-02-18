/**
 * MAAC Lead Form Loader
 * Usage: 
 * 1. Add <div class="maac-lead-form"></div> for embedded form.
 * 2. Add class "open-popup-form" to any button to open the popup.
 * 3. Call window.openMaacLeadForm() programmatically.
 */

(function () {
    // Shared Form HTML Template
    const FORM_TEMPLATE = `
        <form class="contact-form" onsubmit="return false;">
            <h3 class="form-title">Book Your Free Demo Class</h3>
            <p class="form-subtitle">Fill the form and our team will contact you shortly</p>

            <div class="form-group">
                <input type="text" name="name" placeholder="Your Name *" required class="form-control">
            </div>

            <div class="form-group">
                <input type="email" name="email" placeholder="Email Address *" required class="form-control">
            </div>

            <div class="form-group">
                <input type="tel" name="phone" placeholder="Phone Number *" required pattern="[0-9]{10}" class="form-control">
            </div>

            <div class="form-group">
                <select name="course" required title="Select your preferred course" class="form-control">
                    <option value="">Select Course of Interest *</option>
                    <option value="3d-animation">3D Animation</option>
                    <option value="vfx">VFX (Visual Effects)</option>
                    <option value="graphic-design">Graphic Design</option>
                    <option value="game-design">Game Design</option>
                    <option value="motion-graphics">Motion Graphics</option>
                    <option value="filmmaking">Filmmaking</option>
                </select>
            </div>

            <div class="form-group">
                <select name="center" required title="Select nearest center" class="form-control">
                    <option value="">Select Nearest Center *</option>
                    <option value="chandigarh-34">Chandigarh Sector 34A</option>
                    <option value="chandigarh-17">Chandigarh Sector 17</option>
                    <option value="mohali">Mohali Phase 7</option>
                </select>
            </div>

            <button type="submit" class="btn btn-submit">Get Free Demo</button>

            <p class="form-note">By submitting, you agree to our Terms & Privacy Policy</p>
        </form>
    `;

    // Wait for DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        injectStyles();
        initEmbeddedForms();
        initPopupSystem();
    }

    function initEmbeddedForms() {
        const containers = document.querySelectorAll('.maac-lead-form');
        containers.forEach(container => {
            // Only inject if empty (to avoid overwriting if run multiple times)
            if (!container.querySelector('form')) {
                container.innerHTML = FORM_TEMPLATE;
                setupFormHandlers(container.querySelector('form'));
            }
        });
    }

    function initPopupSystem() {
        // Create Modal HTML if not exists
        if (!document.getElementById('maac-modal')) {
            const modal = document.createElement('div');
            modal.id = 'maac-modal';
            modal.className = 'maac-modal-overlay';
            modal.innerHTML = `
                <div class="maac-modal-content">
                    <button class="maac-modal-close" aria-label="Close">&times;</button>
                    <div class="maac-modal-body">
                        ${FORM_TEMPLATE}
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            // Bind Form Handler for Modal Form
            setupFormHandlers(modal.querySelector('form'));

            // Bind Close Events
            modal.querySelector('.maac-modal-close').addEventListener('click', closePopup);
            modal.addEventListener('click', function (e) {
                if (e.target === modal) closePopup();
            });
        }

        // Bind "Open Popup" Triggers
        document.addEventListener('click', function (e) {
            if (e.target.closest('.open-popup-form')) {
                e.preventDefault();
                openPopup();
            }
        });

        // Global Access
        window.openMaacLeadForm = openPopup;
    }

    function openPopup() {
        const modal = document.getElementById('maac-modal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    }

    function closePopup() {
        const modal = document.getElementById('maac-modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    function injectStyles() {
        if (document.getElementById('maac-form-styles')) return;

        const style = document.createElement('style');
        style.id = 'maac-form-styles';
        style.textContent = `
            /* --- Embedded Form Styles --- */
            .maac-lead-form { width: 100%; }
            .contact-form {
                background: #2a2a2a;
                padding: 30px;
                border-radius: 12px;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
                border: 1px solid #3d3d3d;
                font-family: 'Segoe UI', sans-serif;
            }
            .form-title {
                text-align: center; color: #ffffff; margin-top: 0; margin-bottom: 10px; font-size: 1.5rem;
            }
            .form-subtitle {
                text-align: center; color: #a0a0a0; margin-bottom: 25px; font-size: 0.9em;
            }
            .form-group { margin-bottom: 15px; }
            .form-control {
                width: 100%; padding: 12px 15px; background: #1a1a1a;
                border: 1px solid #3d3d3d; border-radius: 6px; color: #e0e0e0;
                box-sizing: border-box; font-size: 1rem;
            }
            .form-control:focus {
                outline: none; border-color: #ff6b35; background: #222;
            }
            .btn-submit {
                width: 100%; padding: 12px; background: linear-gradient(135deg, #ff6b35, #ff4500);
                color: white; border: none; border-radius: 6px; font-weight: bold;
                cursor: pointer; margin-top: 10px; font-size: 1rem; transition: all 0.3s ease;
            }
            .btn-submit:hover { opacity: 0.9; transform: translateY(-2px); }
            .form-note { text-align: center; font-size: 0.8em; color: #777; margin-top: 15px; margin-bottom: 0; }
            .success-message { background: #2d5016; color: #a3e635; padding: 15px; border-radius: 8px; text-align: center; margin-bottom: 15px; border: 1px solid #4d7c0f; }
            .error-message { background: #5c1a1a; color: #fca5a5; padding: 15px; border-radius: 8px; text-align: center; margin-bottom: 15px; border: 1px solid #991b1b; }

            /* --- Modal Styles --- */
            .maac-modal-overlay {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(5px);
                display: flex; justify-content: center; align-items: center;
                z-index: 99999;
                opacity: 0; visibility: hidden; transition: all 0.3s ease;
            }
            .maac-modal-overlay.active { opacity: 1; visibility: visible; }
            .maac-modal-content {
                position: relative; width: 90%; max-width: 500px;
                transform: translateY(-20px); transition: all 0.3s ease;
            }
            .maac-modal-overlay.active .maac-modal-content { transform: translateY(0); }
            .maac-modal-body .contact-form {
                border: 1px solid #ff6b35; /* Highlight modal form */
                box-shadow: 0 15px 50px rgba(0,0,0,0.5);
            }
            .maac-modal-close {
                position: absolute; top: 10px; right: 15px;
                background: none; border: none; font-size: 28px; color: #aaa;
                cursor: pointer; z-index: 10;
            }
            .maac-modal-close:hover { color: #fff; }
        `;
        document.head.appendChild(style);
    }

    function setupFormHandlers(form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;

            // Simulate submission
            setTimeout(() => {
                showMessage(form, 'success', 'Thank you! We will contact you shortly.');
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;

                // If in modal, close after 2 seconds
                if (form.closest('.maac-modal-content')) {
                    setTimeout(closePopup, 3000);
                }
            }, 1000);
        });
    }

    function showMessage(form, type, message) {
        let msgDiv = form.querySelector('.success-message, .error-message');
        if (!msgDiv) {
            msgDiv = document.createElement('div');
            form.insertBefore(msgDiv, form.firstChild);
        }
        msgDiv.className = type === 'success' ? 'success-message' : 'error-message';
        msgDiv.textContent = message;
    }
})();
