// ============================================
// index.js - Home Page JavaScript
// Complete functionality for InterConnectPro Home Page
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('InterConnect Home Page Initializing...');
    
    // Initialize all homepage functionality
    initHomePage();
});

function initHomePage() {
    console.log('Initializing Home Page Components...');
    
    // Initialize core components
    initThemeToggle();
    initMobileNavigation();
    initStickyNavbar();
    initCounterAnimations();
    initTestimonialSlider();
    initScrollAnimations();
    initSmoothScrolling();
    initButtonRippleEffects();
    initEventRegistration();
    initFormValidation();
    initImageLazyLoading();
    initHeroAnimations();
    initSectionRevealAnimations();
    initPerformanceOptimizations();
    initAccessibilityFeatures();
    
    // Initialize components that need DOM to be fully ready
    setTimeout(() => {
        initIntersectionObserver();
        startHeroCounters();
        preloadCriticalImages();
    }, 300);
}

// ============================================
// THEME MANAGEMENT
// ============================================

function initThemeToggle() {
    console.log('Setting up theme toggle...');
    
    const themeToggle = document.getElementById('themeToggle');
    const themeIconSun = document.querySelector('.sun-icon');
    const themeIconMoon = document.querySelector('.moon-icon');
    
    if (!themeToggle) return;
    
    // Get saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        // Update theme with transition
        document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        document.documentElement.setAttribute('data-theme', newTheme);
        
        // Update icon with animation
        updateThemeIcon(newTheme);
        
        // Save preference
        localStorage.setItem('theme', newTheme);
        
        // Log theme change
        console.log(`Theme changed to: ${newTheme}`);
        
        // Reset transition after animation
        setTimeout(() => {
            document.documentElement.style.transition = '';
        }, 300);
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIconSun.style.opacity = '0';
            themeIconSun.style.transform = 'translateX(20px)';
            themeIconMoon.style.opacity = '1';
            themeIconMoon.style.transform = 'translateX(0)';
            themeToggle.setAttribute('aria-label', 'Switch to light mode');
        } else {
            themeIconSun.style.opacity = '1';
            themeIconSun.style.transform = 'translateX(0)';
            themeIconMoon.style.opacity = '0';
            themeIconMoon.style.transform = 'translateX(-20px)';
            themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        }
    }
}

// ============================================
// NAVIGATION & MENU
// ============================================

function initMobileNavigation() {
    console.log('Setting up mobile navigation...');
    
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const body = document.body;
    
    if (!hamburger || !mobileNav) return;
    
    // Toggle menu function
    function toggleMenu() {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        
        // Update hamburger state
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', !isExpanded);
        
        // Toggle mobile nav
        mobileNav.classList.toggle('active');
        body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        
        // Add/remove backdrop
        if (mobileNav.classList.contains('active')) {
            createBackdrop();
        } else {
            removeBackdrop();
        }
    }
    
    // Create backdrop for mobile menu
    function createBackdrop() {
        const backdrop = document.createElement('div');
        backdrop.className = 'mobile-backdrop';
        backdrop.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(2px);
            z-index: 1010;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        backdrop.addEventListener('click', closeMenu);
        document.body.appendChild(backdrop);
        
        // Animate backdrop in
        requestAnimationFrame(() => {
            backdrop.style.opacity = '1';
        });
    }
    
    function removeBackdrop() {
        const backdrop = document.querySelector('.mobile-backdrop');
        if (backdrop) {
            backdrop.style.opacity = '0';
            setTimeout(() => {
                if (backdrop.parentNode) {
                    backdrop.remove();
                }
            }, 300);
        }
    }
    
    function closeMenu() {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('active');
        body.style.overflow = '';
        removeBackdrop();
    }
    
    // Event Listeners
    hamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMenu();
    });
    
    // Close menu when clicking on links
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (mobileNav.classList.contains('active') && 
            !mobileNav.contains(e.target) && 
            !hamburger.contains(e.target)) {
            closeMenu();
        }
    });
    
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 768 && mobileNav.classList.contains('active')) {
                closeMenu();
            }
        }, 250);
    });
}

