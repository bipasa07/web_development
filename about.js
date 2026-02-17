// ============================================
// About.js - About Page JavaScript
// Complete functionality for InterConnectPro About Page
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('InterConnectPro About Page Initializing...');
    
    // Initialize all about page functionality
    initAboutPage();
});

function initAboutPage() {
    console.log('Initializing About Page Components...');
    
    // Initialize core components
    initThemeToggle();
    initPremiumNavbar();
    initCounterAnimations();
    initScrollAnimations();
    initStoryAnimations();
    initMissionVisionAnimations();
    initValuesAnimations();
    initTeamAnimations();
    initImpactAnimations();
    initTimelineAnimations();
    initTeamHoverEffects();
    initValueCardAnimations();
    initParallaxEffects();
    initImageLazyLoading();
    initSmoothScrolling();
    initButtonRippleEffects();
    initPerformanceOptimizations();
    initAccessibilityFeatures();
    initErrorHandling();
    
    // Initialize components that need DOM to be fully ready
    setTimeout(() => {
        setupAboutIntersectionObserver();
        startAboutCounters();
        preloadAboutImages();
        initNavLinkAnimations();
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
        console.log(`About Page Theme changed to: ${newTheme}`);
        
        // Reset transition after animation
        setTimeout(() => {
            document.documentElement.style.transition = '';
        }, 300);
    });
    
    function updateThemeIcon(theme) {
        if (!themeIconSun || !themeIconMoon) return;
        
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
// PREMIUM NAVBAR FUNCTIONALITY
// ============================================

function initPremiumNavbar() {
    console.log('Initializing Premium Navbar for About Page...');
    
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const body = document.body;
    
    if (!header || !hamburger) {
        console.warn('Navbar elements not found');
        return;
    }
    
    // Create backdrop for mobile menu
    const backdrop = document.createElement('div');
    backdrop.className = 'mobile-nav-backdrop';
    document.body.appendChild(backdrop);
    
    // Sticky navbar on scroll
    let lastScrollTop = 0;
    const scrollThreshold = 50;
    
    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove sticky class based on scroll position
        if (scrollTop > scrollThreshold) {
            header.classList.add('sticky-scrolled');
        } else {
            header.classList.remove('sticky-scrolled');
        }
        
        // Hide/show on scroll direction
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down - hide
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up - show
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
        
        // Update active nav link
        updateActiveNavLinks();
    }
    
    // Update active navigation links based on scroll position
    function updateActiveNavLinks() {
        const sections = document.querySelectorAll('section[id]');
        const desktopLinks = document.querySelectorAll('.nav-link');
        const mobileLinks = document.querySelectorAll('.mobile-link');
        
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 100;
        
        // Find current section
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.id;
            }
        });
        
        // Update desktop links
        desktopLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.remove('active');
            
            if (href === `#${currentSectionId}` || 
                (href === 'about.html' && !currentSectionId && window.scrollY < 100)) {
                link.classList.add('active');
            }
        });
        
        // Update mobile links
        mobileLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.remove('active');
            
            if (href === `#${currentSectionId}` || 
                (href === 'about.html' && !currentSectionId)) {
                link.classList.add('active');
            }
        });
    }
    
    // Toggle mobile menu
    function toggleMobileMenu() {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        
        // Toggle hamburger animation
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', !isExpanded);
        
        // Toggle mobile navigation
        mobileNav.classList.toggle('active');
        backdrop.classList.toggle('active');
        
        // Toggle body scroll
        if (!isExpanded) {
            body.style.overflow = 'hidden';
            // Add escape key listener
            document.addEventListener('keydown', handleEscapeKey);
        } else {
            body.style.overflow = '';
            document.removeEventListener('keydown', handleEscapeKey);
        }
        
        // Announce to screen readers
        if (!isExpanded) {
            announceToScreenReader('Navigation menu opened');
        } else {
            announceToScreenReader('Navigation menu closed');
        }
    }
    
    // Close mobile menu
    function closeMobileMenu() {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('active');
        backdrop.classList.remove('active');
        body.style.overflow = '';
        document.removeEventListener('keydown', handleEscapeKey);
        announceToScreenReader('Navigation menu closed');
    }
    
    // Handle escape key
    function handleEscapeKey(e) {
        if (e.key === 'Escape' || e.keyCode === 27) {
            closeMobileMenu();
        }
    }
    
    // Announce to screen readers
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            if (announcement.parentNode) {
                announcement.remove();
            }
        }, 1000);
    }
    
    // Logo hover effect
    function initLogoHover() {
        const logo = document.querySelector('.logo');
        const logoIcon = document.querySelector('.logo-icon');
        
        if (!logo || !logoIcon) return;
        
        logo.addEventListener('mouseenter', () => {
            logoIcon.style.transform = 'scale(1.1) rotate(5deg)';
            logoIcon.style.boxShadow = '0 6px 20px rgba(67, 97, 238, 0.3)';
        });
        
        logo.addEventListener('mouseleave', () => {
            logoIcon.style.transform = '';
            logoIcon.style.boxShadow = '';
        });
        
        // Add click animation
        logo.addEventListener('click', () => {
            logoIcon.style.transform = 'scale(0.95)';
            setTimeout(() => {
                logoIcon.style.transform = '';
            }, 150);
        });
    }
    
    // Handle window resize
    function handleResize() {
        if (window.innerWidth > 768 && mobileNav.classList.contains('active')) {
            closeMobileMenu();
        }
    }
    
    // Event Listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    if (backdrop) {
        backdrop.addEventListener('click', closeMobileMenu);
    }
    
    // Close menu when clicking on links
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                setTimeout(closeMobileMenu, 300);
            }
        });
    });
    
    // Initialize logo hover
    initLogoHover();
    
    // Initial setup
    handleScroll();
    updateActiveNavLinks();
    
    console.log('Premium Navbar initialized successfully');
}

