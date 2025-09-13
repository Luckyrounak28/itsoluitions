// Advanced JavaScript for Futuristic Website

document.addEventListener('DOMContentLoaded', function() {
    initializeAdvancedFeatures();
});

function initializeAdvancedFeatures() {
    // Initialize all components
    initMobileMenu();
    initScrollAnimations();
    initParticleBackground();
    initNavbarEffects();
    initSmoothScrolling();
    initTypingEffect();
    initCounterAnimations();
    initLazyLoading();
    initTooltips();
    initServiceAnimations();
    initThemeToggle();
    initAdvancedSearch();
}

// Mobile Menu with Advanced Animation
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerMenu = mobileMenuBtn?.querySelector('.hamburger-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            const isOpen = mobileMenu.classList.contains('show');
            
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
                closeMobileMenu();
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('show')) {
                closeMobileMenu();
            }
        });
    }

    function openMobileMenu() {
        mobileMenu.classList.add('show');
        mobileMenu.style.transform = 'translateY(0)';
        mobileMenu.style.opacity = '1';
        hamburgerMenu?.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('show');
        mobileMenu.style.transform = 'translateY(-100%)';
        mobileMenu.style.opacity = '0';
        hamburgerMenu?.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Mobile Services Toggle
    window.toggleMobileServices = function() {
        const servicesMenu = document.getElementById('mobile-services-menu');
        const servicesIcon = document.getElementById('mobile-services-icon');
        
        if (servicesMenu && servicesIcon) {
            const isHidden = servicesMenu.classList.contains('hidden');
            
            if (isHidden) {
                servicesMenu.classList.remove('hidden');
                servicesIcon.style.transform = 'rotate(180deg)';
            } else {
                servicesMenu.classList.add('hidden');
                servicesIcon.style.transform = 'rotate(0deg)';
            }
        }
    };
}

// Advanced Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Add staggered animation for child elements
                const children = entry.target.querySelectorAll('.stagger-child');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('revealed');
                    }, index * 100);
                });

                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add reveal animation to elements
    document.querySelectorAll('.service-card, .testimonial-card, .tech-stack-item').forEach(el => {
        el.classList.add('scroll-reveal');
        revealObserver.observe(el);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', throttle(function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    }, 16));
}

// Dynamic Particle Background
function initParticleBackground() {
    const particlesContainer = document.querySelector('.particles-container');
    if (!particlesContainer) return;

    // Create floating particles
    for (let i = 0; i < 15; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 4 + 2;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 20 + 20;
        const delay = Math.random() * 20;

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(139, 92, 246, 0.8), transparent);
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            animation: float ${duration}s infinite ease-in-out ${delay}s;
            pointer-events: none;
        `;

        particlesContainer.appendChild(particle);
    }
}

// Advanced Navbar Effects
function initNavbarEffects() {
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', throttle(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (scrollTop / scrollHeight) * 100;

        // Add/remove scrolled class
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop;

        // Update scroll progress indicator
        updateScrollProgress(scrollProgress);
    }, 16));
}

function updateScrollProgress(progress) {
    let progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(to right, #8B5CF6, #06B6D4, #10B981);
            z-index: 9999;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(progressBar);
    }
    progressBar.style.width = `${progress}%`;
}

// Smooth Scrolling Enhancement
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 100;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Typing Effect for Hero Text
function initTypingEffect() {
    const typingElements = document.querySelectorAll('.typing-effect');
    
    typingElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid #8B5CF6';
        
        let i = 0;
        const typeTimer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeTimer);
                // Remove cursor after typing is complete
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 500);
            }
        }, 100);
    });
}

// Animated Counters
function initCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.textContent);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '') + 
                                 (element.textContent.includes('%') ? '%' : '');
            clearInterval(timer);
        } else {
            const suffix = element.textContent.includes('+') ? '+' : 
                          element.textContent.includes('%') ? '%' : '';
            element.textContent = Math.floor(current) + suffix;
        }
    }, 16);
}

// Advanced Lazy Loading
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const lazyVideos = document.querySelectorAll('video[data-src]');

    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                if (element.tagName === 'IMG') {
                    loadImage(element);
                } else if (element.tagName === 'VIDEO') {
                    loadVideo(element);
                }
                
                lazyObserver.unobserve(element);
            }
        });
    }, { threshold: 0.1 });

    [...lazyImages, ...lazyVideos].forEach(element => {
        lazyObserver.observe(element);
    });
}

function loadImage(img) {
    img.src = img.dataset.src;
    img.classList.add('loaded');
    img.addEventListener('load', () => {
        img.classList.add('fade-in');
    });
}

function loadVideo(video) {
    video.src = video.dataset.src;
    video.load();
    video.classList.add('loaded');
}

// Advanced Tooltips
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        let tooltip;
        
        element.addEventListener('mouseenter', function() {
            tooltip = createTooltip(this.getAttribute('data-tooltip'));
            document.body.appendChild(tooltip);
            positionTooltip(tooltip, this);
        });
        
        element.addEventListener('mouseleave', function() {
            if (tooltip) {
                tooltip.remove();
            }
        });
        
        element.addEventListener('mousemove', function(e) {
            if (tooltip) {
                positionTooltip(tooltip, this, e);
            }
        });
    });
}

function createTooltip(text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(26, 26, 46, 0.9);
        color: white;
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 10000;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(139, 92, 246, 0.3);
        opacity: 0;
        transform: translateY(10px);
        transition: all 0.3s ease;
        pointer-events: none;
    `;
    
    setTimeout(() => {
        tooltip.style.opacity = '1';
        tooltip.style.transform = 'translateY(0)';
    }, 10);
    
    return tooltip;
}

function positionTooltip(tooltip, element, mouseEvent = null) {
    const rect = element.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    
    if (mouseEvent) {
        tooltip.style.left = `${mouseEvent.clientX - tooltipRect.width / 2}px`;
        tooltip.style.top = `${mouseEvent.clientY - tooltipRect.height - 10}px`;
    } else {
        tooltip.style.left = `${rect.left + rect.width / 2 - tooltipRect.width / 2}px`;
        tooltip.style.top = `${rect.top - tooltipRect.height - 10}px`;
    }
}

// Service Cards Animation
function initServiceAnimations() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.03)';
            this.style.boxShadow = '0 25px 50px rgba(139, 92, 246, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Theme Toggle (if needed)
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('light-theme');
            
            const icon = this.querySelector('svg');
            if (document.body.classList.contains('light-theme')) {
                // Switch to moon icon for dark mode toggle
                this.setAttribute('data-tooltip', 'Switch to dark mode');
            } else {
                // Switch to sun icon for light mode toggle
                this.setAttribute('data-tooltip', 'Switch to light mode');
            }
        });
    }
}

