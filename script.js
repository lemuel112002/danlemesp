document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('#navMenu .nav-link');
    const sections = document.querySelectorAll('.page-section');

    /* ---------- 1. Close the mobile menu after choosing a section ---------- */
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('show')) {
                bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
            }
        });
    });

    /* ---------- 2. Highlight the nav link of the section in view ---------- */
    function setActive(id) {
        navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === '#' + id;
            link.classList.toggle('active', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    if ('IntersectionObserver' in window) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        sections.forEach((section) => spy.observe(section));
    }
    setActive('aboutme');

    /* ---------- 3. Slide-in animation when an element scrolls into view ---------- */
    const slideItems = document.querySelectorAll('.slide');

    if ('IntersectionObserver' in window) {
        const slider = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        slideItems.forEach((item) => slider.observe(item));
    } else {
        slideItems.forEach((item) => item.classList.add('in-view'));
    }

    /* ---------- 4. Light / Dark theme toggle (default: dark) ---------- */
    const STORAGE_KEY = 'portfolio-theme';
    const root = document.documentElement;
    const toggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeLabel = document.getElementById('themeLabel');

    function applyTheme(theme) {
        root.setAttribute('data-bs-theme', theme);

        if (theme === 'dark') {
            themeIcon.className = 'bi bi-moon-stars-fill';
            themeLabel.textContent = 'Dark';
            toggleBtn.setAttribute('aria-label', 'Switch to light theme');
        } else {
            themeIcon.className = 'bi bi-sun-fill';
            themeLabel.textContent = 'Light';
            toggleBtn.setAttribute('aria-label', 'Switch to dark theme');
        }
    }

    // Sync the button with the theme already applied in <head>
    applyTheme(root.getAttribute('data-bs-theme') === 'light' ? 'light' : 'dark');

    toggleBtn.addEventListener('click', () => {
        const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch (e) { /* storage blocked: theme still works for this visit */ }
    });

    (function () {
            var theme = 'dark';
            try { theme = localStorage.getItem('portfolio-theme') || 'dark'; } catch (e) {}
            if (theme !== 'light' && theme !== 'dark') theme = 'dark';
            document.documentElement.setAttribute('data-bs-theme', theme);
            document.documentElement.classList.add('has-js');
    })();
});