// ============================================
// NAV LINK ANIMATIONS
// ============================================

function initNavLinkAnimations() {
    console.log('Setting up nav link animations...');
    
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        // Add hover effect with underline animation
        link.addEventListener('mouseenter', () => {
            link.style.color = 'var(--primary-color)';
        });
        
        link.addEventListener('mouseleave', () => {
            if (!link.classList.contains('active')) {
                link.style.color = '';
            }
        });
        
        // Add click feedback
        link.addEventListener('click', (e) => {
            // Skip if it's an external link or anchor link
            if (link.getAttribute('href').startsWith('#') || 
                link.getAttribute('href').includes('://')) {
                return;
            }
            
            // Add loading state animation
            const originalText = link.textContent;
            link.textContent = 'Loading...';
            link.style.opacity = '0.7';
            
            setTimeout(() => {
                link.textContent = originalText;
                link.style.opacity = '';
            }, 1000);
        });
    });
}

// ============================================
// COUNTER ANIMATIONS
// ============================================

function initCounterAnimations() {
    console.log('Setting up counter animations...');
    
    const counterElements = document.querySelectorAll(
        '.about-stat-number, .impact-number, .stat-number'
    );
    
    counterElements.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        if (isNaN(target)) return;
        
        // Store original value
        counter.setAttribute('data-target', target);
        counter.textContent = '0';
        counter.style.opacity = '0';
        counter.style.transform = 'translateY(10px)';
    });
}

function startAboutCounters() {
    console.log('Starting about page counter animations...');
    
    const heroCounters = document.querySelectorAll('.about-hero-stats .about-stat-number');
    const impactCounters = document.querySelectorAll('.impact-number');
    
    heroCounters.forEach(counter => {
        animateAboutCounter(counter);
    });
    
    impactCounters.forEach(counter => {
        // These will be animated when they come into view
        counter.style.opacity = '1';
        counter.style.transform = 'translateY(0)';
    });
}

function animateAboutCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    if (isNaN(target)) return;
    
    const duration = 2000;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);
    const easeOutQuart = t => 1 - --t * t * t * t;
    
    let frame = 0;
    
    element.style.opacity = '1';
    element.style.transform = 'translateY(0)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const easing = easeOutQuart(progress);
        const currentCount = Math.round(target * easing);
        
        // Format number with commas
        element.textContent = currentCount.toLocaleString();
        
        // Add subtle scale effect for large numbers
        if (currentCount > 1000 && frame % 10 === 0) {
            element.style.transform = 'scale(1.05)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 50);
        }
        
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

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    console.log('Setting up scroll animations for About page...');
    
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    animatedElements.forEach(el => {
        // Set initial state
        el.style.opacity = '0';
        el.style.willChange = 'opacity, transform';
        
        // Set different initial transforms based on element type
        if (el.classList.contains('about-hero-content') || 
            el.classList.contains('about-story-text') ||
            el.classList.contains('mission-card')) {
            el.style.transform = 'translateX(-30px)';
        } else if (el.classList.contains('about-hero-image') ||
                  el.classList.contains('about-story-image') ||
                  el.classList.contains('vision-card')) {
            el.style.transform = 'translateX(30px)';
        } else if (el.classList.contains('team-card') ||
                  el.classList.contains('value-card') ||
                  el.classList.contains('impact-testimonial')) {
            el.style.transform = 'translateY(40px)';
        } else if (el.classList.contains('section-header')) {
            el.style.transform = 'translateY(30px)';
        } else {
            el.style.transform = 'translateY(30px)';
        }
        
        // Set transition
        el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    });
}

function setupAboutIntersectionObserver() {
    console.log('Setting up Intersection Observer for About page...');
    
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const counterElements = document.querySelectorAll(
        '.about-stat-number[data-target], .impact-number[data-target]'
    );
    
    if (animatedElements.length === 0) return;
    
    // Observer for scroll animations
    const animationObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Calculate staggered delay based on element type and position
                    let delay = '0s';
                    
                    if (entry.target.classList.contains('value-card')) {
                        const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                        delay = `${index * 0.1}s`;
                    } else if (entry.target.classList.contains('team-card')) {
                        const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                        delay = `${index * 0.15}s`;
                    } else if (entry.target.classList.contains('mission-card')) {
                        delay = '0.1s';
                    } else if (entry.target.classList.contains('vision-card')) {
                        delay = '0.2s';
                    } else if (entry.target.classList.contains('impact-testimonial')) {
                        delay = '0.3s';
                    }
                    
                    entry.target.style.transitionDelay = delay;
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translate(0, 0)';
                    
                    // If it's a counter, animate it
                    if (entry.target.classList.contains('impact-number')) {
                        const target = parseInt(entry.target.getAttribute('data-target'));
                        if (target && entry.target.textContent === '0') {
                            animateAboutCounter(entry.target);
                        }
                    }
                    
                    // Remove will-change after animation
                    setTimeout(() => {
                        entry.target.style.willChange = 'auto';
                    }, 800);
                    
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
                    const target = parseInt(counter.getAttribute('data-target'));
                    
                    if (target && counter.textContent === '0') {
                        setTimeout(() => {
                            animateAboutCounter(counter);
                        }, 500);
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

// ============================================
// STORY SECTION ANIMATIONS
// ============================================

function initStoryAnimations() {
    console.log('Setting up story section animations...');
    
    const storyImage = document.querySelector('.about-story-image');
    const storyText = document.querySelector('.about-story-text');
    const highlight = document.querySelector('.about-story-highlight');
    
    // Story image hover effect
    if (storyImage) {
        const storyImg = storyImage.querySelector('.story-img');
        if (storyImg) {
            storyImage.addEventListener('mouseenter', () => {
                storyImg.style.transform = 'scale(1.05)';
                storyImg.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            storyImage.addEventListener('mouseleave', () => {
                storyImg.style.transform = 'scale(1)';
            });
        }
    }
    
    // Story highlight click effect
    if (highlight) {
        highlight.addEventListener('click', () => {
            highlight.style.transform = 'scale(1.02)';
            highlight.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            
            setTimeout(() => {
                highlight.style.transform = 'scale(1)';
                highlight.style.boxShadow = '';
            }, 300);
            
            // Show notification
            showAboutNotification('Our mission statement', 'info');
        });
        
        // Add hover effect
        highlight.addEventListener('mouseenter', () => {
            const icon = highlight.querySelector('.highlight-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        highlight.addEventListener('mouseleave', () => {
            const icon = highlight.querySelector('.highlight-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    }
    
    // Story text reveal on scroll
    if (storyText) {
        const paragraphs = storyText.querySelectorAll('.about-story-paragraph');
        
        paragraphs.forEach((para, index) => {
            para.style.opacity = '0';
            para.style.transform = 'translateY(20px)';
            para.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            para.style.transitionDelay = `${0.2 + (index * 0.2)}s`;
            
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    para.style.opacity = '1';
                    para.style.transform = 'translateY(0)';
                    observer.unobserve(para);
                }
            }, { threshold: 0.5 });
            
            observer.observe(para);
        });
    }
}

// ============================================
// MISSION & VISION ANIMATIONS
// ============================================

function initMissionVisionAnimations() {
    console.log('Setting up mission & vision animations...');
    
    const missionCard = document.querySelector('.mission-card');
    const visionCard = document.querySelector('.vision-card');
    
    // Mission card interactions
    if (missionCard) {
        const missionItems = missionCard.querySelectorAll('.mission-item');
        
        missionCard.addEventListener('mouseenter', () => {
            missionItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 100);
            });
        });
        
        missionCard.addEventListener('mouseleave', () => {
            missionItems.forEach((item) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(-10px)';
            });
        });
        
        // Add click effect
        missionCard.addEventListener('click', () => {
            missionCard.style.transform = 'translateY(-5px) scale(1.02)';
            setTimeout(() => {
                missionCard.style.transform = '';
            }, 300);
            
            showAboutNotification('Our mission is to connect professionals worldwide', 'info');
        });
    }
    
    // Vision card interactions
    if (visionCard) {
        const timelineItems = visionCard.querySelectorAll('.timeline-item');
        
        visionCard.addEventListener('mouseenter', () => {
            timelineItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 100);
            });
        });
        
        visionCard.addEventListener('mouseleave', () => {
            timelineItems.forEach((item) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(10px)';
            });
        });
        
        // Add click effect
        visionCard.addEventListener('click', () => {
            visionCard.style.transform = 'translateY(-5px) scale(1.02)';
            setTimeout(() => {
                visionCard.style.transform = '';
            }, 300);
            
            showAboutNotification('Our vision for the future of professional networking', 'info');
        });
    }
}

