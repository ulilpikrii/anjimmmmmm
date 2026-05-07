// ============================================
// Evolution Karya Lintas Data - Main Script
// script.js
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Hamburger Menu Toggle
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileNav = document.getElementById('mobile-nav');

    if (hamburgerBtn && mobileNav) {
        hamburgerBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            const isOpen = mobileNav.classList.toggle('active');
            // Toggle icon between menu and close
            const icon = hamburgerBtn.querySelector('.material-symbols-outlined');
            if (icon) {
                icon.textContent = isOpen ? 'close' : 'menu';
            }
        });

        // Close menu when clicking a nav link
        mobileNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                mobileNav.classList.remove('active');
                const icon = hamburgerBtn.querySelector('.material-symbols-outlined');
                if (icon) icon.textContent = 'menu';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (e) {
            if (!mobileNav.contains(e.target) && !hamburgerBtn.contains(e.target)) {
                mobileNav.classList.remove('active');
                const icon = hamburgerBtn.querySelector('.material-symbols-outlined');
                if (icon) icon.textContent = 'menu';
            }
        });

        // Close menu on resize to desktop
        window.addEventListener('resize', function () {
            if (window.innerWidth >= 768) {
                mobileNav.classList.remove('active');
                const icon = hamburgerBtn.querySelector('.material-symbols-outlined');
                if (icon) icon.textContent = 'menu';
            }
        });
    }
});