function initStickyNavbar() {
    console.log('Setting up sticky navbar...');
    
    const header = document.querySelector('.header');
    const navbar = document.querySelector('.navbar');
    
    if (!header) return;
    
    let lastScrollTop = 0;
    const scrollThreshold = 100;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add shadow when scrolled
        if (scrollTop > 10) {
            header.style.boxShadow = 'var(--shadow-md)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.boxShadow = 'var(--shadow-sm)';
            header.style.backdropFilter = 'none';
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > scrollThreshold) {
            if (scrollTop > lastScrollTop) {
                // Scrolling down
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                header.style.transform = 'translateY(0)';
            }
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        // Add active class to current section in nav
        updateActiveNavLink();
        
        lastScrollTop = scrollTop;
    });
    
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentSectionId = section.id;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}` || 
                (link.getAttribute('href') === 'index.html' && !currentSectionId)) {
                link.classList.add('active');
            }
        });
    }
}

// ============================================
// ANIMATIONS & TRANSITIONS
// ============================================

function initHeroAnimations() {
    console.log('Initializing hero animations...');
    
    const heroTitleLines = document.querySelectorAll('.title-line');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroActions = document.querySelector('.hero-actions');
    const heroStats = document.querySelector('.hero-stats');
    const heroImage = document.querySelector('.hero-image');
    const floatingCards = document.querySelectorAll('.floating-card');
    
    // Animate title lines with staggered delay
    heroTitleLines.forEach((line, index) => {
        line.style.opacity = '0';
        line.style.transform = 'translateY(30px)';
        line.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            line.style.opacity = '1';
            line.style.transform = 'translateY(0)';
        }, 300 + (index * 200));
    });
    
    // Animate subtitle
    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(20px)';
        heroSubtitle.style.transition = 'opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s';
        
        setTimeout(() => {
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 800);
    }
    
    // Animate actions
    if (heroActions) {
        heroActions.style.opacity = '0';
        heroActions.style.transform = 'translateY(20px)';
        heroActions.style.transition = 'opacity 0.8s ease 0.9s, transform 0.8s ease 0.9s';
        
        setTimeout(() => {
            heroActions.style.opacity = '1';
            heroActions.style.transform = 'translateY(0)';
        }, 1100);
    }
    
    // Animate stats
    if (heroStats) {
        heroStats.style.opacity = '0';
        heroStats.style.transform = 'translateY(20px)';
        heroStats.style.transition = 'opacity 0.8s ease 1.2s, transform 0.8s ease 1.2s';
        
        setTimeout(() => {
            heroStats.style.opacity = '1';
            heroStats.style.transform = 'translateY(0)';
        }, 1400);
    }
    
    // Animate hero image
    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'translateX(30px) rotateY(10deg)';
        heroImage.style.transition = 'opacity 1s ease 0.5s, transform 1s ease 0.5s';
        
        setTimeout(() => {
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateX(0) rotateY(-10deg)';
        }, 800);
    }
    
    // Animate floating cards with staggered delays
    floatingCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease ${1.5 + (index * 0.2)}s, transform 0.6s ease ${1.5 + (index * 0.2)}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 1500 + (index * 200));
    });
    
    // Add continuous floating animation
    floatingCards.forEach((card, index) => {
        card.style.animation = `float 3s ease-in-out ${index * 0.5}s infinite`;
    });
}

function initCounterAnimations() {
    console.log('Setting up counter animations...');
    
    const counterElements = document.querySelectorAll('.stat-number[data-count]');
    
    counterElements.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        if (isNaN(target)) return;
        
        counter.setAttribute('data-target', target);
        counter.textContent = '0';
    });
}

function startHeroCounters() {
    console.log('Starting hero counter animations...');
    
    const heroCounters = document.querySelectorAll('.hero-stats .stat-number');
    
    heroCounters.forEach(counter => {
        animateCounter(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    if (isNaN(target)) return;
    
    const duration = 2000;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);
    const easeOutQuart = t => 1 - --t * t * t * t;
    
    let frame = 0;
    
    const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const easing = easeOutQuart(progress);
        const currentCount = Math.round(target * easing);
        
        // Format number with commas
        element.textContent = currentCount.toLocaleString();
        
        // Add subtle scale effect
        if (frame % 5 === 0) {
            element.style.transform = 'scale(1.05)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 50);
        }
        
        if (frame === totalFrames) {
            clearInterval(counter);
            element.textContent = target.toLocaleString();
            element.classList.add('counter-complete');
        }
    }, frameDuration);
}

function initScrollAnimations() {
    console.log('Setting up scroll animations...');
    
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        
        // Set different initial transforms based on element type
        if (el.classList.contains('highlight-card') ||
            el.classList.contains('network-card') ||
            el.classList.contains('event-card') ||
            el.classList.contains('stat-card')) {
            el.style.transform = 'translateY(40px) scale(0.95)';
        } else if (el.classList.contains('testimonial-card')) {
            el.style.transform = 'translateX(100px)';
        } else if (el.classList.contains('section-header')) {
            el.style.transform = 'translateY(30px)';
        } else {
            el.style.transform = 'translateY(30px)';
        }
        
        el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    });
}

function initIntersectionObserver() {
    console.log('Setting up Intersection Observer...');
    
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const counterElements = document.querySelectorAll('.stat-counter[data-count]');
    
    if (animatedElements.length === 0) return;
    
    // Observer for scroll animations
    const animationObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Calculate staggered delay based on element type and position
                    let delay = '0s';
                    
                    if (entry.target.classList.contains('highlight-card')) {
                        const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                        delay = `${index * 0.1}s`;
                    } else if (entry.target.classList.contains('network-card')) {
                        const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                        delay = `${index * 0.15}s`;
                    } else if (entry.target.classList.contains('event-card')) {
                        const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                        delay = `${index * 0.1}s`;
                    } else if (entry.target.classList.contains('stat-card')) {
                        const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                        delay = `${index * 0.1}s`;
                    }
                    
                    entry.target.style.transitionDelay = delay;
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translate(0, 0) scale(1)';
                    
                    // Unobserve after animation
                    animationObserver.unobserve(entry.target);
                }
            });
        },
        {
            root: null,
            rootMargin: '50px',
            threshold: 0.1
        }
    );
    
    // Observer for counter animations
    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-count'));
                    
                    if (target && counter.textContent === '0') {
                        animateCommunityCounter(counter);
                    }
                    
                    counterObserver.unobserve(counter);
                }
            });
        },
        {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        }
    );
    
    // Observe all elements
    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });
    
    counterElements.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCommunityCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    if (isNaN(target)) return;
    
    const duration = 2500;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);
    const easeOutExpo = t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    
    let frame = 0;
    const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const easing = easeOutExpo(progress);
        const currentCount = Math.round(target * easing);
        
        element.textContent = currentCount.toLocaleString();
        
        if (frame === totalFrames) {
            clearInterval(counter);
            element.textContent = target.toLocaleString();
            element.classList.add('counter-complete');
            
            // Add completion animation
            element.style.color = 'var(--accent-color)';
            setTimeout(() => {
                element.style.color = '';
            }, 300);
        }
    }, frameDuration);
}

function initSectionRevealAnimations() {
    console.log('Setting up section reveal animations...');
    
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        
                        // Add special effects based on section
                        if (entry.target.classList.contains('community-stats')) {
                            addStatsSparkleEffect();
                        }
                        
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.2
            }
        );
        
        observer.observe(section);
    });
}

function addStatsSparkleEffect() {
    const statsCards = document.querySelectorAll('.stat-card');
    
    statsCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.boxShadow = '0 0 20px rgba(67, 97, 238, 0.3)';
            setTimeout(() => {
                card.style.boxShadow = '';
            }, 600);
        }, index * 200);
    });
}

// ============================================
// TESTIMONIAL SLIDER
// ============================================

function initTestimonialSlider() {
    console.log('Initializing testimonial slider...');
    
    const track = document.querySelector('.testimonial-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (!track || cards.length === 0) return;
    
    let currentIndex = 0;
    let isAnimating = false;
    const cardWidth = cards[0].offsetWidth;
    const totalCards = cards.length;
    
    // Set initial position
    track.style.transform = `translateX(0)`;
    
    function updateSlider(index) {
        if (isAnimating) return;
        
        isAnimating = true;
        currentIndex = index;
        
        // Calculate position
        const position = -currentIndex * 100;
        
        // Animate track
        track.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        track.style.transform = `translateX(${position}%)`;
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
        
        // Update card animations
        cards.forEach((card, i) => {
            if (i === currentIndex) {
                card.style.opacity = '1';
                card.style.transform = 'translateX(0)';
            } else {
                card.style.opacity = '0.5';
                card.style.transform = i < currentIndex ? 'translateX(-20px)' : 'translateX(20px)';
            }
        });
        
        // Reset animation flag
        setTimeout(() => {
            isAnimating = false;
        }, 600);
    }
    
    // Event Listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const newIndex = currentIndex > 0 ? currentIndex - 1 : totalCards - 1;
            updateSlider(newIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
            updateSlider(newIndex);
        });
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateSlider(index);
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            const newIndex = currentIndex > 0 ? currentIndex - 1 : totalCards - 1;
            updateSlider(newIndex);
        } else if (e.key === 'ArrowRight') {
            const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
            updateSlider(newIndex);
        }
    });
    
    // Auto-advance (optional)
    let autoSlideInterval;
    
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
            updateSlider(newIndex);
        }, 5000);
    }
    
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    
    // Start auto-slide
    startAutoSlide();
    
    // Pause on hover
    track.addEventListener('mouseenter', stopAutoSlide);
    track.addEventListener('mouseleave', startAutoSlide);
    
    // Pause on focus
    track.addEventListener('focusin', stopAutoSlide);
    track.addEventListener('focusout', startAutoSlide);
    
    // Handle window resize
    window.addEventListener('resize', () => {
        // Update transform based on new card width
        track.style.transition = 'none';
        track.style.transform = `translateX(${-currentIndex * 100}%)`;
        
        // Force reflow
        track.offsetHeight;
        
        // Restore transition
        track.style.transition = '';
    });
}

// ============================================
// INTERACTIVE COMPONENTS
// ============================================

function initButtonRippleEffects() {
    console.log('Setting up button ripple effects...');
    
    const buttons = document.querySelectorAll('.btn, .card, .highlight-card, .network-card');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Don't create ripple if button is disabled
            if (this.disabled || this.classList.contains('disabled')) return;
            
            // Create ripple element
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            // Style ripple
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            // Add ripple animation if not exists
            if (!document.querySelector('#ripple-animation')) {
                const style = document.createElement('style');
                style.id = 'ripple-animation';
                style.textContent = `
                    @keyframes ripple {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
            
            // Add ripple to button
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                if (ripple.parentNode === this) {
                    this.removeChild(ripple);
                }
            }, 600);
        });
    });
}