// ============================================
// VALUES ANIMATIONS
// ============================================

function initValuesAnimations() {
    console.log('Setting up values animations...');
    
    const valueCards = document.querySelectorAll('.value-card');
    
    valueCards.forEach((card, index) => {
        // Store original background for hover effect
        const originalBg = window.getComputedStyle(card).backgroundColor;
        
        // Add hover effect
        card.addEventListener('mouseenter', () => {
            // Create gradient overlay effect
            card.style.background = `linear-gradient(135deg, ${originalBg}, rgba(67, 97, 238, 0.1))`;
            card.style.transform = 'translateY(-8px) scale(1.02)';
            
            // Animate icon
            const icon = card.querySelector('.value-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
                icon.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.background = originalBg;
            card.style.transform = 'translateY(0) scale(1)';
            
            // Reset icon
            const icon = card.querySelector('.value-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
        
        // Add staggered entrance delay
        card.style.transitionDelay = `${index * 0.1}s`;
    });
}

// ============================================
// TEAM ANIMATIONS
// ============================================

function initTeamAnimations() {
    console.log('Setting up team animations...');
    
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        // Add click handler for mobile
        card.addEventListener('click', function(e) {
            // Don't trigger on social icon clicks
            if (e.target.closest('.social-icon')) return;
            
            if (window.innerWidth <= 768) {
                this.classList.toggle('expanded');
                
                const memberBio = this.querySelector('.member-bio');
                if (memberBio) {
                    if (this.classList.contains('expanded')) {
                        memberBio.style.maxHeight = memberBio.scrollHeight + 'px';
                        memberBio.style.opacity = '1';
                        memberBio.style.marginTop = 'var(--space-md)';
                    } else {
                        memberBio.style.maxHeight = '0';
                        memberBio.style.opacity = '0';
                        memberBio.style.marginTop = '0';
                    }
                }
            }
        });
        
        // Add hover effect for desktop
        card.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) {
                const memberBio = this.querySelector('.member-bio');
                if (memberBio) {
                    memberBio.style.opacity = '1';
                    memberBio.style.transform = 'translateY(0)';
                }
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) {
                const memberBio = this.querySelector('.member-bio');
                if (memberBio && !this.classList.contains('expanded')) {
                    memberBio.style.opacity = '0';
                    memberBio.style.transform = 'translateY(10px)';
                }
            }
        });
    });
}

// ============================================
// IMPACT SECTION ANIMATIONS
// ============================================

