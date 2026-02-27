/* ===================================================
   CONSTRUCTO - HOME PAGE JAVASCRIPT
   =================================================== */

(function () {
    'use strict';

    // ===================================================
    // STICKY NAVBAR + TOP BAR HIDE ON SCROLL
    // ===================================================
    const navbar = document.getElementById('navbar');
    const topBar = document.querySelector('.top-bar');
    const TOPBAR_HEIGHT = topBar ? topBar.offsetHeight : 42;
    const SCROLL_THRESHOLD = 60;

    window.addEventListener('scroll', function () {
        if (window.scrollY > SCROLL_THRESHOLD) {
            // Hide top bar
            if (topBar) topBar.classList.add('hidden');
            // Snap navbar to very top
            navbar.style.top = '0';
            navbar.classList.add('scrolled');
        } else {
            // Restore top bar
            if (topBar) topBar.classList.remove('hidden');
            // Push navbar back below top bar
            navbar.style.top = TOPBAR_HEIGHT + 'px';
            navbar.classList.remove('scrolled');
        }
    });


    // ===================================================
    // MOBILE NAV TOGGLE
    // ===================================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('open');
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('open')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });

        // Close menu on link click
        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('open');
                const icon = navToggle.querySelector('i');
                icon.classList.replace('fa-times', 'fa-bars');
            });
        });
    }

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    function updateActiveLink() {
        let currentSection = '';
        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' + currentSection || (currentSection === '' && href === '#')) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);


    // ===================================================
    // HERO SLIDER
    // ===================================================
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const sliderPrev = document.getElementById('sliderPrev');
    const sliderNext = document.getElementById('sliderNext');

    let currentSlide = 0;
    let sliderInterval = null;

    function goToSlide(index) {
        // Bounds check
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        // Remove active
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');

        currentSlide = index;

        // Add active
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');

        // Re-trigger animation
        const content = slides[currentSlide].querySelector('.slide-content');
        if (content) {
            content.style.animation = 'none';
            content.offsetHeight; // force reflow
            content.style.animation = '';
        }
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        sliderInterval = setInterval(nextSlide, 5500);
    }

    function stopAutoSlide() {
        clearInterval(sliderInterval);
    }

    if (slides.length > 0) {
        // Button controls
        if (sliderPrev) {
            sliderPrev.addEventListener('click', function () {
                stopAutoSlide();
                prevSlide();
                startAutoSlide();
            });
        }

        if (sliderNext) {
            sliderNext.addEventListener('click', function () {
                stopAutoSlide();
                nextSlide();
                startAutoSlide();
            });
        }

        // Dot controls
        dots.forEach(function (dot) {
            dot.addEventListener('click', function () {
                stopAutoSlide();
                goToSlide(parseInt(this.getAttribute('data-index')));
                startAutoSlide();
            });
        });

        // Start auto-slide
        startAutoSlide();

        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        const sliderEl = document.querySelector('.hero-slider');
        if (sliderEl) {
            sliderEl.addEventListener('touchstart', function (e) {
                touchStartX = e.touches[0].clientX;
            }, { passive: true });

            sliderEl.addEventListener('touchend', function (e) {
                touchEndX = e.changedTouches[0].clientX;
                const diff = touchStartX - touchEndX;
                if (Math.abs(diff) > 50) {
                    stopAutoSlide();
                    if (diff > 0) {
                        nextSlide();
                    } else {
                        prevSlide();
                    }
                    startAutoSlide();
                }
            }, { passive: true });
        }
    }


    // ===================================================
    // PORTFOLIO CAROUSEL
    // ===================================================
    const portfolioSlider = document.getElementById('portfolioSlider');
    const portfolioPrev = document.getElementById('portfolioPrev');
    const portfolioNext = document.getElementById('portfolioNext');

    if (portfolioSlider && portfolioPrev && portfolioNext) {
        const items = portfolioSlider.querySelectorAll('.portfolio-item');
        let portfolioIndex = 0;
        let visibleCount = getVisibleCount();

        function getVisibleCount() {
            const width = window.innerWidth;
            if (width <= 480) return 1;
            if (width <= 768) return 2;
            if (width <= 1024) return 3;
            return 5;
        }

        function getMaxIndex() {
            return Math.max(0, items.length - visibleCount);
        }

        function updatePortfolioItemWidth() {
            const pct = 100 / visibleCount;
            items.forEach(function (item) {
                item.style.flex = '0 0 ' + pct + '%';
            });
        }

        function movePortfolio(direction) {
            const maxIndex = getMaxIndex();
            portfolioIndex += direction;
            if (portfolioIndex < 0) portfolioIndex = 0;
            if (portfolioIndex > maxIndex) portfolioIndex = maxIndex;

            const itemWidth = portfolioSlider.querySelector('.portfolio-item').getBoundingClientRect().width;
            portfolioSlider.style.transform = 'translateX(-' + (portfolioIndex * itemWidth) + 'px)';
        }

        portfolioPrev.addEventListener('click', function () { movePortfolio(-1); });
        portfolioNext.addEventListener('click', function () { movePortfolio(1); });

        window.addEventListener('resize', function () {
            visibleCount = getVisibleCount();
            updatePortfolioItemWidth();
            const maxIndex = getMaxIndex();
            if (portfolioIndex > maxIndex) portfolioIndex = maxIndex;

            const itemWidth = portfolioSlider.querySelector('.portfolio-item').getBoundingClientRect().width;
            portfolioSlider.style.transform = 'translateX(-' + (portfolioIndex * itemWidth) + 'px)';
        });

        updatePortfolioItemWidth();
    }


    // ===================================================
    // SERVICES TABS
    // ===================================================
    const tabItems = document.querySelectorAll('.tab-item');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabItems.forEach(function (tab) {
        tab.addEventListener('click', function () {
            const targetId = this.getAttribute('data-tab');

            // Remove active from all
            tabItems.forEach(function (t) { t.classList.remove('active'); });
            tabPanels.forEach(function (p) { p.classList.remove('active'); });

            // Add active to clicked
            this.classList.add('active');
            const target = document.getElementById(targetId);
            if (target) target.classList.add('active');
        });
    });


    // ===================================================
    // SEARCH OVERLAY
    // ===================================================
    const searchBtn = document.querySelector('.nav-search');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');

    if (searchBtn && searchOverlay) {
        searchBtn.addEventListener('click', function () {
            searchOverlay.classList.add('open');
            const input = searchOverlay.querySelector('.search-input');
            if (input) setTimeout(function () { input.focus(); }, 100);
        });

        if (searchClose) {
            searchClose.addEventListener('click', function () {
                searchOverlay.classList.remove('open');
            });
        }

        searchOverlay.addEventListener('click', function (e) {
            if (e.target === searchOverlay) {
                searchOverlay.classList.remove('open');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                searchOverlay.classList.remove('open');
            }
        });
    }


    // ===================================================
    // SCROLL REVEAL ANIMATIONS
    // ===================================================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll(
            '.feature-card, .portfolio-item, .tab-item, .footer-col, .client-logo'
        );

        // Add initial hidden state
        revealElements.forEach(function (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry, i) {
                if (entry.isIntersecting) {
                    const delay = (Array.from(entry.target.parentElement.children).indexOf(entry.target)) * 120;
                    setTimeout(function () {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(function (el) {
            observer.observe(el);
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollReveal);
    } else {
        initScrollReveal();
    }


    // ===================================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ===================================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 76; // navbar height
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

})();
