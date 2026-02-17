// ============================================
// services.js - InterConnectPro Services Page
// Complete JavaScript for Services Page Functionality
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // THEME TOGGLE FUNCTIONALITY
    // ============================================
    
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    // Theme toggle event listener
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add animation effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });

    // ============================================
    // MOBILE NAVIGATION FUNCTIONALITY
    // ============================================
    
    const hamburger = document.getElementById('premium-hamburger');
    const mobileNav = document.getElementById('premium-mobile-nav');
    const mobileOverlay = document.getElementById('mobile-nav-overlay');
    const mobileCloseBtn = document.getElementById('mobile-close-btn');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // Toggle mobile menu
    function toggleMobileMenu() {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        hamburger.classList.toggle('active');
        mobileNav.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = isExpanded ? 'auto' : 'hidden';
    }
    
    // Event listeners
    hamburger.addEventListener('click', toggleMobileMenu);
    mobileCloseBtn.addEventListener('click', toggleMobileMenu);
    mobileOverlay.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking on links
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                toggleMobileMenu();
            }
        });
    });
    
    // Close mobile menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mobileNav.classList.contains('active')) {
            toggleMobileMenu();
        }
    });

    // ============================================
    // ANIMATE ON SCROLL FUNCTIONALITY
    // ============================================
    
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    // Check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85 &&
            rect.bottom >= 0
        );
    }
    
    // Handle scroll animation
    function handleScrollAnimation() {
        animateElements.forEach(element => {
            if (isInViewport(element) && !element.classList.contains('animated')) {
                element.classList.add('animated');
            }
        });
    }
    
    // Initial check on load
    setTimeout(handleScrollAnimation, 100);
    
    // Throttle scroll events for performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(function() {
                scrollTimeout = null;
                handleScrollAnimation();
            }, 50);
        }
    });

    // ============================================
    // STATISTICS COUNTER ANIMATION
    // ============================================
    
    const statElements = document.querySelectorAll('[data-count]');
    let countersAnimated = false;
    
    // Animate counter
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const frameDuration = 1000 / 60; // 60fps
        const totalFrames = Math.round(duration / frameDuration);
        let frame = 0;
        
        const counter = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            const currentCount = Math.round(target * progress);
            
            element.textContent = currentCount;
            
            if (frame === totalFrames) {
                clearInterval(counter);
                element.textContent = target;
            }
        }, frameDuration);
    }
    
    // Check and animate counters
    function checkCounters() {
        statElements.forEach(element => {
            if (isInViewport(element) && !element.classList.contains('counted')) {
                element.classList.add('counted');
                animateCounter(element);
            }
        });
    }
    
    // Check counters on scroll
    window.addEventListener('scroll', function() {
        if (!countersAnimated) {
            checkCounters();
        }
    });

    // ============================================
    // EVENT FILTERING FUNCTIONALITY
    // ============================================
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const eventCards = document.querySelectorAll('.event-card');
    
    // Filter events based on category
    function filterEvents(category) {
        eventCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
    
    // Event filter button click handler
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter events
            const filter = this.dataset.filter;
            filterEvents(filter);
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // ============================================
    // FAQ ACCORDION FUNCTIONALITY
    // ============================================
    
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    // Toggle FAQ answer
    function toggleFaqAnswer(question) {
        const answer = question.nextElementSibling;
        const icon = question.querySelector('.question-icon');
        
        // Close all other FAQ items
        faqQuestions.forEach(otherQuestion => {
            if (otherQuestion !== question) {
                otherQuestion.classList.remove('active');
                otherQuestion.nextElementSibling.classList.remove('active');
                otherQuestion.querySelector('.question-icon').textContent = '+';
            }
        });
        
        // Toggle current FAQ item
        question.classList.toggle('active');
        answer.classList.toggle('active');
        icon.textContent = question.classList.contains('active') ? '−' : '+';
    }
    
    // FAQ click event listeners
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            toggleFaqAnswer(this);
        });
    });

    // ============================================
    // EVENT REGISTRATION FUNCTIONALITY
    // ============================================
    
    const registerButtons = document.querySelectorAll('.btn-primary.btn-small');
    
    // Handle event registration
    registerButtons.forEach(button => {
        if (button.textContent.includes('Register')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const eventCard = this.closest('.event-card');
                const eventTitle = eventCard.querySelector('.event-title').textContent;
                
                // Show registration modal/confirmation
                showRegistrationModal(eventTitle);
                
                // Button feedback animation
                this.style.transform = 'scale(0.95)';
                this.style.backgroundColor = '#2d0b8a';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                    setTimeout(() => {
                        this.style.backgroundColor = '';
                    }, 200);
                }, 150);
            });
        }
    });
    
    // Show registration modal
    function showRegistrationModal(eventTitle) {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        // Create modal content
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        modalContent.style.cssText = `
            background: var(--bg-primary);
            padding: 2rem;
            border-radius: 1rem;
            max-width: 400px;
            width: 90%;
            text-align: center;
            transform: translateY(20px);
            transition: transform 0.3s ease;
        `;
        
        modalContent.innerHTML = `
            <h3 style="color: var(--text-primary); margin-bottom: 1rem;">🎉 Registration Successful!</h3>
            <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
                You have successfully registered for:<br>
                <strong style="color: var(--primary-color);">${eventTitle}</strong>
            </p>
            <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 1.5rem;">
                A confirmation email has been sent to your registered email address.
            </p>
            <button class="btn btn-primary" id="closeModal" style="width: 100%;">
                Close
            </button>
        `;
        
        modalOverlay.appendChild(modalContent);
        document.body.appendChild(modalOverlay);
        
        // Animate modal in
        setTimeout(() => {
            modalOverlay.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        }, 10);
        
        // Close modal function
        function closeModal() {
            modalOverlay.style.opacity = '0';
            modalContent.style.transform = 'translateY(20px)';
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        }
        
        // Close modal on button click
        modalContent.querySelector('#closeModal').addEventListener('click', closeModal);
        
        // Close modal on overlay click
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
        
        // Close modal on escape key
        document.addEventListener('keydown', function escClose(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escClose);
            }
        });
    }

    // ============================================
    // ADD TO CALENDAR FUNCTIONALITY
    // ============================================
    
    const calendarButtons = document.querySelectorAll('.btn-outline.btn-small');
    
    calendarButtons.forEach(button => {
        if (button.textContent.includes('Add to Calendar')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const eventCard = this.closest('.event-card');
                const eventTitle = eventCard.querySelector('.event-title').textContent;
                const eventDate = eventCard.querySelector('.date-day').textContent;
                const eventMonth = eventCard.querySelector('.date-month').textContent;
                const eventTime = eventCard.querySelector('.detail-item:nth-child(1)').textContent.replace('⏰ ', '');
                
                // Create calendar event data
                const eventData = {
                    title: eventTitle,
                    date: `${eventDate} ${eventMonth}`,
                    time: eventTime
                };
                
                // Show calendar confirmation
                showCalendarConfirmation(eventData);
                
                // Button feedback animation
                this.style.transform = 'scale(0.95)';
                this.style.borderColor = 'var(--primary-color)';
                this.style.color = 'var(--primary-color)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                    setTimeout(() => {
                        this.style.borderColor = '';
                        this.style.color = '';
                    }, 200);
                }, 150);
            });
        }
    });
    
    // Show calendar confirmation
    function showCalendarConfirmation(eventData) {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = 'calendar-toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--card-bg);
            color: var(--text-primary);
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: var(--shadow-lg);
            border-left: 4px solid var(--success-color);
            display: flex;
            align-items: center;
            gap: 0.75rem;
            z-index: 9998;
            transform: translateX(100%);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
        `;
        
        toast.innerHTML = `
            <span style="font-size: 1.25rem;">📅</span>
            <div>
                <p style="margin: 0; font-weight: 500; font-size: 0.875rem;">Added to calendar</p>
                <p style="margin: 0; font-size: 0.75rem; color: var(--text-secondary);">
                    ${eventData.title}
                </p>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        // Animate toast in
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
            toast.style.opacity = '1';
        }, 10);
        
        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            toast.style.opacity = '0';
            setTimeout(() => {
                if (toast.parentNode) {
                    document.body.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    // ============================================
    // SMOOTH SCROLLING FOR ANCHOR LINKS
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's not an anchor link or if it's a different page
            if (href === '#' || href.includes('.html')) return;
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Calculate header height for offset
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                history.pushState(null, null, href);
            }
        });
    });

    // ============================================
    // FORM VALIDATION FOR CONTACT BUTTONS
    // ============================================
    
    const ctaButtons = document.querySelectorAll('.btn-primary.btn-large');
    
    ctaButtons.forEach(button => {
        if (button.textContent.includes('Start Free Trial') || button.textContent.includes('Schedule a Demo')) {
            button.addEventListener('click', function(e) {
                if (this.href.includes('login.html')) {
                    // Track signup attempt
                    console.log('Signup attempt detected');
                    // Add analytics tracking here if needed
                }
            });
        }
    });

    // ============================================
    // PERFORMANCE OPTIMIZATIONS
    // ============================================
    
    // Lazy loading for images
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('src'); // Trigger loading
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        if (!img.src) {
            imageObserver.observe(img);
        }
    });
    
    // Debounce resize events
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // Update any layout-dependent calculations here
        }, 250);
    });

    // ============================================
    // ACCESSIBILITY ENHANCEMENTS
    // ============================================
    
    // Add focus styles for keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Add skip to content link dynamically
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--primary-color);
        color: white;
        padding: 8px;
        z-index: 9999;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content id for skip link
    const mainContent = document.querySelector('main') || document.querySelector('.services-hero');
    if (mainContent) {
        mainContent.id = 'main-content';
    }

    // ============================================
    // ADDITIONAL UI ENHANCEMENTS
    // ============================================
    
    // Add hover effects for cards
    const interactiveCards = document.querySelectorAll('.category-card, .forum-card, .event-card, .pricing-card');
    
    interactiveCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    // Add loading animation for page transitions
    window.addEventListener('beforeunload', function() {
        document.body.style.opacity = '0.7';
        document.body.style.transition = 'opacity 0.2s ease';
    });

    // ============================================
    // ERROR HANDLING AND FALLBACKS
    // ============================================
    
    // Handle missing images
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
            this.alt = 'Image not available';
        });
    });
    
    // Check for JavaScript errors
    window.addEventListener('error', function(e) {
        console.error('JavaScript Error:', e.message, 'at', e.filename, ':', e.lineno);
    });

    // ============================================
    // INITIALIZATION FUNCTION
    // ============================================
    
    function initializePage() {
        console.log('InterConnectPro Services Page Initialized');
        
        // Set current year in footer if needed
        const yearElement = document.querySelector('.copyright');
        if (yearElement) {
            const currentYear = new Date().getFullYear();
            yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
        }
        
        // Add loaded class for CSS transitions
        setTimeout(() => {
            document.body.classList.add('page-loaded');
        }, 100);
    }
    
    // Initialize the page
    initializePage();
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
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

// Throttle function for performance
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

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Check if element is in viewport (enhanced version)
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ============================================
// EXPORT FUNCTIONS IF USING MODULES
// ============================================
// Note: Remove if not using ES6 modules
/*
export {
    debounce,
    throttle,
    formatNumber,
    isElementInViewport
};
*/