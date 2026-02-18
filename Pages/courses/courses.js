/* ============================================
   MAAC Chandigarh - Courses Page Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Skill Circle Animation
    const skillCircles = document.querySelectorAll('.circle-progress');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const circle = entry.target;
                const percent = circle.getAttribute('data-percent');
                const radius = circle.r.baseVal.value;
                const circumference = 2 * Math.PI * radius;
                
                circle.style.strokeDasharray = circumference;
                const offset = circumference - (percent / 100) * circumference;
                circle.style.strokeDashoffset = offset;
                
                skillObserver.unobserve(circle);
            }
        });
    }, { threshold: 0.5 });

    skillCircles.forEach(circle => skillObserver.observe(circle));

    // Smooth Scroll for "See All Courses"
    const seeAllBtn = document.querySelector('.btn-see-all');
    if (seeAllBtn) {
        seeAllBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
        });
    }
});