function initEventRegistration() {
    console.log('Setting up event registration...');
    
    const registerButtons = document.querySelectorAll('.event-card .btn-outline');
    
    registerButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const eventCard = this.closest('.event-card');
            const eventTitle = eventCard.querySelector('.event-title').textContent;
            
            // Show loading state
            const originalText = this.textContent;
            this.textContent = 'Registering...';
            this.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Show success state
                this.textContent = 'Registered ✓';
                this.classList.remove('btn-outline');
                this.classList.add('btn-primary');
                this.disabled = false;
                
                // Show notification
                showNotification(`Successfully registered for "${eventTitle}"`, 'success');
                
                // Revert after 3 seconds
                setTimeout(() => {
                    this.textContent = originalText;
                    this.classList.remove('btn-primary');
                    this.classList.add('btn-outline');
                }, 3000);
            }, 1500);
        });
    });
}

function initSmoothScrolling() {
    console.log('Setting up smooth scrolling...');
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            // Calculate offset for sticky header
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight - 20;
            
            // Smooth scroll
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update URL without page reload
            history.pushState(null, null, targetId);
        });
    });
}

// ============================================
// FORM HANDLING & VALIDATION
// ============================================

function initFormValidation() {
    console.log('Setting up form validation...');
    
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const errors = [];
        
        // Validate fields
        if (!formData.get('name')?.trim()) {
            errors.push('Name is required');
            highlightError(this.elements.name);
        }
        
        if (!formData.get('email')?.trim()) {
            errors.push('Email is required');
            highlightError(this.elements.email);
        } else if (!isValidEmail(formData.get('email'))) {
            errors.push('Please enter a valid email');
            highlightError(this.elements.email);
        }
        
        if (!formData.get('message')?.trim()) {
            errors.push('Message is required');
            highlightError(this.elements.message);
        }
        
        if (errors.length > 0) {
            showNotification(errors.join(', '), 'error');
            return;
        }
        
        // Show loading state
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            // Reset form
            this.reset();
            
            // Show success state
            submitButton.textContent = 'Message Sent ✓';
            submitButton.style.background = 'var(--success-color)';
            
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            
            // Revert button after 3 seconds
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.style.background = '';
                submitButton.disabled = false;
            }, 3000);
        }, 2000);
    });
    
    function highlightError(element) {
        element.style.borderColor = 'var(--danger-color)';
        element.style.boxShadow = '0 0 0 2px rgba(239, 71, 111, 0.2)';
        
        setTimeout(() => {
            element.style.borderColor = '';
            element.style.boxShadow = '';
        }, 3000);
    }
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