function initImpactAnimations() {
    console.log('Setting up impact section animations...');
    
    const impactTestimonial = document.querySelector('.impact-testimonial');
    
    if (impactTestimonial) {
        // Add typing effect to testimonial
        const testimonialText = impactTestimonial.querySelector('.testimonial-text');
        if (testimonialText) {
            const originalText = testimonialText.textContent;
            testimonialText.textContent = '';
            testimonialText.style.opacity = '0';
            
            // Start typing when element comes into view
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    setTimeout(() => {
                        typeWriterEffect(testimonialText, originalText);
                    }, 500);
                    observer.unobserve(impactTestimonial);
                }
            }, { threshold: 0.5 });
            
            observer.observe(impactTestimonial);
        }
        
        // Add hover effect to impact stats
        const impactStats = document.querySelectorAll('.impact-stat');
        impactStats.forEach(stat => {
            stat.addEventListener('mouseenter', () => {
                const number = stat.querySelector('.impact-number');
                if (number && number.classList.contains('counter-complete')) {
                    number.style.transform = 'scale(1.1)';
                    number.style.color = 'var(--accent-color)';
                }
            });
            
            stat.addEventListener('mouseleave', () => {
                const number = stat.querySelector('.impact-number');
                if (number) {
                    number.style.transform = 'scale(1)';
                    number.style.color = '';
                }
            });
        });
    }
}

function typeWriterEffect(element, text) {
    element.style.opacity = '1';
    let charIndex = 0;
    const typingSpeed = 30; // ms per character
    
    function typeWriter() {
        if (charIndex < text.length) {
            element.textContent += text.charAt(charIndex);
            charIndex++;
            
            // Add cursor effect
            if (charIndex < text.length) {
                element.style.borderRight = '2px solid var(--primary-color)';
            } else {
                element.style.borderRight = 'none';
            }
            
            setTimeout(typeWriter, typingSpeed);
        }
    }
    
    typeWriter();
}

// ============================================
// TIMELINE ANIMATIONS
// ============================================

function initTimelineAnimations() {
    console.log('Setting up timeline animations...');
    
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        // Set initial state
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.4s ease';
        item.style.transitionDelay = `${0.2 + (index * 0.1)}s`;
        
        // Add hover effects
        item.addEventListener('mouseenter', () => {
            const year = item.querySelector('.timeline-year');
            const goal = item.querySelector('.timeline-goal');
            
            if (year) {
                year.style.transform = 'scale(1.2)';
                year.style.color = 'var(--accent-color)';
            }
            
            if (goal) {
                goal.style.transform = 'translateX(10px)';
                goal.style.color = 'var(--text-primary)';
            }
            
            item.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
        
        item.addEventListener('mouseleave', () => {
            const year = item.querySelector('.timeline-year');
            const goal = item.querySelector('.timeline-goal');
            
            if (year) {
                year.style.transform = 'scale(1)';
                year.style.color = '';
            }
            
            if (goal) {
                goal.style.transform = 'translateX(0)';
                goal.style.color = '';
            }
            
            item.style.boxShadow = '';
        });
        
        // Add click to mark as completed (demo feature)
        item.addEventListener('click', () => {
            const currentYear = new Date().getFullYear();
            const itemYear = parseInt(item.querySelector('.timeline-year').textContent);
            
            if (itemYear <= currentYear) {
                item.classList.add('completed');
                item.style.borderLeftColor = 'var(--success-color)';
                
                const checkmark = document.createElement('span');
                checkmark.className = 'timeline-checkmark';
                checkmark.textContent = '✓';
                checkmark.style.cssText = `
                    position: absolute;
                    right: 10px;
                    color: var(--success-color);
                    font-weight: bold;
                    font-size: 1.2rem;
                `;
                
                if (!item.querySelector('.timeline-checkmark')) {
                    item.appendChild(checkmark);
                }
                
                // Show notification
                showAboutNotification(`Goal for ${itemYear} marked as completed!`, 'success');
            } else {
                showAboutNotification(`Goal for ${itemYear} is scheduled for the future`, 'info');
            }
        });
    });
    
    // Animate timeline items when they come into view
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
}

// ============================================
// TEAM HOVER EFFECTS
// ============================================

