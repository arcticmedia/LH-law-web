// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Main initialization function
function initializeWebsite() {
    initializeMobileMenu();
    initializeMegaMenus();
    initializeRecognitionsSlider();
    initializeLanguageToggle();
    initializeAccessibility();
    initializeAnimations();
}

// Mobile Menu Functionality
function initializeMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const accordionToggles = document.querySelectorAll('.accordion-toggle');

    // Toggle mobile menu
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        mobileMenuClose.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close menu when clicking outside
        mobileMenu.addEventListener('click', function(e) {
            if (e.target === mobileMenu) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Accordion functionality for mobile menu
    accordionToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const content = this.nextElementSibling;
            
            // Close other accordions
            accordionToggles.forEach(otherToggle => {
                if (otherToggle !== toggle) {
                    otherToggle.setAttribute('aria-expanded', 'false');
                    otherToggle.nextElementSibling.classList.remove('active');
                }
            });

            // Toggle current accordion
            this.setAttribute('aria-expanded', !isExpanded);
            content.classList.toggle('active');
        });
    });
}

// Mega Menu Functionality
function initializeMegaMenus() {
    const megaMenuItems = document.querySelectorAll('.has-mega-menu');
    
    megaMenuItems.forEach(item => {
        const button = item.querySelector('.nav-link');
        const megaMenu = item.querySelector('.mega-menu');
        
        // Keyboard navigation
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMegaMenu(item);
            }
        });

        // Focus management
        megaMenu.addEventListener('focusin', function() {
            item.classList.add('mega-menu-open');
        });

        megaMenu.addEventListener('focusout', function(e) {
            // Check if focus is moving outside the mega menu
            if (!megaMenu.contains(e.relatedTarget) && !item.contains(e.relatedTarget)) {
                item.classList.remove('mega-menu-open');
            }
        });
    });
}

function toggleMegaMenu(item) {
    const isOpen = item.classList.contains('mega-menu-open');
    
    // Close all other mega menus
    document.querySelectorAll('.has-mega-menu').forEach(otherItem => {
        if (otherItem !== item) {
            otherItem.classList.remove('mega-menu-open');
        }
    });
    
    // Toggle current mega menu
    item.classList.toggle('mega-menu-open');
}

// Recognitions Slider
function initializeRecognitionsSlider() {
    const slides = document.querySelectorAll('.recognition-slide');
    let currentSlide = 0;
    let interval;

    if (slides.length === 0) return;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function startAutoSlide() {
        interval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function stopAutoSlide() {
        if (interval) {
            clearInterval(interval);
        }
    }

    // Pause on hover
    const slider = document.querySelector('.recognitions-slider');
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);
    }

    // Start auto-slide
    startAutoSlide();

    // Manual navigation (optional)
    slides.forEach((slide, index) => {
        slide.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            stopAutoSlide();
            startAutoSlide(); // Restart timer
        });
    });
}

// Language Toggle Functionality
function initializeLanguageToggle() {
    const languageToggles = document.querySelectorAll('.language-toggle, .language-toggle-mobile');
    let currentLanguage = 'is'; // Default to Icelandic

    languageToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            currentLanguage = currentLanguage === 'is' ? 'en' : 'is';
            updateLanguage(currentLanguage);
        });
    });
}

function updateLanguage(language) {
    const languageElements = document.querySelectorAll('.current-lang');
    
    languageElements.forEach(element => {
        element.textContent = language.toUpperCase();
    });

    // Update page content based on language
    if (language === 'en') {
        translateToEnglish();
    } else {
        translateToIcelandic();
    }
}

function translateToEnglish() {
    // Update main content
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const sectionTitles = document.querySelectorAll('.section-title');
    
    if (heroTitle) heroTitle.textContent = 'Lawyers';
    if (heroSubtitle) heroSubtitle.textContent = 'Law firm specializing in finance, energy and business';
    
    // Update section titles
    const titleMap = {
        'Atvinnuvegir': 'Industries',
        'Starfssvið': 'Practice Areas',
        'Starfsfólk': 'People',
        'Viðurkenningar': 'Recognitions',
        'Fréttir': 'News'
    };
    
    sectionTitles.forEach(title => {
        if (titleMap[title.textContent]) {
            title.textContent = titleMap[title.textContent];
        }
    });

    // Update navigation
    updateNavigationText('en');
}

function translateToIcelandic() {
    // Update main content
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const sectionTitles = document.querySelectorAll('.section-title');
    
    if (heroTitle) heroTitle.textContent = 'Lögmenn';
    if (heroSubtitle) heroSubtitle.textContent = 'Lögfræðistofa með sérþekkingu á fjármálum, orku og atvinnulífinu';
    
    // Update section titles
    const titleMap = {
        'Industries': 'Atvinnuvegir',
        'Practice Areas': 'Starfssvið',
        'People': 'Starfsfólk',
        'Recognitions': 'Viðurkenningar',
        'News': 'Fréttir'
    };
    
    sectionTitles.forEach(title => {
        if (titleMap[title.textContent]) {
            title.textContent = titleMap[title.textContent];
        }
    });

    // Update navigation
    updateNavigationText('is');
}

function updateNavigationText(language) {
    const navTexts = {
        'is': {
            'Atvinnuvegir': 'Atvinnuvegir',
            'Starfssvið': 'Starfssvið',
            'Starfsfólk': 'Starfsfólk',
            'Um okkur': 'Um okkur',
            'Hafa samband': 'Hafa samband'
        },
        'en': {
            'Atvinnuvegir': 'Industries',
            'Starfssvið': 'Practice Areas',
            'Starfsfólk': 'People',
            'Um okkur': 'About',
            'Hafa samband': 'Contact'
        }
    };

    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach(link => {
        const text = link.textContent.trim();
        if (navTexts[language][text]) {
            link.textContent = navTexts[language][text];
        }
    });
}

// Accessibility Features
function initializeAccessibility() {
    // Skip link functionality
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.focus();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Focus management for mobile menu
    const mobileMenu = document.querySelector('.mobile-menu');
    if (mobileMenu) {
        const focusableElements = mobileMenu.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        // Trap focus in mobile menu when open
        document.addEventListener('keydown', function(e) {
            if (mobileMenu.classList.contains('active') && e.key === 'Tab') {
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];

                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        });
    }

    // ARIA live regions for dynamic content
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.style.position = 'absolute';
    liveRegion.style.left = '-10000px';
    liveRegion.style.width = '1px';
    liveRegion.style.height = '1px';
    liveRegion.style.overflow = 'hidden';
    document.body.appendChild(liveRegion);

    // Announce language changes
    window.announceToScreenReader = function(message) {
        liveRegion.textContent = message;
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    };
}

// Animation and Intersection Observer
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.industry-card, .person-card, .news-card, .practice-category'
    );
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Handle window resize
window.addEventListener('resize', debounce(function() {
    // Close mobile menu on resize if screen becomes large
    const mobileMenu = document.querySelector('.mobile-menu');
    if (window.innerWidth > 1024 && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}, 250));

// Handle escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// Performance optimization: Lazy load images
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize lazy loading
initializeLazyLoading();

// Export functions for potential external use
window.LawFirmWebsite = {
    initializeWebsite,
    updateLanguage,
    toggleMegaMenu
};