function initImageLazyLoading() {
    console.log('Setting up lazy loading...');
    
    // Use native lazy loading if available
    const images = document.querySelectorAll('img:not([loading])');
    images.forEach(img => {
        img.loading = 'lazy';
    });
    
    // Intersection Observer for custom lazy loading
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                    
                    // Add fade-in effect
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.5s ease';
                    setTimeout(() => {
                        img.style.opacity = '1';
                    }, 10);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

function preloadCriticalImages() {
    console.log('Preloading critical images...');
    
    const criticalImages = [
        document.querySelector('.hero-img'),
        ...document.querySelectorAll('.network-image img'),
        ...document.querySelectorAll('.author-avatar img')
    ].filter(img => img && img.src);
    
    criticalImages.forEach(img => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = img.src;
        document.head.appendChild(link);
    });
}

function initPerformanceOptimizations() {
    console.log('Setting up performance optimizations...');
    
    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Performance cleanup
            cleanupUnusedAnimations();
        }, 100);
    });
    
    // Throttle resize events
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            recalculateLayout();
        }, 250);
    });
    
    // Clean up unused animations
    function cleanupUnusedAnimations() {
        // Remove completed animation styles
        const animatedElements = document.querySelectorAll('.animate-on-scroll[style]');
        animatedElements.forEach(el => {
            if (el.style.opacity === '1' && !el.classList.contains('keep-animation')) {
                setTimeout(() => {
                    el.style.transition = '';
                    el.style.transform = '';
                }, 1000);
            }
        });
    }
    
    function recalculateLayout() {
        // Recalculate anything that depends on viewport size
        const cards = document.querySelectorAll('.highlight-card, .network-card, .event-card');
        cards.forEach(card => {
            card.style.willChange = 'transform';
        });
        
        // Force layout recalculation
        requestAnimationFrame(() => {
            cards.forEach(card => {
                card.style.willChange = 'auto';
            });
        });
    }
}

