// Main JavaScript for portfolio interactions
// Features: mobile navigation, theme toggle, smooth scrolling, header effects

// wrap all logic after DOM ready
window.addEventListener('DOMContentLoaded', () => {
    /* ------------------------------
       Mobile navigation handling
       ------------------------------ */
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav__menu');
    const navLinks = document.querySelectorAll('.nav__link');

    const toggleMenu = () => {
        const isOpen = navMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
    };

    hamburger.addEventListener('click', toggleMenu);

    // close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    /* ------------------------------
       Dark / light theme toggle
       ------------------------------ */
    const themeToggle = document.getElementById('theme-toggle');

    const setThemeIcon = (isLight) => {
        const icon = themeToggle.querySelector('i');
        icon.classList.remove('fa-moon', 'fa-sun');
        icon.classList.add(isLight ? 'fa-sun' : 'fa-moon');
    };

    const applyTheme = (isLight) => {
        document.body.classList.toggle('light-theme', isLight);
        setThemeIcon(isLight);
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    };

    // initialize theme on load
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const useLight = savedTheme === 'light' || (!savedTheme && prefersLight);
    applyTheme(useLight);

    themeToggle.addEventListener('click', () => {
        const isLightNow = document.body.classList.toggle('light-theme');
        setThemeIcon(isLightNow);
        localStorage.setItem('theme', isLightNow ? 'light' : 'dark');
    });

    /* ------------------------------
       Smooth scrolling & header effects
       ------------------------------ */
    // smooth scroll for internal anchors
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').slice(1);
            if (targetId) {
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // header effects on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});
