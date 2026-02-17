// ============================================
// contact.js - InterConnectPro Contact Page
// Complete JavaScript for Contact Page Functionality
// Following the same structure as resources.js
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
    // CONTACT FORM FUNCTIONALITY
    // ============================================
    
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const companyInput = document.getElementById('company');
    const phoneInput = document.getElementById('phone');
    const subjectSelect = document.getElementById('subject');
    const messageTextarea = document.getElementById('message');
    const charCount = document.getElementById('char-count');
    const submitBtn = document.getElementById('submit-btn');
    const submitLoading = document.getElementById('submit-loading');
    const resetBtn = document.getElementById('reset-btn');
    const newsletterCheckbox = document.getElementById('newsletter');
    const termsCheckbox = document.getElementById('terms');
    
    // Form validation patterns
    const patterns = {
        name: /^[a-zA-Z\s]{2,50}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^[\d\s\-\+\(\)]{10,20}$|^$/,
        company: /^[a-zA-Z0-9\s\-\.,&]{0,100}$/
    };
    
    // Update character counter
    messageTextarea.addEventListener('input', function() {
        const currentLength = this.value.length;
        charCount.textContent = currentLength;
        
        if (currentLength > 1000) {
            this.value = this.value.substring(0, 1000);
            charCount.textContent = 1000;
        }
        
        // Update color based on length
        const percentage = (currentLength / 1000) * 100;
        if (percentage > 90) {
            charCount.style.color = 'var(--danger-color)';
        } else if (percentage > 75) {
            charCount.style.color = 'var(--warning-color)';
        } else {
            charCount.style.color = '';
        }
    });
    
    // Form validation functions
    function validateField(field, pattern, feedbackId) {
        const value = field.value.trim();
        const feedbackElement = document.getElementById(feedbackId);
        
        // Clear previous feedback
        feedbackElement.textContent = '';
        feedbackElement.className = 'form-feedback';
        field.classList.remove('error', 'success');
        
        if (field.required && !value) {
            showError(field, feedbackElement, 'This field is required');
            return false;
        }
        
        if (value && pattern && !pattern.test(value)) {
            let message = '';
            switch(field.id) {
                case 'name':
                    message = 'Please enter a valid name (2-50 characters, letters only)';
                    break;
                case 'email':
                    message = 'Please enter a valid email address';
                    break;
                case 'phone':
                    message = 'Please enter a valid phone number';
                    break;
                case 'company':
                    message = 'Company name is too long';
                    break;
            }
            showError(field, feedbackElement, message);
            return false;
        }
        
        // Valid
        if (value) {
            showSuccess(field, feedbackElement);
        }
        return true;
    }
    
    function showError(field, feedbackElement, message) {
        field.classList.add('error');
        field.classList.remove('success');
        feedbackElement.textContent = message;
        feedbackElement.className = 'form-feedback error';
    }
    
    function showSuccess(field, feedbackElement) {
        field.classList.add('success');
        field.classList.remove('error');
        feedbackElement.className = 'form-feedback success';
        feedbackElement.textContent = '✓ Valid';
    }
    
    // Real-time validation
    nameInput.addEventListener('blur', () => validateField(nameInput, patterns.name, 'name-feedback'));
    emailInput.addEventListener('blur', () => validateField(emailInput, patterns.email, 'email-feedback'));
    phoneInput.addEventListener('blur', () => validateField(phoneInput, patterns.phone, 'phone-feedback'));
    companyInput.addEventListener('blur', () => validateField(companyInput, patterns.company, 'company-feedback'));
    subjectSelect.addEventListener('change', () => validateField(subjectSelect, null, 'subject-feedback'));
    messageTextarea.addEventListener('blur', () => validateField(messageTextarea, null, 'message-feedback'));
    termsCheckbox.addEventListener('change', function() {
        const feedbackElement = document.getElementById('terms-feedback');
        if (!this.checked) {
            showError(this, feedbackElement, 'You must agree to the terms');
        } else {
            showSuccess(this, feedbackElement);
            feedbackElement.textContent = '';
        }
    });
    
    // Form submission
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateField(nameInput, patterns.name, 'name-feedback');
        const isEmailValid = validateField(emailInput, patterns.email, 'email-feedback');
        const isCompanyValid = validateField(companyInput, patterns.company, 'company-feedback');
        const isPhoneValid = validateField(phoneInput, patterns.phone, 'phone-feedback');
        const isSubjectValid = validateField(subjectSelect, null, 'subject-feedback');
        const isMessageValid = validateField(messageTextarea, null, 'message-feedback');
        const isTermsValid = termsCheckbox.checked;
        
        if (!isTermsValid) {
            const feedbackElement = document.getElementById('terms-feedback');
            showError(termsCheckbox, feedbackElement, 'You must agree to the terms');
        }
        
        if (isNameValid && isEmailValid && isCompanyValid && isPhoneValid && 
            isSubjectValid && isMessageValid && isTermsValid) {
            
            // Show loading state
            submitBtn.disabled = true;
            submitLoading.style.display = 'flex';
            submitBtn.querySelector('.btn-text').style.display = 'none';
            
            // Simulate API call
            try {
                await simulateFormSubmission();
                
                // Show success message
                showFormSuccess();
                
                // Reset form
                setTimeout(() => {
                    contactForm.reset();
                    charCount.textContent = '0';
                    submitBtn.disabled = false;
                    submitLoading.style.display = 'none';
                    submitBtn.querySelector('.btn-text').style.display = 'inline';
                    
                    // Clear all feedback
                    document.querySelectorAll('.form-feedback').forEach(fb => {
                        fb.textContent = '';
                        fb.className = 'form-feedback';
                    });
                    
                    // Clear field classes
                    document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(field => {
                        field.classList.remove('error', 'success');
                    });
                }, 2000);
                
            } catch (error) {
                showFormError('Failed to send message. Please try again.');
                submitBtn.disabled = false;
                submitLoading.style.display = 'none';
                submitBtn.querySelector('.btn-text').style.display = 'inline';
            }
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });
    
    // Form reset
    resetBtn.addEventListener('click', function() {
        // Clear all feedback
        document.querySelectorAll('.form-feedback').forEach(fb => {
            fb.textContent = '';
            fb.className = 'form-feedback';
        });
        
        // Clear field classes
        document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(field => {
            field.classList.remove('error', 'success');
        });
        
        // Reset character counter
        charCount.textContent = '0';
        charCount.style.color = '';
    });
    
    // Simulate form submission (in production, this would be a real API call)
    function simulateFormSubmission() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate 90% success rate
                if (Math.random() > 0.1) {
                    resolve({ success: true, message: 'Message sent successfully' });
                } else {
                    reject(new Error('Network error'));
                }
            }, 1500);
        });
    }
    
    // Show form success notification
    function showFormSuccess() {
        const notification = document.createElement('div');
        notification.className = 'form-notification success';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--success-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-sm);
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 0.75rem;
            z-index: 9999;
            transform: translateX(100%);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
        `;
        
        notification.innerHTML = `
            <span style="font-size: 1.25rem;">✓</span>
            <div>
                <p style="margin: 0; font-weight: 500; font-size: 0.875rem;">Message Sent Successfully!</p>
                <p style="margin: 0; font-size: 0.75rem;">We'll get back to you within 24 hours.</p>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
    
    // Show form error notification
    function showFormError(message) {
        const notification = document.createElement('div');
        notification.className = 'form-notification error';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--danger-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-sm);
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 0.75rem;
            z-index: 9999;
            transform: translateX(100%);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
        `;
        
        notification.innerHTML = `
            <span style="font-size: 1.25rem;">⚠️</span>
            <div>
                <p style="margin: 0; font-weight: 500; font-size: 0.875rem;">Message Failed to Send</p>
                <p style="margin: 0; font-size: 0.75rem;">${message}</p>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }

    // ============================================
    // LIVE CHAT FUNCTIONALITY
    // ============================================
    
    const startChatBtn = document.getElementById('start-chat-btn');
    
    startChatBtn.addEventListener('click', function() {
        // Button feedback animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // Show chat modal
        showChatModal();
    });
    
    function showChatModal() {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'chat-modal-overlay';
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
        
        // Create chat widget
        const chatWidget = document.createElement('div');
        chatWidget.className = 'chat-widget';
        chatWidget.style.cssText = `
            background: var(--bg-primary);
            padding: 1.5rem;
            border-radius: var(--radius-lg);
            max-width: 400px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: translateY(20px);
            transition: transform 0.3s ease;
            box-shadow: var(--shadow-xl);
        `;
        
        chatWidget.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="color: var(--text-primary); margin: 0;">Live Chat Support</h3>
                <button class="close-chat-btn" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-secondary);">×</button>
            </div>
            
            <div style="margin-bottom: 1.5rem; text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">💬</div>
                <h4 style="color: var(--text-primary); margin-bottom: 0.5rem;">Start a Live Chat</h4>
                <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 1.5rem;">
                    Chat with our support team in real-time. Average wait time: 2 minutes.
                </p>
                
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <input type="text" placeholder="Your name" class="chat-input" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: var(--radius-sm); font-family: var(--font-primary);">
                    <textarea placeholder="How can we help you?" class="chat-message" rows="4" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: var(--radius-sm); font-family: var(--font-primary); resize: vertical;"></textarea>
                </div>
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                <button class="btn btn-primary" id="startChat">Start Chat</button>
                <button class="btn btn-outline" id="cancelChat">Cancel</button>
            </div>
        `;
        
        modalOverlay.appendChild(chatWidget);
        document.body.appendChild(modalOverlay);
        
        // Animate modal in
        setTimeout(() => {
            modalOverlay.style.opacity = '1';
            chatWidget.style.transform = 'translateY(0)';
        }, 10);
        
        // Close modal function
        function closeChatModal() {
            modalOverlay.style.opacity = '0';
            chatWidget.style.transform = 'translateY(20px)';
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        }
        
        // Close modal events
        chatWidget.querySelector('.close-chat-btn').addEventListener('click', closeChatModal);
        chatWidget.querySelector('#cancelChat').addEventListener('click', closeChatModal);
        
        // Start chat event
        chatWidget.querySelector('#startChat').addEventListener('click', function() {
            const nameInput = chatWidget.querySelector('.chat-input');
            const messageInput = chatWidget.querySelector('.chat-message');
            
            if (!nameInput.value.trim()) {
                nameInput.style.borderColor = 'var(--danger-color)';
                nameInput.focus();
                return;
            }
            
            if (!messageInput.value.trim()) {
                messageInput.style.borderColor = 'var(--danger-color)';
                messageInput.focus();
                return;
            }
            
            // Show success message
            showChatSuccess(nameInput.value);
            closeChatModal();
        });
        
        // Close modal on overlay click
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeChatModal();
            }
        });
        
        // Close modal on escape key
        document.addEventListener('keydown', function escClose(e) {
            if (e.key === 'Escape') {
                closeChatModal();
                document.removeEventListener('keydown', escClose);
            }
        });
        
        // Input validation
        const inputs = chatWidget.querySelectorAll('.chat-input, .chat-message');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                this.style.borderColor = '';
            });
        });
    }
    
    function showChatSuccess(userName) {
        const notification = document.createElement('div');
        notification.className = 'chat-notification';
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--success-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-sm);
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 0.75rem;
            z-index: 9999;
            transform: translateY(100%);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
        `;
        
        notification.innerHTML = `
            <span style="font-size: 1.25rem;">💬</span>
            <div>
                <p style="margin: 0; font-weight: 500; font-size: 0.875rem;">Chat Started!</p>
                <p style="margin: 0; font-size: 0.75rem;">Hi ${userName}, connecting you with an agent...</p>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateY(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // ============================================
    // SCHEDULE VISIT FUNCTIONALITY
    // ============================================
    
    const scheduleVisitBtn = document.getElementById('schedule-visit-btn');
    
    scheduleVisitBtn.addEventListener('click', function() {
        // Button feedback animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // Show schedule modal
        showScheduleModal();
    });
    
    function showScheduleModal() {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'schedule-modal-overlay';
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
        
        // Create schedule form
        const scheduleForm = document.createElement('div');
        scheduleForm.className = 'schedule-form';
        scheduleForm.style.cssText = `
            background: var(--bg-primary);
            padding: 2rem;
            border-radius: var(--radius-lg);
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: translateY(20px);
            transition: transform 0.3s ease;
            box-shadow: var(--shadow-xl);
        `;
        
        scheduleForm.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="color: var(--text-primary); margin: 0;">Schedule Office Visit</h3>
                <button class="close-schedule-btn" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-secondary);">×</button>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 1.5rem;">
                    Please fill out the form below to schedule a visit to our headquarters. 
                    We'll confirm your appointment via email within 24 hours.
                </p>
                
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <input type="text" placeholder="Full Name" class="schedule-input" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: var(--radius-sm); font-family: var(--font-primary);">
                    <input type="email" placeholder="Email Address" class="schedule-input" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: var(--radius-sm); font-family: var(--font-primary);">
                    <input type="date" class="schedule-input" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: var(--radius-sm); font-family: var(--font-primary);">
                    <select class="schedule-input" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: var(--radius-sm); font-family: var(--font-primary);">
                        <option value="" disabled selected>Select Time Slot</option>
                        <option value="9am">9:00 AM - 10:00 AM</option>
                        <option value="10am">10:00 AM - 11:00 AM</option>
                        <option value="11am">11:00 AM - 12:00 PM</option>
                        <option value="2pm">2:00 PM - 3:00 PM</option>
                        <option value="3pm">3:00 PM - 4:00 PM</option>
                    </select>
                    <textarea placeholder="Purpose of Visit (optional)" class="schedule-input" rows="3" style="width: 100%; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: var(--radius-sm); font-family: var(--font-primary); resize: vertical;"></textarea>
                </div>
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                <button class="btn btn-primary" id="submitSchedule">Schedule Visit</button>
                <button class="btn btn-outline" id="cancelSchedule">Cancel</button>
            </div>
        `;
        
        modalOverlay.appendChild(scheduleForm);
        document.body.appendChild(modalOverlay);
        
        // Animate modal in
        setTimeout(() => {
            modalOverlay.style.opacity = '1';
            scheduleForm.style.transform = 'translateY(0)';
        }, 10);
        
        // Close modal function
        function closeScheduleModal() {
            modalOverlay.style.opacity = '0';
            scheduleForm.style.transform = 'translateY(20px)';
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        }
        
        // Close modal events
        scheduleForm.querySelector('.close-schedule-btn').addEventListener('click', closeScheduleModal);
        scheduleForm.querySelector('#cancelSchedule').addEventListener('click', closeScheduleModal);
        
        // Submit schedule event
        scheduleForm.querySelector('#submitSchedule').addEventListener('click', function() {
            const inputs = scheduleForm.querySelectorAll('.schedule-input');
            let isValid = true;
            
            inputs.forEach(input => {
                if (input.value.trim() === '' && !input.placeholder.includes('optional')) {
                    input.style.borderColor = 'var(--danger-color)';
                    isValid = false;
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (isValid) {
                // Show success message
                showScheduleSuccess();
                closeScheduleModal();
            }
        });
        
        // Close modal on overlay click
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeScheduleModal();
            }
        });
        
        // Close modal on escape key
        document.addEventListener('keydown', function escClose(e) {
            if (e.key === 'Escape') {
                closeScheduleModal();
                document.removeEventListener('keydown', escClose);
            }
        });
        
        // Input validation
        const inputs = scheduleForm.querySelectorAll('.schedule-input');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                this.style.borderColor = '';
            });
        });
    }
    
    function showScheduleSuccess() {
        const notification = document.createElement('div');
        notification.className = 'schedule-notification';
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--success-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-sm);
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 0.75rem;
            z-index: 9999;
            transform: translateY(100%);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
        `;
        
        notification.innerHTML = `
            <span style="font-size: 1.25rem;">📅</span>
            <div>
                <p style="margin: 0; font-weight: 500; font-size: 0.875rem;">Visit Scheduled!</p>
                <p style="margin: 0; font-size: 0.75rem;">We'll send confirmation details via email.</p>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateY(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // ============================================
    // COPY ADDRESS FUNCTIONALITY
    // ============================================
    
    const copyAddressBtn = document.getElementById('copy-address-btn');
    
    copyAddressBtn.addEventListener('click', function() {
        const address = "123 Business Ave, Suite 100, San Francisco, CA 94107";
        
        // Use Clipboard API if available
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(address)
                .then(() => {
                    showCopySuccess();
                })
                .catch(() => {
                    fallbackCopyTextToClipboard(address);
                });
        } else {
            fallbackCopyTextToClipboard(address);
        }
        
        // Button feedback animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
    
    function fallbackCopyTextToClipboard(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            showCopySuccess();
        } catch (err) {
            console.error('Failed to copy text: ', err);
            showCopyError();
        }
        
        document.body.removeChild(textArea);
    }
    
    function showCopySuccess() {
        const originalText = copyAddressBtn.querySelector('.btn-text').textContent;
        copyAddressBtn.querySelector('.btn-text').textContent = 'Copied!';
        copyAddressBtn.style.background = 'var(--success-color)';
        copyAddressBtn.style.borderColor = 'var(--success-color)';
        
        setTimeout(() => {
            copyAddressBtn.querySelector('.btn-text').textContent = originalText;
            copyAddressBtn.style.background = '';
            copyAddressBtn.style.borderColor = '';
        }, 2000);
    }
    
    function showCopyError() {
        const originalText = copyAddressBtn.querySelector('.btn-text').textContent;
        copyAddressBtn.querySelector('.btn-text').textContent = 'Failed!';
        copyAddressBtn.style.background = 'var(--danger-color)';
        copyAddressBtn.style.borderColor = 'var(--danger-color)';
        
        setTimeout(() => {
            copyAddressBtn.querySelector('.btn-text').textContent = originalText;
            copyAddressBtn.style.background = '';
            copyAddressBtn.style.borderColor = '';
        }, 2000);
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
                if (!img.src) {
                    img.src = img.getAttribute('data-src') || img.getAttribute('src');
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.1
    });
    
    images.forEach(img => {
        if (!img.src || img.complete) {
            return;
        }
        imageObserver.observe(img);
    });
    
    // Debounce resize events
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // Update any layout-dependent calculations here
            checkCounters();
            handleScrollAnimation();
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
    const mainContent = document.querySelector('main') || document.querySelector('.contact-hero');
    if (mainContent) {
        mainContent.id = 'main-content';
    }

    // ============================================
    // ADDITIONAL UI ENHANCEMENTS
    // ============================================
    
    // Add hover effects for cards
    const interactiveCards = document.querySelectorAll('.contact-channel-card, .transport-card, .social-card, .help-card, .feed-card');
    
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
        showErrorToast('A script error occurred. Please refresh the page.');
    });

    // ============================================
    // INITIALIZATION FUNCTION
    // ============================================
    
    function initializePage() {
        console.log('InterConnectPro Contact Page Initialized');
        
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
        
        // Initialize form validation
        validateField(nameInput, patterns.name, 'name-feedback');
        validateField(emailInput, patterns.email, 'email-feedback');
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

// Show error toast notification
function showErrorToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%) translateY(100%);
        background: var(--danger-color);
        color: white;
        padding: 12px 24px;
        border-radius: 4px;
        z-index: 10000;
        transition: transform 0.3s ease;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        font-size: 0.875rem;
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

// Show success toast notification
function showSuccessToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%) translateY(100%);
        background: var(--success-color);
        color: white;
        padding: 12px 24px;
        border-radius: 4px;
        z-index: 10000;
        transition: transform 0.3s ease;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        font-size: 0.875rem;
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
    showErrorToast('You are offline. Some features may not work.');
});

window.addEventListener('online', function() {
    showSuccessToast('You are back online!');
});

// Handle page visibility
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden
        console.log('Page is hidden');
    } else {
        // Page is visible
        console.log('Page is visible');
    }
});