// ============================================
// ACCESSIBILITY FEATURES
// ============================================

function initAccessibilityFeatures() {
    console.log('Setting up accessibility features...');
    
    // Add keyboard navigation for all interactive elements
    document.addEventListener('keydown', (e) => {
        // Trap focus in mobile menu when open
        const mobileNav = document.querySelector('.mobile-nav');
        if (mobileNav && mobileNav.classList.contains('active')) {
            trapFocus(mobileNav, e);
        }
        
        // Handle Enter key on buttons
        if (e.key === 'Enter' && e.target.classList.contains('btn')) {
            e.target.click();
        }
    });
    
    // Add focus styles for all interactive elements
    const focusableElements = document.querySelectorAll(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach(el => {
        el.addEventListener('focus', () => {
            el.style.outline = '2px solid var(--primary-color)';
            el.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', () => {
            el.style.outline = '';
            el.style.outlineOffset = '';
        });
    });
    
    // Add skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-to-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--primary-color);
        color: white;
        padding: 8px;
        z-index: 9999;
        transition: top 0.3s ease;
    `;
    
    document.body.prepend(skipLink);
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    // Add ARIA labels to icons
    const icons = document.querySelectorAll('[class*="icon"]:not([aria-label])');
    icons.forEach(icon => {
        if (!icon.getAttribute('aria-label') && icon.textContent) {
            icon.setAttribute('aria-label', icon.textContent + ' icon');
        }
    });
    
    // Initialize focus trap for modals
    function trapFocus(element, event) {
        const focusableElements = element.querySelectorAll(
            'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length === 0) return;
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (event.key === 'Tab') {
            if (event.shiftKey) {
                // Shift + Tab
                if (document.activeElement === firstElement) {
                    event.preventDefault();
                    lastElement.focus();
                }
            } else {
                // Tab
                if (document.activeElement === lastElement) {
                    event.preventDefault();
                    firstElement.focus();
                }
            }
        }
    }
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'info') {
    console.log(`Notification: ${message} (${type})`);
    
    // Remove existing notification
    const existingNotification = document.querySelector('.global-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `global-notification notification-${type}`;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-text">${message}</span>
            <button class="notification-close" aria-label="Close notification">×</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        transform: translateX(400px);
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 400px;
        font-family: var(--font-primary);
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    });
    
    // Add close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto-remove after 5 seconds
    const autoRemoveTimeout = setTimeout(() => {
        closeNotification(notification);
    }, 5000);
    
    // Keep notification on hover
    notification.addEventListener('mouseenter', () => {
        clearTimeout(autoRemoveTimeout);
    });
    
    notification.addEventListener('mouseleave', () => {
        setTimeout(() => {
            closeNotification(notification);
        }, 2000);
    });
    
    // Close notification function
    function closeNotification(notificationElement) {
        notificationElement.style.transform = 'translateX(400px)';
        notificationElement.style.opacity = '0';
        
        setTimeout(() => {
            if (notificationElement.parentNode) {
                notificationElement.remove();
            }
        }, 300);
    }
}

function getNotificationIcon(type) {
    const icons = {
        'success': '✓',
        'error': '⚠',
        'warning': '⚠',
        'info': 'ℹ'
    };
    return icons[type] || 'ℹ';
}

function getNotificationColor(type) {
    const colors = {
        'success': '#10b981',
        'error': '#ef4444',
        'warning': '#f59e0b',
        'info': '#3b82f6'
    };
    return colors[type] || '#3b82f6';
}

// ============================================
// ERROR HANDLING & FALLBACKS
// ============================================

function initErrorHandling() {
    console.log('Setting up error handling...');
    
    // Global error handler
    window.addEventListener('error', (e) => {
        console.error('Global error caught:', e.error);
        showNotification('An error occurred. Please refresh the page.', 'error');
    });
    
    // Handle image loading errors
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            console.warn('Image failed to load:', this.src);
            this.style.display = 'none';
            
            // Create placeholder
            const placeholder = document.createElement('div');
            placeholder.className = 'image-placeholder';
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                background: var(--bg-secondary);
                display: flex;
                align-items: center;
                justify-content: center;
                color: var(--text-secondary);
                font-size: 0.875rem;
            `;
            placeholder.textContent = 'Image not available';
            
            this.parentNode.insertBefore(placeholder, this);
        });
    });
    
    // Handle network status
    window.addEventListener('offline', () => {
        showNotification('You are offline. Some features may not work.', 'warning');
    });
    
    window.addEventListener('online', () => {
        showNotification('You are back online.', 'success');
    });
}

