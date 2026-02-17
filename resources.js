// ============================================
// resources.js - InterConnectPro Resources Page
// Complete JavaScript for Resources Page Functionality
// Following the same structure as services.js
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
    // MATERIAL FILTERING FUNCTIONALITY
    // ============================================
    
    const materialFilterButtons = document.querySelectorAll('.materials-filter .filter-btn');
    const materialCards = document.querySelectorAll('.material-card');
    
    // Filter materials based on category
    function filterMaterials(category) {
        materialCards.forEach(card => {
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
    
    // Material filter button click handler
    materialFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            materialFilterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter materials
            const filter = this.dataset.filter;
            filterMaterials(filter);
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // ============================================
    // DOWNLOAD FUNCTIONALITY
    // ============================================
    
    const downloadButtons = document.querySelectorAll('.download-btn');
    
    // Handle download button clicks
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            let resourceName = '';
            
            // Find the resource name based on the button location
            if (this.closest('.material-card')) {
                resourceName = this.closest('.material-card').querySelector('.material-title').textContent;
            } else if (this.closest('.download-card')) {
                resourceName = this.closest('.download-card').querySelector('.download-title').textContent;
            }
            
            // Show download confirmation
            showDownloadConfirmation(resourceName);
            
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
    });
    
    // Show download confirmation
    function showDownloadConfirmation(resourceName) {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = 'download-toast';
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
            max-width: 350px;
        `;
        
        toast.innerHTML = `
            <span style="font-size: 1.25rem;">📥</span>
            <div>
                <p style="margin: 0; font-weight: 500; font-size: 0.875rem;">Download Started</p>
                <p style="margin: 0; font-size: 0.75rem; color: var(--text-secondary);">
                    "${resourceName}" is downloading...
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
    // PREVIEW FUNCTIONALITY
    // ============================================
    
    const previewButtons = document.querySelectorAll('.preview-btn');
    
    // Handle preview button clicks
    previewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const materialCard = this.closest('.material-card');
            const materialTitle = materialCard.querySelector('.material-title').textContent;
            const materialDescription = materialCard.querySelector('.material-description').textContent;
            
            // Show preview modal
            showPreviewModal(materialTitle, materialDescription);
            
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
    });
    
    // Show preview modal
    function showPreviewModal(title, description) {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'preview-modal-overlay';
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
        modalContent.className = 'preview-modal-content';
        modalContent.style.cssText = `
            background: var(--bg-primary);
            padding: 2rem;
            border-radius: 1rem;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: translateY(20px);
            transition: transform 0.3s ease;
        `;
        
        modalContent.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="color: var(--text-primary); margin: 0;">Preview: ${title}</h3>
                <button class="close-preview-btn" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-secondary);">×</button>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--text-primary); margin-bottom: 0.5rem;">Description</h4>
                <p style="color: var(--text-secondary); line-height: 1.6;">${description}</p>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--text-primary); margin-bottom: 0.5rem;">Preview Content</h4>
                <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: 0.5rem; border: 1px solid var(--border-color);">
                    <p style="color: var(--text-secondary); font-style: italic; margin: 0;">
                        This is a preview of the content. To access the full material, please download the complete document.
                        Premium members get unlimited access to all study materials and resources.
                    </p>
                </div>
            </div>
            
            <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                <button class="btn btn-outline" id="previewClose">Close Preview</button>
                <button class="btn btn-primary" id="previewDownload">Download Full Version</button>
            </div>
        `;
        
        modalOverlay.appendChild(modalContent);
        document.body.appendChild(modalOverlay);
        
        // Animate modal in
        setTimeout(() => {
            modalOverlay.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        }, 10);
        
        // Close modal function
        function closePreviewModal() {
            modalOverlay.style.opacity = '0';
            modalContent.style.transform = 'translateY(20px)';
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        }
        
        // Close modal events
        modalContent.querySelector('.close-preview-btn').addEventListener('click', closePreviewModal);
        modalContent.querySelector('#previewClose').addEventListener('click', closePreviewModal);
        
        // Download from preview
        modalContent.querySelector('#previewDownload').addEventListener('click', function() {
            showDownloadConfirmation(title);
            closePreviewModal();
        });
        
        // Close modal on overlay click
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closePreviewModal();
            }
        });
        
        // Close modal on escape key
        document.addEventListener('keydown', function escClose(e) {
            if (e.key === 'Escape') {
                closePreviewModal();
                document.removeEventListener('keydown', escClose);
            }
        });
    }

    // ============================================
    // VIDEO PLAY FUNCTIONALITY
    // ============================================
    
    const videoPlayButtons = document.querySelectorAll('.video-play-btn');
    const videoLinks = document.querySelectorAll('.video-link');
    
    // Handle video play button clicks
    videoPlayButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const videoCard = this.closest('.video-card');
            const videoTitle = videoCard.querySelector('.video-title').textContent;
            
            // Show video player modal
            showVideoPlayer(videoTitle);
            
            // Button feedback animation
            this.style.transform = 'scale(1.2)';
            this.style.backgroundColor = 'white';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                setTimeout(() => {
                    this.style.backgroundColor = '';
                }, 200);
            }, 150);
        });
    });
    
    // Handle video link clicks
    videoLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const videoCard = this.closest('.video-card');
            const videoTitle = videoCard.querySelector('.video-title').textContent;
            
            // Show video player modal
            showVideoPlayer(videoTitle);
            
            // Link feedback animation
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
    });
    
    // Show video player modal
    function showVideoPlayer(videoTitle) {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'video-modal-overlay';
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        // Create video player
        const videoPlayer = document.createElement('div');
        videoPlayer.className = 'video-player';
        videoPlayer.style.cssText = `
            position: relative;
            width: 90%;
            max-width: 800px;
            background: #000;
            border-radius: 0.5rem;
            overflow: hidden;
            transform: scale(0.9);
            transition: transform 0.3s ease;
        `;
        
        videoPlayer.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: #111; border-bottom: 1px solid #333;">
                <h4 style="color: white; margin: 0; font-size: 1.125rem;">${videoTitle}</h4>
                <button class="close-video-btn" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; padding: 0.25rem 0.5rem;">×</button>
            </div>
            
            <div style="position: relative; padding-bottom: 56.25%; height: 0;">
                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #000;">
                    <div style="text-align: center;">
                        <div style="font-size: 4rem; color: white; margin-bottom: 1rem;">▶</div>
                        <p style="color: #aaa; font-size: 0.875rem;">Video player simulation - In production, this would load the actual video content</p>
                    </div>
                </div>
            </div>
            
            <div style="padding: 1rem; background: #111; border-top: 1px solid #333;">
                <p style="color: #aaa; font-size: 0.875rem; margin: 0;">
                    Premium members get access to the full video library. 
                    <a href="login.html?action=signup" style="color: var(--primary-color); text-decoration: none;">Sign up for free</a> to watch this video.
                </p>
            </div>
        `;
        
        modalOverlay.appendChild(videoPlayer);
        document.body.appendChild(modalOverlay);
        
        // Animate modal in
        setTimeout(() => {
            modalOverlay.style.opacity = '1';
            videoPlayer.style.transform = 'scale(1)';
        }, 10);
        
        // Close modal function
        function closeVideoModal() {
            modalOverlay.style.opacity = '0';
            videoPlayer.style.transform = 'scale(0.9)';
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        }
        
        // Close modal events
        videoPlayer.querySelector('.close-video-btn').addEventListener('click', closeVideoModal);
        
        // Close modal on overlay click
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeVideoModal();
            }
        });
        
        // Close modal on escape key
        document.addEventListener('keydown', function escClose(e) {
            if (e.key === 'Escape') {
                closeVideoModal();
                document.removeEventListener('keydown', escClose);
            }
        });
    }

    // ============================================
    // ARTICLE LINK FUNCTIONALITY
    // ============================================
    
    const articleLinks = document.querySelectorAll('.article-link');
    
    // Handle article link clicks
    articleLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const articleCard = this.closest('.article-card');
            const articleTitle = articleCard.querySelector('.article-title').textContent;
            
            // Show article modal
            showArticleModal(articleTitle);
            
            // Link feedback animation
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
    });
    
    // Show article modal
    function showArticleModal(articleTitle) {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'article-modal-overlay';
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
        
        // Create article content
        const articleContent = document.createElement('div');
        articleContent.className = 'article-modal-content';
        articleContent.style.cssText = `
            background: var(--bg-primary);
            padding: 2rem;
            border-radius: 1rem;
            max-width: 800px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: translateY(20px);
            transition: transform 0.3s ease;
        `;
        
        articleContent.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="color: var(--text-primary); margin: 0;">${articleTitle}</h3>
                <button class="close-article-btn" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-secondary);">×</button>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <div style="display: flex; gap: 1rem; margin-bottom: 1rem; font-size: 0.875rem; color: var(--text-secondary);">
                    <span>📅 November 15, 2024</span>
                    <span>👁️ 2.5K Views</span>
                    <span>⏱️ 5 min read</span>
                </div>
                
                <div style="color: var(--text-secondary); line-height: 1.8;">
                    <p>This is a preview of the article content. In the full version, you would see the complete article text here.</p>
                    
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    
                    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    
                    <p>Premium members get unlimited access to all articles and resources. <a href="login.html?action=signup" style="color: var(--primary-color);">Sign up for free</a> to read the full article.</p>
                </div>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1.5rem; border-top: 1px solid var(--border-color);">
                <button class="btn btn-outline" id="articleClose">Close</button>
                <a href="login.html?action=signup" class="btn btn-primary">Read Full Article</a>
            </div>
        `;
        
        modalOverlay.appendChild(articleContent);
        document.body.appendChild(modalOverlay);
        
        // Animate modal in
        setTimeout(() => {
            modalOverlay.style.opacity = '1';
            articleContent.style.transform = 'translateY(0)';
        }, 10);
        
        // Close modal function
        function closeArticleModal() {
            modalOverlay.style.opacity = '0';
            articleContent.style.transform = 'translateY(20px)';
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        }
        
        // Close modal events
        articleContent.querySelector('.close-article-btn').addEventListener('click', closeArticleModal);
        articleContent.querySelector('#articleClose').addEventListener('click', closeArticleModal);
        
        // Close modal on overlay click
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeArticleModal();
            }
        });
        
        // Close modal on escape key
        document.addEventListener('keydown', function escClose(e) {
            if (e.key === 'Escape') {
                closeArticleModal();
                document.removeEventListener('keydown', escClose);
            }
        });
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
    const mainContent = document.querySelector('main') || document.querySelector('.resources-hero');
    if (mainContent) {
        mainContent.id = 'main-content';
    }

    // ============================================
    // ADDITIONAL UI ENHANCEMENTS
    // ============================================
    
    // Add hover effects for cards
    const interactiveCards = document.querySelectorAll('.resource-category-card, .material-card, .article-card, .video-card, .download-card');
    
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
            this.src = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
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
        console.log('InterConnectPro Resources Page Initialized');
        
        // Set current year in footer
        const yearElement = document.querySelector('.copyright');
        if (yearElement) {
            const currentYear = new Date().getFullYear();
            yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
        }
        
        // Add loaded class for CSS transitions
        setTimeout(() => {
            document.body.classList.add('page-loaded');
        }, 100);
        
        // Initialize counters check
        checkCounters();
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

// Simulate file download
function simulateDownload(filename) {
    console.log(`Downloading: ${filename}`);
    // In a real application, this would trigger an actual file download
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ success: true, filename });
        }, 1000);
    });
}

// Show loading state
function showLoading(element) {
    const originalText = element.textContent;
    element.textContent = 'Loading...';
    element.disabled = true;
    
    return {
        restore: () => {
            element.textContent = originalText;
            element.disabled = false;
        }
    };
}

// ============================================
// GLOBAL EVENT HANDLERS
// ============================================

// Handle window load
window.addEventListener('load', function() {
    // Remove loading state if any
    document.body.classList.add('loaded');
});

// Handle offline/online status
window.addEventListener('offline', function() {
    showToast('You are offline. Some features may not work.', 'warning');
});

window.addEventListener('online', function() {
    showToast('You are back online!', 'success');
});

// Helper function for toast notifications
function showToast(message, type = 'info') {
    const colors = {
        success: '#4CAF50',
        warning: '#FF9800',
        error: '#F44336',
        info: '#2196F3'
    };
    
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%) translateY(100%);
        background: ${colors[type] || colors.info};
        color: white;
        padding: 12px 24px;
        border-radius: 4px;
        z-index: 10000;
        transition: transform 0.3s ease;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100%)';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}