// Advanced Search Functionality
function initAdvancedSearch() {
    const searchInput = document.getElementById('advanced-search');
    
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            
            searchTimeout = setTimeout(() => {
                performAdvancedSearch(this.value.trim());
            }, 300);
        });
    }
}

function performAdvancedSearch(query) {
    if (!query) return;
    
    const searchableElements = document.querySelectorAll('[data-searchable]');
    const results = [];
    
    searchableElements.forEach(element => {
        const content = element.textContent.toLowerCase();
        if (content.includes(query.toLowerCase())) {
            results.push({
                element: element,
                score: calculateRelevanceScore(content, query.toLowerCase())
            });
        }
    });
    
    displaySearchResults(results.sort((a, b) => b.score - a.score));
}

function calculateRelevanceScore(content, query) {
    const occurrences = (content.match(new RegExp(query, 'g')) || []).length;
    const position = content.indexOf(query);
    const lengthRatio = query.length / content.length;
    
    return occurrences * 10 + (position === 0 ? 20 : 0) + lengthRatio * 5;
}

function displaySearchResults(results) {
    // Implementation for displaying search results
    console.log('Search results:', results);
}

// Utility Functions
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

function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

// Advanced Analytics (if needed)
function trackUserInteraction(action, element, data = {}) {
    // Integration with analytics services
    console.log('User interaction:', { action, element: element.tagName, data });
    
    // Example: Send to Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: 'User Interaction',
            event_label: element.textContent || element.className,
            ...data
        });
    }
}

// Performance Monitoring
function initPerformanceMonitoring() {
    // Monitor page load performance
    window.addEventListener('load', function() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log('Page load time:', loadTime + 'ms');
        
        // Track Core Web Vitals
        if ('web-vital' in window) {
            // Implementation for Core Web Vitals tracking
        }
    });
    
    // Monitor memory usage (if available)
    if ('memory' in performance) {
        setInterval(() => {
            const memoryUsage = performance.memory;
            if (memoryUsage.usedJSHeapSize > 50000000) { // 50MB
                console.warn('High memory usage detected:', memoryUsage);
            }
        }, 30000);
    }
}

// Error Handling and Reporting
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    
    // Report to error tracking service
    if (typeof Sentry !== 'undefined') {
        Sentry.captureException(e.error);
    }
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    
    // Report to error tracking service
    if (typeof Sentry !== 'undefined') {
        Sentry.captureException(e.reason);
    }
});

// Accessibility Enhancements
function initAccessibilityEnhancements() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-to-content';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Keyboard navigation for cards and interactive elements
    document.querySelectorAll('.service-card, .testimonial-card').forEach(card => {
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Announce dynamic content changes to screen readers
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);
    
    window.announceToScreenReader = function(message) {
        liveRegion.textContent = message;
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    };
}

// Initialize all advanced features
document.addEventListener('DOMContentLoaded', function() {
    initPerformanceMonitoring();
    initAccessibilityEnhancements();
    
    // Add loading complete class
    document.body.classList.add('loaded');
});

// Export functions for external use
window.AdvancedWebsite = {
    throttle,
    debounce,
    trackUserInteraction,
    announceToScreenReader
};