// ============================================
// ANALYTICS & PERFORMANCE MONITORING
// ============================================

function initAnalytics() {
    console.log('Initializing analytics...');
    
    // Track page views
    trackPageView();
    
    // Track user interactions
    document.addEventListener('click', (e) => {
        const target = e.target;
        
        // Track button clicks
        if (target.classList.contains('btn')) {
            trackEvent('button_click', {
                button_text: target.textContent.trim(),
                button_type: Array.from(target.classList).find(c => c.startsWith('btn-')) || 'unknown'
            });
        }
        
        // Track link clicks
        if (target.tagName === 'A') {
            trackEvent('link_click', {
                link_text: target.textContent.trim(),
                link_href: target.getAttribute('href')
            });
        }
        
        // Track card clicks
        if (target.closest('.card')) {
            const card = target.closest('.card');
            trackEvent('card_click', {
                card_type: card.className,
                card_title: card.querySelector('h1, h2, h3, h4')?.textContent || 'unknown'
            });
        }
    });
    
    // Track form submissions
    document.addEventListener('submit', (e) => {
        if (e.target.tagName === 'FORM') {
            trackEvent('form_submit', {
                form_id: e.target.id || 'unknown',
                form_action: e.target.action || 'unknown'
            });
        }
    });
    
    // Track scroll depth
    let scrollDepthTracked = [25, 50, 75, 100];
    window.addEventListener('scroll', () => {
        const scrollPercentage = Math.round(
            (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        );
        
        scrollDepthTracked.forEach(depth => {
            if (scrollPercentage >= depth) {
                trackEvent('scroll_depth', { depth: `${depth}%` });
                scrollDepthTracked = scrollDepthTracked.filter(d => d !== depth);
            }
        });
    });
    
    // Track time on page
    let pageStartTime = Date.now();
    window.addEventListener('beforeunload', () => {
        const timeSpent = Math.round((Date.now() - pageStartTime) / 1000);
        trackEvent('page_exit', { time_spent_seconds: timeSpent });
    });
    
    function trackPageView() {
        console.log('Page view tracked:', {
            url: window.location.href,
            referrer: document.referrer || 'direct',
            timestamp: new Date().toISOString()
        });
    }
    
    function trackEvent(eventName, properties = {}) {
        console.log('Event tracked:', {
            event: eventName,
            properties: properties,
            timestamp: new Date().toISOString()
        });
        
        // In a real implementation, you would send this to your analytics service
        // Example: fetch('/api/analytics', { method: 'POST', body: JSON.stringify(data) })
    }
}

// ============================================
// INITIALIZATION & EXPORTS
// ============================================

// Initialize error handling
initErrorHandling();

// Initialize analytics (optional - can be disabled)
// initAnalytics();

// Export functions for debugging and external use
window.InterConnect = {
    init: initHomePage,
    showNotification: showNotification,
    trackEvent: (window.InterConnect || {}).trackEvent || function(event, data) {
        console.log('Event tracked:', event, data);
    },
    version: '1.0.0'
};

// Add page load performance marker
if ('performance' in window) {
    window.performance.mark('page_js_loaded');
}

console.log('Home Page JavaScript loaded successfully!');