function initTeamHoverEffects() {
    console.log('Setting up team hover effects...');
    
    const teamImages = document.querySelectorAll('.team-member-image');
    
    teamImages.forEach(image => {
        const img = image.querySelector('img');
        if (!img) return;
        
        // Store original transform
        const originalTransform = img.style.transform || 'scale(1)';
        
        image.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.08)';
            
            // Animate social icons
            const socialIcons = image.querySelectorAll('.social-icon');
            socialIcons.forEach((icon, index) => {
                icon.style.opacity = '1';
                icon.style.transform = 'translateY(0)';
                icon.style.transitionDelay = `${index * 0.1}s`;
            });
        });
        
        image.addEventListener('mouseleave', () => {
            img.style.transform = originalTransform;
            
            // Reset social icons
            const socialIcons = image.querySelectorAll('.social-icon');
            socialIcons.forEach(icon => {
                if (window.innerWidth > 768) {
                    icon.style.opacity = '0';
                    icon.style.transform = 'translateY(10px)';
                }
            });
        });
        
        // Add click handler for social icons
        const socialIcons = image.querySelectorAll('.social-icon');
        socialIcons.forEach(icon => {
            icon.addEventListener('click', (e) => {
                e.stopPropagation();
                
                // Get platform from aria-label
                const platform = icon.getAttribute('aria-label') || 'social media';
                
                // Animate click
                icon.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    icon.style.transform = 'scale(1)';
                }, 200);
                
                // Show notification (simulating link)
                showAboutNotification(`Opening ${platform} profile...`, 'info');
                
                // Prevent default for demo
                e.preventDefault();
            });
        });
    });
}

// ============================================
// VALUE CARD SPECIFIC ANIMATIONS
// ============================================

function initValueCardAnimations() {
    console.log('Setting up value card specific animations...');
    
    const valueCards = document.querySelectorAll('.value-card');
    
    valueCards.forEach((card, index) => {
        // Add ripple effect on click
        card.addEventListener('click', function(e) {
            // Don't create ripple if we're on mobile and click is on a link
            if (window.innerWidth <= 768 && e.target.tagName === 'A') return;
            
            // Create ripple element
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(67, 97, 238, 0.2);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
                z-index: 1;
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
            
            // Add ripple to card
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                if (ripple.parentNode === this) {
                    this.removeChild(ripple);
                }
            }, 600);
            
            // Show value description
            const valueTitle = this.querySelector('.value-title')?.textContent || 'Value';
            console.log(`Value clicked: ${valueTitle}`);
            
            // Show notification
            showAboutNotification(`Exploring: ${valueTitle}`, 'info');
        });
    });
}

// ============================================
// PARALLAX EFFECTS
// ============================================

function initParallaxEffects() {
    console.log('Setting up parallax effects...');
    
    const heroSections = document.querySelectorAll('.about-hero, .global-impact');
    
    heroSections.forEach(section => {
        const gradient = section.querySelector('.about-hero-gradient, .impact-gradient');
        if (!gradient) return;
        
        // Parallax effect on scroll
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            // Only apply parallax when section is in view
            if (scrolled > sectionTop - window.innerHeight && 
                scrolled < sectionTop + sectionHeight) {
                const rate = (scrolled - sectionTop) * -0.5;
                gradient.style.transform = `translateY(${rate}px)`;
            }
        });
    });
    
    // Subtle parallax for team images
    const teamImages = document.querySelectorAll('.team-member-image img');
    teamImages.forEach(img => {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const elementOffset = img.getBoundingClientRect().top + scrolled;
            const distance = scrolled - elementOffset + window.innerHeight;
            
            if (distance > 0 && distance < window.innerHeight * 2) {
                const rate = distance * 0.05;
                img.style.transform = `scale(1.05) translateY(${rate}px)`;
            }
        });
    });
}

// ============================================
// IMAGE LAZY LOADING
// ============================================

function initImageLazyLoading() {
    console.log('Setting up lazy loading for about page...');
    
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

function preloadAboutImages() {
    console.log('Preloading critical images for about page...');
    
    const criticalImages = [
        document.querySelector('.about-hero-img'),
        document.querySelector('.story-img'),
        ...document.querySelectorAll('.team-member-image img')
    ].filter(img => img && img.src);
    
    criticalImages.forEach(img => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = img.src;
        document.head.appendChild(link);
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================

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
            
            // Close mobile menu if open
            const mobileNav = document.querySelector('.mobile-nav');
            if (mobileNav && mobileNav.classList.contains('active')) {
                document.querySelector('.hamburger')?.click();
            }
        });
    });
}

