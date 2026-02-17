// ============================================
// login.js - InterConnectPro Login Page
// Complete JavaScript for Professional Login UI
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('InterConnectPro Login Page Initialized');
    
    // ============================================
    // DOM ELEMENTS
    // ============================================
    const themeToggle = document.getElementById('themeToggle');
    const demoToggle = document.getElementById('demoToggle');
    const demoPanel = document.getElementById('demoPanel');
    const demoCredentialsContainer = document.getElementById('demoCredentialsContainer');
    const copyButtons = document.querySelectorAll('.copy-btn');
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const submitBtn = document.getElementById('submitBtn');
    const btnLoader = document.getElementById('btnLoader');
    const btnSuccess = document.getElementById('btnSuccess');
    const successOverlay = document.getElementById('successOverlay');
    const progressBar = document.getElementById('progressBar');
    const circleProgress = document.getElementById('circleProgress');
    const errorToast = document.getElementById('errorToast');
    const toastMessage = document.getElementById('toastMessage');
    const toastClose = document.getElementById('toastClose');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const autoFillBtn = document.getElementById('autoFillBtn');
    const loginCard = document.getElementById('loginCard');
    const infoPanel = document.getElementById('infoPanel');
    
    // ============================================
    // DEMO CREDENTIALS
    // ============================================
    const DEMO_CREDENTIALS = {
        email: 'admin@interconnectpro.com',
        password: 'Admin@123'
    };
    
    // ============================================
    // THEME MANAGEMENT
    // ============================================
    
    // Get current theme from localStorage or system preference
    function getCurrentTheme() {
        const savedTheme = localStorage.getItem('interconnect-theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme) {
            return savedTheme;
        }
        
        return systemPrefersDark ? 'dark' : 'light';
    }
    
    // Apply theme to document
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('interconnect-theme', theme);
        
        // Update toggle button state
        const sunIcon = themeToggle.querySelector('.sun');
        const moonIcon = themeToggle.querySelector('.moon');
        
        if (theme === 'dark') {
            sunIcon.style.opacity = '0.5';
            moonIcon.style.opacity = '1';
        } else {
            sunIcon.style.opacity = '1';
            moonIcon.style.opacity = '0.5';
        }
    }
    
    // Toggle theme
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Apply new theme with transition
        document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        applyTheme(newTheme);
        
        // Button animation
        themeToggle.style.transform = 'scale(0.95)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
        
        // Log theme change
        console.log(`Theme changed to: ${newTheme}`);
    }
    
    // Initialize theme
    applyTheme(getCurrentTheme());
    
    // ============================================
    // DEMO CREDENTIALS PANEL
    // ============================================
    
    // Toggle demo panel
    function toggleDemoPanel() {
        demoCredentialsContainer.classList.toggle('active');
        
        // Animate arrow
        const arrow = demoToggle.querySelector('.demo-arrow');
        arrow.style.transform = demoCredentialsContainer.classList.contains('active') 
            ? 'rotate(180deg)' 
            : 'rotate(0deg)';
    }
    
    // Close demo panel when clicking outside
    function closeDemoPanel(e) {
        if (!demoCredentialsContainer.contains(e.target) && 
            demoCredentialsContainer.classList.contains('active')) {
            toggleDemoPanel();
        }
    }
    
    // ============================================
    // COPY TO CLIPBOARD
    // ============================================
    
    // Copy text to clipboard
    async function copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            
            try {
                document.execCommand('copy');
                document.body.removeChild(textArea);
                return true;
            } catch (fallbackErr) {
                document.body.removeChild(textArea);
                return false;
            }
        }
    }
    
    // Handle copy button click
    function handleCopyClick(button) {
        const text = button.getAttribute('data-value');
        const originalText = button.querySelector('.copy-text');
        const originalIcon = button.querySelector('.copy-icon');
        
        copyToClipboard(text).then(success => {
            if (success) {
                // Update button state
                button.classList.add('copied');
                originalText.textContent = 'Copied!';
                originalIcon.textContent = '✓';
                
                // Reset button after 2 seconds
                setTimeout(() => {
                    button.classList.remove('copied');
                    originalText.textContent = 'Copy';
                    originalIcon.textContent = '📋';
                }, 2000);
                
                // Show success feedback
                showToast('Copied to clipboard!', 'success');
            } else {
                showToast('Failed to copy. Please try again.', 'error');
            }
        });
    }
    
    // ============================================
    // AUTO-FILL DEMO CREDENTIALS
    // ============================================
    
    function fillDemoCredentials() {
        emailInput.value = DEMO_CREDENTIALS.email;
        passwordInput.value = DEMO_CREDENTIALS.password;
        
        // Trigger input events to update UI
        emailInput.dispatchEvent(new Event('input', { bubbles: true }));
        passwordInput.dispatchEvent(new Event('input', { bubbles: true }));
        
        // Validate form
        validateForm(emailInput.value, passwordInput.value);
        
        // Show success feedback
        showToast('Demo credentials filled!', 'success');
        
        // Close demo panel
        toggleDemoPanel();
        
        // Focus on submit button
        setTimeout(() => {
            submitBtn.focus();
        }, 100);
    }
    
    // ============================================
    // PASSWORD VISIBILITY TOGGLE
    // ============================================
    
    function togglePasswordVisibility() {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        
        // Update button icon
        const eyeIcon = togglePassword.querySelector('.eye-icon');
        eyeIcon.textContent = isPassword ? '🙈' : '👁️';
        
        // Add animation
        togglePassword.style.transform = 'translateY(-50%) scale(0.95)';
        setTimeout(() => {
            togglePassword.style.transform = 'translateY(-50%) scale(1)';
        }, 150);
    }
    
    // ============================================
    // FORM VALIDATION
    // ============================================
    
    // Validate email format
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Validate password strength
    function validatePassword(password) {
        return password.length >= 6;
    }
    
    // Show error message
    function showError(element, message) {
        element.textContent = message;
        element.classList.add('show');
        
        // Shake animation
        element.parentElement.style.animation = 'none';
        setTimeout(() => {
            element.parentElement.style.animation = 'shake 0.5s ease';
        }, 10);
    }
    
    // Hide error message
    function hideError(element) {
        element.textContent = '';
        element.classList.remove('show');
    }
    
    // Validate form
    function validateForm(email, password) {
        let isValid = true;
        
        // Reset errors
        hideError(emailError);
        hideError(passwordError);
        
        // Validate email
        if (!email.trim()) {
            showError(emailError, 'Email is required');
            emailInput.focus();
            isValid = false;
        } else if (!validateEmail(email)) {
            showError(emailError, 'Please enter a valid email address');
            emailInput.focus();
            isValid = false;
        }
        
        // Validate password
        if (!password.trim()) {
            showError(passwordError, 'Password is required');
            if (isValid) passwordInput.focus();
            isValid = false;
        } else if (!validatePassword(password)) {
            showError(passwordError, 'Password must be at least 6 characters');
            if (isValid) passwordInput.focus();
            isValid = false;
        }
        
        return isValid;
    }
    
    // ============================================
    // LOGIN SIMULATION
    // ============================================
    
    // Simulate login API call
    function simulateLogin(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Demo credentials check
                if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
                    resolve({
                        success: true,
                        user: {
                            id: 'user_001',
                            firstName: 'Admin',
                            lastName: 'User',
                            email: email,
                            role: 'admin',
                            avatar: 'AU',
                            joinDate: new Date().toISOString(),
                            title: 'Administrator'
                        }
                    });
                } else {
                    reject({
                        success: false,
                        message: 'Invalid email or password. Try admin@interconnectpro.com / Admin@123'
                    });
                }
            }, 1500); // Simulate network delay
        });
    }
    
    // ============================================
    // BUTTON STATES & ANIMATIONS
    // ============================================
    
    // Set button to loading state
    function setButtonLoading() {
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        submitBtn.classList.remove('success');
    }
    
    // Set button to success state
    function setButtonSuccess() {
        submitBtn.classList.remove('loading');
        submitBtn.classList.add('success');
    }
    
    // Reset button to default state
    function resetButton() {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.classList.remove('success');
    }
    
    // ============================================
    // SUCCESS OVERLAY & REDIRECT
    // ============================================
    
    // Show success overlay
    function showSuccessOverlay() {
        successOverlay.classList.add('active');
        
        // Start progress bar animation
        progressBar.style.animation = 'progressFill 2.5s ease forwards';
        circleProgress.style.animation = 'circleFill 2.5s ease forwards';
        
        // Redirect after 2.5 seconds
        setTimeout(() => {
            redirectToDashboard();
        }, 2500);
    }
    
    // Redirect to dashboard
    function redirectToDashboard() {
        // Store user data in localStorage (for dashboard authentication)
        const userData = {
            firstName: 'Admin',
            lastName: 'User',
            email: emailInput.value,
            role: 'admin',
            joinDate: new Date().toISOString(),
            title: 'Administrator',
            loginTime: new Date().getTime()
        };
        
        // FIXED: Use correct key for authentication check
        localStorage.setItem('interconnect_user', JSON.stringify(userData));
        localStorage.setItem('interconnect_auth', 'demo_token_' + Date.now()); // Changed from 'interconnect_auth_token'
        
        // Show final success message
        const successSubtitle = document.querySelector('.success-subtitle');
        successSubtitle.textContent = 'Dashboard loading...';
        
        // Simulate dashboard loading
        setTimeout(() => {
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        }, 500);
    }
    
    // ============================================
    // TOAST NOTIFICATIONS
    // ============================================
    
    // Show toast notification
    function showToast(message, type = 'info') {
        // Update message
        toastMessage.textContent = message;
        
        // Set color based on type
        const typeColors = {
            'success': '#4cc9f0',
            'error': '#ef476f',
            'warning': '#f8961e',
            'info': '#4361ee'
        };
        
        errorToast.style.background = typeColors[type] || typeColors.info;
        
        // Show toast
        errorToast.classList.add('show');
        
        // Auto-hide after 4 seconds
        const autoHide = setTimeout(() => {
            hideToast();
        }, 4000);
        
        // Store timeout ID for cleanup
        errorToast.dataset.timeoutId = autoHide;
    }
    
    // Hide toast
    function hideToast() {
        errorToast.classList.remove('show');
        
        // Clear any existing timeout
        if (errorToast.dataset.timeoutId) {
            clearTimeout(errorToast.dataset.timeoutId);
        }
    }
    
    // ============================================
    // FORM SUBMISSION HANDLER
    // ============================================
    
    async function handleLoginSubmit(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        
        // Validate form
        if (!validateForm(email, password)) {
            return;
        }
        
        // Set button to loading state
        setButtonLoading();
        
        try {
            // Simulate login
            const result = await simulateLogin(email, password);
            
            if (result.success) {
                // Show success state
                setButtonSuccess();
                
                // Show success overlay after a brief delay
                setTimeout(() => {
                    showSuccessOverlay();
                }, 500);
                
                // Log successful login
                console.log('Login successful for:', email);
            }
        } catch (error) {
            // Reset button
            resetButton();
            
            // Show error message
            showError(passwordError, error.message || 'Login failed. Please try again.');
            showToast(error.message || 'Login failed', 'error');
            
            // Shake form
            loginForm.style.animation = 'none';
            setTimeout(() => {
                loginForm.style.animation = 'shake 0.5s ease';
            }, 10);
            
            // Log error
            console.error('Login error:', error);
        }
    }
    
    // ============================================
    // SOCIAL LOGIN HANDLERS
    // ============================================
    
    function handleSocialLogin(provider) {
        showToast(`${provider} login coming soon!`, 'info');

        // Simulate social login loading
        const socialBtn = document.querySelector(`.${provider.toLowerCase()}-btn`);
        if (socialBtn) {
            socialBtn.disabled = true;
            socialBtn.style.opacity = '0.6';
            socialBtn.style.cursor = 'not-allowed';

            setTimeout(() => {
                socialBtn.disabled = false;
                socialBtn.style.opacity = '1';
                socialBtn.style.cursor = 'pointer';
            }, 2000);
        }
    }

    // ============================================
    // INPUT ANIMATIONS & VALIDATIONS
    // ============================================

    // Real-time validation on input
    function handleRealTimeValidation(input, errorElement, validator) {
        const value = input.value.trim();

        // If input is empty, hide error
        if (!value) {
            hideError(errorElement);
            return;
        }

        // Validate input
        if (!validator(value)) {
            if (input === emailInput) {
                showError(errorElement, 'Please enter a valid email');
            } else if (input === passwordInput) {
                showError(errorElement, 'Password must be at least 6 characters');
            }
        } else {
            hideError(errorElement);
        }
    }

    // ============================================
    // EVENT LISTENERS
    // ============================================

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Demo credentials panel
    demoToggle.addEventListener('click', toggleDemoPanel);
    document.addEventListener('click', closeDemoPanel);

    // Copy buttons
    copyButtons.forEach(button => {
        button.addEventListener('click', () => handleCopyClick(button));
    });

    // Auto-fill demo credentials
    autoFillBtn.addEventListener('click', () => {
        fillDemoCredentials();

        // Optional: auto-submit after auto-fill
        // handleLoginSubmit(new Event('submit'));
    });

    // Password visibility toggle
    togglePassword.addEventListener('click', togglePasswordVisibility);

    // Form submission
    loginForm.addEventListener('submit', handleLoginSubmit);

    // Real-time validation for email & password
    emailInput.addEventListener('input', () => {
        handleRealTimeValidation(emailInput, emailError, validateEmail);
    });

    passwordInput.addEventListener('input', () => {
        handleRealTimeValidation(passwordInput, passwordError, validatePassword);
    });

    passwordInput.addEventListener('input', () => {
        handleRealTimeValidation(passwordInput, passwordError, validatePassword);
    });
    
    // Clear errors on focus
    emailInput.addEventListener('focus', () => hideError(emailError));
    passwordInput.addEventListener('focus', () => hideError(passwordError));
    
    // Social login buttons
    document.querySelector('.google-btn').addEventListener('click', () => {
        handleSocialLogin('Google');
    });
    
    document.querySelector('.linkedin-btn').addEventListener('click', () => {
        handleSocialLogin('LinkedIn');
    });
    
    // Forgot password link
    document.querySelector('.forgot-link').addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Password reset feature coming soon!', 'info');
    });
    
    // Sign up link
    document.querySelector('.signup-link').addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Sign up feature coming soon!', 'info');
    });
    
    // Toast close button
    toastClose.addEventListener('click', hideToast);
    
    // ============================================
    // KEYBOARD SHORTCUTS & AUTO-FOCUS
    // ============================================

    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Enter to submit form
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            if (document.activeElement === emailInput || document.activeElement === passwordInput) {
                e.preventDefault();
                handleLoginSubmit(e);
            }
        }

        // Escape to close demo panel and toast
        if (e.key === 'Escape') {
            if (demoCredentialsContainer.classList.contains('active')) {
                toggleDemoPanel();
            }
            hideToast();
        }

        // Tab to temporarily show password (accessibility)
        if (e.key === 'Tab' && document.activeElement === passwordInput && passwordInput.value) {
            const originalType = passwordInput.type;
            if (originalType === 'password') {
                passwordInput.type = 'text';
                setTimeout(() => {
                    // Only revert if user moved focus away
                    if (document.activeElement !== passwordInput) {
                        passwordInput.type = 'password';
                    }
                }, 1000);
            }
        }
    });

    // Auto-focus email input on page load
    window.addEventListener('load', () => {
        setTimeout(() => {
            emailInput.focus();
        }, 200); // Slightly faster, smoother UX
    });

    // ============================================
    // PERFORMANCE & ANALYTICS
    // ============================================

    // Track page load time
    const perfStart = performance.now();
    window.addEventListener('load', () => {
        const perfEnd = performance.now();
        console.log(`Login page loaded in ${(perfEnd - perfStart).toFixed(2)}ms`);

        // Trigger login card and info panel animations
        setTimeout(() => {
            loginCard.classList.add('loaded');
            infoPanel.classList.add('loaded');
        }, 100);
    });

    // Track form interactions with debounce
    loginForm.addEventListener('input', debounce(() => {
        console.log('Form interaction detected');
    }, 1000));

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
    
    // ============================================
    // ERROR HANDLING
    // ============================================
    
    // Global error handler
    window.addEventListener('error', function(e) {
        console.error('Login Page Error:', e.message, 'at', e.filename, ':', e.lineno);
        
        // Show user-friendly error
        showToast('An unexpected error occurred. Please refresh the page.', 'error');
    });
    
    // Handle offline/online status
    window.addEventListener('offline', () => {
        showToast('You are offline. Please check your connection.', 'warning');
    });
    
    window.addEventListener('online', () => {
        showToast('You are back online!', 'success');
    });
    
    // ============================================
    // INITIALIZATION COMPLETE
    // ============================================
    
    console.log('Login page initialization complete');
    console.log('Demo credentials:', DEMO_CREDENTIALS);
    
    // Dispatch custom event for testing
    window.dispatchEvent(new CustomEvent('loginPageReady'));
});