// ============================================
// BUTTON RIPPLE EFFECTS
// ============================================

function initButtonRippleEffects() {
    console.log('Setting up button ripple effects...');
    
    const buttons = document.querySelectorAll('.btn, .value-card, .team-card, .mission-card, .vision-card');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Don't create ripple if button is disabled
            if (this.disabled || this.classList.contains('disabled')) return;
            
            // Skip if it's a link that should navigate
            if (this.tagName === 'A' && this.getAttribute('href') && 
                !this.getAttribute('href').startsWith('#')) {
                return;
            }
            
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
                z-index: 1;
            `;
            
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

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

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
                    el.style.willChange = 'auto';
                }, 1000);
            }
        });
    }
    
    function recalculateLayout() {
        // Recalculate anything that depends on viewport size
        const cards = document.querySelectorAll('.value-card, .team-card, .mission-card, .vision-card');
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
        text-decoration: none;
        border-radius: 0 0 4px 0;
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
            const label = icon.textContent + ' icon';
            icon.setAttribute('aria-label', label);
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
// ERROR HANDLING
// ============================================

function initErrorHandling() {
    console.log('Setting up error handling...');
    
    // Global error handler
    window.addEventListener('error', (e) => {
        console.error('About page error caught:', e.error);
        showAboutNotification('An error occurred. Please refresh the page.', 'error');
    });
    
    // Handle image loading errors
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            console.warn('Image failed to load:', this.src);
            this.style.opacity = '0.5';
            
            // Create placeholder
            const placeholder = document.createElement('div');
            placeholder.className = 'image-placeholder';
            placeholder.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--bg-secondary);
                display: flex;
                align-items: center;
                justify-content: center;
                color: var(--text-secondary);
                font-size: 0.875rem;
                border-radius: inherit;
            `;
            placeholder.textContent = 'Image not available';
            
            this.parentNode.style.position = 'relative';
            this.parentNode.insertBefore(placeholder, this.nextSibling);
        });
    });
    
    // Handle network status
    window.addEventListener('offline', () => {
        showAboutNotification('You are offline. Some features may not work.', 'warning');
    });
    
    window.addEventListener('online', () => {
        showAboutNotification('You are back online.', 'success');
    });
}

// ============================================
// ABOUT PAGE NOTIFICATION SYSTEM
// ============================================

function showAboutNotification(message, type = 'info') {
    console.log(`About Notification: ${message} (${type})`);
    
    // Remove existing notification
    const existingNotification = document.querySelector('.about-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `about-notification notification-${type}`;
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
        top: 100px;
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
    
    // Add notification content styles
    const contentStyle = document.createElement('style');
    contentStyle.textContent = `
        .about-notification .notification-content {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .about-notification .notification-icon {
            font-size: 1.25rem;
            font-weight: bold;
            flex-shrink: 0;
        }
        
        .about-notification .notification-text {
            font-size: 0.875rem;
            flex: 1;
            line-height: 1.4;
        }
        
        .about-notification .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0.7;
            transition: opacity 0.3s ease;
            flex-shrink: 0;
        }
        
        .about-notification .notification-close:hover {
            opacity: 1;
        }
    `;
    
    // Only add style once
    if (!document.querySelector('#about-notification-styles')) {
        contentStyle.id = 'about-notification-styles';
        document.head.appendChild(contentStyle);
    }
    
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
// PAGE VISIBILITY HANDLING
// ============================================

function initPageVisibilityHandler() {
    console.log('Setting up page visibility handler...');
    
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            // Page is visible again, reinitialize animations
            console.log('About page is now visible');
            setTimeout(() => {
                setupAboutIntersectionObserver();
                startAboutCounters();
            }, 100);
        }
    });
}

// ============================================
// EXPORT FUNCTIONS FOR EXTERNAL USE
// ============================================

// Initialize page visibility handler
initPageVisibilityHandler();

// Export functions for debugging and external use
window.AboutPage = {
    init: initAboutPage,
    showNotification: showAboutNotification,
    animateCounters: startAboutCounters,
    setupObserver: setupAboutIntersectionObserver,
    version: '1.0.0'
};

// Add page load performance marker
if ('performance' in window) {
    window.performance.mark('about_page_js_loaded');
}

console.log('About Page JavaScript loaded successfully!');