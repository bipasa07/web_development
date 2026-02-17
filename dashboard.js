// dashboard.js - Dashboard Specific JavaScript
// Vanilla JS implementation for InterConnect Dashboard

(function() {
    'use strict';

    // ===== GLOBAL VARIABLES =====
    let currentUser = null;
    let isSidebarOpen = true;
    let activeSection = 'welcome';
    let notifications = [];
    let messages = [];
    let events = [];
    let groups = [];
    let resources = [];

    // ===== DOM ELEMENTS =====
    const elements = {
        // Auth elements
        authCheckOverlay: document.getElementById('authCheckOverlay'),
        
        // Sidebar elements
        dashboardSidebar: document.getElementById('dashboardSidebar'),
        sidebarClose: document.getElementById('sidebarClose'),
        mobileMenuToggle: document.getElementById('mobileMenuToggle'),
        mobileHeader: document.getElementById('mobileHeader'),
        
        // User elements
        userName: document.getElementById('userName'),
        userTitle: document.getElementById('userTitle'),
        userAvatar: document.getElementById('userAvatar'),
        memberSince: document.getElementById('memberSince'),
        
        // Navigation elements
        navLinks: document.querySelectorAll('.nav-link'),
        sectionElements: document.querySelectorAll('.dashboard-section'),
        
        // Stats elements
        connectionsCount: document.getElementById('connectionsCount'),
        eventsAttended: document.getElementById('eventsAttended'),
        mentorships: document.getElementById('mentorships'),
        
        // Welcome section
        welcomeName: document.getElementById('welcomeName'),
        networkGrowth: document.getElementById('networkGrowth'),
        profileViews: document.getElementById('profileViews'),
        connectionRequests: document.getElementById('connectionRequests'),
        goalsProgress: document.getElementById('goalsProgress'),
        activityList: document.getElementById('activityList'),
        
        // Profile section
        profileFullName: document.getElementById('profileFullName'),
        profileHeadline: document.getElementById('profileHeadline'),
        profileLocation: document.getElementById('profileLocation'),
        profileEmail: document.getElementById('profileEmail'),
        profilePhone: document.getElementById('profilePhone'),
        skillsList: document.getElementById('skillsList'),
        experienceList: document.getElementById('experienceList'),
        
        // Groups section
        groupsGrid: document.getElementById('groupsGrid'),
        recommendationsList: document.getElementById('recommendationsList'),
        groupSearch: document.getElementById('groupSearch'),
        
        // Events section
        calendarGrid: document.getElementById('calendarGrid'),
        currentMonth: document.getElementById('currentMonth'),
        prevMonth: document.getElementById('prevMonth'),
        nextMonth: document.getElementById('nextMonth'),
        eventsCards: document.getElementById('eventsCards'),
        
        // Messages section
        conversationsList: document.getElementById('conversationsList'),
        messagesWindow: document.getElementById('messagesWindow'),
        messageInput: document.getElementById('messageInput'),
        sendMessageBtn: document.getElementById('sendMessageBtn'),
        
        // Notifications section
        notificationsList: document.getElementById('notificationsList'),
        mobileNotifications: document.getElementById('mobileNotifications'),
        notificationsPanelMobile: document.getElementById('notificationsPanelMobile'),
        closeNotifications: document.getElementById('closeNotifications'),
        markAllReadBtn: document.getElementById('markAllReadBtn'),
        
        // Resources section
        resourcesGrid: document.getElementById('resourcesGrid'),
        downloadList: document.getElementById('downloadList'),
        
        // Settings elements
        logoutButton: document.getElementById('logoutButton'),
        themeToggle: document.getElementById('themeToggle'),
        
        // Toast container
        toastContainer: document.getElementById('toastContainer'),
        
        // Modal overlay
        modalOverlay: document.getElementById('modalOverlay')
    };

    // ===== AUTHENTICATION FUNCTIONS =====
    function checkAuth() {
        const authCheck = localStorage.getItem('interconnect_auth');
        const userData = localStorage.getItem('interconnect_user');
        
        if (!authCheck || !userData) {
            showToast('Please log in to access the dashboard', 'error');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
            return false;
        }
        
        try {
            currentUser = JSON.parse(userData);
            elements.authCheckOverlay.style.display = 'none';
            return true;
        } catch (error) {
            console.error('Error parsing user data:', error);
            localStorage.removeItem('interconnect_auth');
            localStorage.removeItem('interconnect_user');
            window.location.href = 'login.html';
            return false;
        }
    }

    function logout() {
        // Clear auth data
        localStorage.removeItem('interconnect_auth');
        localStorage.removeItem('interconnect_user');
        
        // Clear any session data
        sessionStorage.clear();
        
        // Show logout message
        showToast('Logged out successfully', 'success');
        
        // Redirect to login page
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }

    // ===== INITIALIZATION =====
    function initializeDashboard() {
        if (!checkAuth()) {
            return;
        }
        
        // Load user data
        loadUserData();
        
        // Initialize event listeners
        initializeEventListeners();
        
        // Load initial data
        loadInitialData();
        
        // Update UI
        updateUI();
        
        // Initialize animations
        initializeAnimations();
        
        // Show welcome toast
        setTimeout(() => {
            showToast(`Welcome back, ${currentUser?.firstName || 'User'}!`, 'success');
        }, 500);
    }

    function loadUserData() {
        if (!currentUser) return;
        
        // Update user info in sidebar
        if (elements.userName) {
            elements.userName.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
        }
        
        if (elements.userTitle) {
            elements.userTitle.textContent = currentUser.title || 'Professional';
        }
        
        if (elements.memberSince) {
            const joinYear = new Date(currentUser.joinDate || Date.now()).getFullYear();
            elements.memberSince.textContent = joinYear;
        }
        
        // Update welcome section
        if (elements.welcomeName) {
            elements.welcomeName.textContent = currentUser.firstName;
        }
        
        // Update profile section
        if (elements.profileFullName) {
            elements.profileFullName.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
        }
        
        if (elements.profileHeadline) {
            elements.profileHeadline.textContent = currentUser.headline || 'Professional';
        }
        
        if (elements.profileEmail) {
            elements.profileEmail.textContent = currentUser.email || 'alex.johnson@example.com';
        }
        
        // Set avatar if available
        if (currentUser.avatar && elements.userAvatar) {
            const img = elements.userAvatar.querySelector('img');
            if (img) {
                img.src = currentUser.avatar;
                img.alt = `${currentUser.firstName} ${currentUser.lastName}`;
            }
        }
    }

    function initializeEventListeners() {
        // Sidebar and navigation
        if (elements.sidebarClose) {
            elements.sidebarClose.addEventListener('click', toggleSidebar);
        }
        
        if (elements.mobileMenuToggle) {
            elements.mobileMenuToggle.addEventListener('click', toggleSidebar);
        }
        
        // Navigation links
        elements.navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const sectionId = this.getAttribute('data-section');
                switchSection(sectionId);
                
                // Close sidebar on mobile after clicking a link
                if (window.innerWidth <= 1024) {
                    toggleSidebar();
                }
            });
        });
        
        // Theme toggle
        if (elements.themeToggle) {
            elements.themeToggle.addEventListener('click', toggleTheme);
        }
        
        // Logout button
        if (elements.logoutButton) {
            elements.logoutButton.addEventListener('click', function() {
                if (confirm('Are you sure you want to log out?')) {
                    logout();
                }
            });
        }
        
        // Mobile notifications
        if (elements.mobileNotifications) {
            elements.mobileNotifications.addEventListener('click', toggleNotificationsPanel);
        }
        
        if (elements.closeNotifications) {
            elements.closeNotifications.addEventListener('click', toggleNotificationsPanel);
        }
        
        // Mark all notifications as read
        if (elements.markAllReadBtn) {
            elements.markAllReadBtn.addEventListener('click', markAllNotificationsAsRead);
        }
        
        // Message sending
        if (elements.sendMessageBtn) {
            elements.sendMessageBtn.addEventListener('click', sendMessage);
        }
        
        if (elements.messageInput) {
            elements.messageInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    sendMessage();
                }
            });
        }
        
        // Group search
        if (elements.groupSearch) {
            elements.groupSearch.addEventListener('input', debounce(searchGroups, 300));
        }
        
        // Calendar navigation
        if (elements.prevMonth) {
            elements.prevMonth.addEventListener('click', navigateCalendarMonth);
        }
        
        if (elements.nextMonth) {
            elements.nextMonth.addEventListener('click', navigateCalendarMonth);
        }
        
        // Event tabs
        document.querySelectorAll('.events-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabType = this.getAttribute('data-tab');
                filterEvents(tabType);
            });
        });
        
        // Group tabs
        document.querySelectorAll('.group-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabType = this.getAttribute('data-tab');
                filterGroups(tabType);
            });
        });
        
        // Settings tabs
        document.querySelectorAll('.settings-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                switchSettingsTab(tabId);
            });
        });
        
        // Resource categories
        document.querySelectorAll('.category').forEach(category => {
            category.addEventListener('click', function() {
                const categoryType = this.getAttribute('data-category');
                filterResources(categoryType);
            });
        });
        
        // Quick action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', handleQuickAction);
        });
        
        // Window resize for responsive behavior
        window.addEventListener('resize', debounce(handleResize, 250));
        
        // Close notifications panel when clicking outside
        document.addEventListener('click', function(e) {
            if (elements.notificationsPanelMobile.classList.contains('active') &&
                !elements.notificationsPanelMobile.contains(e.target) &&
                !elements.mobileNotifications.contains(e.target)) {
                toggleNotificationsPanel();
            }
        });
    }

    function loadInitialData() {
        // Load notifications
        loadNotifications();
        
        // Load messages
        loadMessages();
        
        // Load events
        loadEvents();
        
        // Load groups
        loadGroups();
        
        // Load resources
        loadResources();
        
        // Load activity
        loadRecentActivity();
        
        // Initialize calendar
        initializeCalendar();
        
        // Load settings
        loadUserSettings();
    }

    // ===== SIDEBAR FUNCTIONS =====
    function toggleSidebar() {
        isSidebarOpen = !isSidebarOpen;
        
        if (window.innerWidth <= 1024) {
            elements.dashboardSidebar.classList.toggle('active', isSidebarOpen);
            elements.modalOverlay.classList.toggle('active', isSidebarOpen);
            
            // Prevent body scroll when sidebar is open on mobile
            document.body.style.overflow = isSidebarOpen ? 'hidden' : '';
        } else {
            // On desktop, just toggle a class for animation
            elements.dashboardSidebar.classList.toggle('collapsed', !isSidebarOpen);
        }
        
        // Update aria-expanded for accessibility
        const toggleButton = elements.mobileMenuToggle || elements.sidebarClose;
        if (toggleButton) {
            toggleButton.setAttribute('aria-expanded', isSidebarOpen);
        }
    }

    // ===== SECTION MANAGEMENT =====
    function switchSection(sectionId) {
        // Update active nav link
        elements.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
                link.classList.add('active');
            }
        });
        
        // Hide all sections
        elements.sectionElements.forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none';
        });
        
        // Show selected section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.style.display = 'block';
            
            // Scroll to top of section
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
            // Update active section
            activeSection = sectionId;
            
            // Load section-specific data
            loadSectionData(sectionId);
        }
    }

    function loadSectionData(sectionId) {
        switch(sectionId) {
            case 'messages':
                if (messages.length === 0) loadMessages();
                break;
            case 'notifications':
                if (notifications.length === 0) loadNotifications();
                break;
            case 'events':
                if (events.length === 0) loadEvents();
                break;
            case 'groups':
                if (groups.length === 0) loadGroups();
                break;
            case 'resources':
                if (resources.length === 0) loadResources();
                break;
        }
    }

    // ===== THEME FUNCTIONS =====
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('interconnect_theme', newTheme);
        
        // Update user preference in simulated data
        if (currentUser) {
            currentUser.theme = newTheme;
            localStorage.setItem('interconnect_user', JSON.stringify(currentUser));
        }
        
        showToast(`${newTheme === 'dark' ? 'Dark' : 'Light'} mode activated`, 'info');
    }

    // ===== DATA LOADING FUNCTIONS =====
    function loadNotifications() {
        // Simulated notifications data
        notifications = [
            {
                id: 1,
                type: 'connection',
                title: 'New Connection Request',
                message: 'Sarah Chen wants to connect with you',
                time: '10 minutes ago',
                read: false,
                icon: '👤'
            },
            {
                id: 2,
                type: 'event',
                title: 'Event Reminder',
                message: 'Tech Networking Mixer starts in 2 hours',
                time: '1 hour ago',
                read: false,
                icon: '📅'
            },
            {
                id: 3,
                type: 'message',
                title: 'New Message',
                message: 'You have a new message from John Doe',
                time: '2 hours ago',
                read: true,
                icon: '💬'
            },
            {
                id: 4,
                type: 'achievement',
                title: 'Achievement Unlocked',
                message: 'You earned the "Active Member" badge',
                time: '1 day ago',
                read: true,
                icon: '🏆'
            },
            {
                id: 5,
                type: 'group',
                title: 'Group Activity',
                message: 'New discussion in "Frontend Developers" group',
                time: '2 days ago',
                read: true,
                icon: '👥'
            }
        ];
        
        renderNotifications();
        updateNotificationBadges();
    }

    function renderNotifications() {
        if (!elements.notificationsList) return;
        
        elements.notificationsList.innerHTML = '';
        
        notifications.forEach(notification => {
            const notificationItem = document.createElement('div');
            notificationItem.className = `notification-item ${notification.read ? '' : 'unread'}`;
            notificationItem.innerHTML = `
                <div class="notification-icon">${notification.icon}</div>
                <div class="notification-content">
                    <div class="notification-text">
                        <strong>${notification.title}</strong><br>
                        ${notification.message}
                    </div>
                    <div class="notification-time">${notification.time}</div>
                    <div class="notification-actions">
                        <button class="btn-small" onclick="markNotificationAsRead(${notification.id})">Mark as read</button>
                    </div>
                </div>
            `;
            
            elements.notificationsList.appendChild(notificationItem);
        });
    }

    function loadMessages() {
        // Simulated messages data
        messages = [
            {
                id: 1,
                sender: 'Sarah Chen',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
                preview: 'Hey, are you attending the React conference next week?',
                time: '10:30 AM',
                unread: true,
                messages: [
                    {
                        id: 1,
                        content: 'Hi Alex! Are you attending the React conference next week?',
                        time: '10:30 AM',
                        sent: false
                    },
                    {
                        id: 2,
                        content: 'Yes, I\'ll be there! Are you presenting?',
                        time: '10:32 AM',
                        sent: true
                    }
                ]
            },
            {
                id: 2,
                sender: 'John Doe',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
                preview: 'Thanks for sharing that article!',
                time: 'Yesterday',
                unread: false,
                messages: [
                    {
                        id: 1,
                        content: 'Thanks for sharing that article about microservices!',
                        time: 'Yesterday',
                        sent: false
                    }
                ]
            }
        ];
        
        renderConversations();
        renderMessages(1); // Load first conversation by default
    }

    function renderConversations() {
        if (!elements.conversationsList) return;
        
        elements.conversationsList.innerHTML = '';
        
        messages.forEach(conversation => {
            const conversationItem = document.createElement('div');
            conversationItem.className = `conversation-item ${conversation.unread ? 'unread' : ''}`;
            conversationItem.innerHTML = `
                <div class="conversation-avatar">
                    <img src="${conversation.avatar}" alt="${conversation.sender}">
                </div>
                <div class="conversation-info">
                    <div class="conversation-header">
                        <div class="conversation-name">${conversation.sender}</div>
                        <div class="conversation-time">${conversation.time}</div>
                    </div>
                    <div class="conversation-preview">${conversation.preview}</div>
                </div>
                ${conversation.unread ? '<div class="conversation-unread"></div>' : ''}
            `;
            
            conversationItem.addEventListener('click', () => {
                renderMessages(conversation.id);
                markConversationAsRead(conversation.id);
            });
            
            elements.conversationsList.appendChild(conversationItem);
        });
    }

    function renderMessages(conversationId) {
        if (!elements.messagesWindow) return;
        
        const conversation = messages.find(c => c.id === conversationId);
        if (!conversation) return;
        
        elements.messagesWindow.innerHTML = '';
        
        conversation.messages.forEach(message => {
            const messageBubble = document.createElement('div');
            messageBubble.className = `message-bubble ${message.sent ? 'sent' : 'received'}`;
            messageBubble.innerHTML = `
                <div class="message-content">${message.content}</div>
                <div class="message-time">${message.time}</div>
            `;
            elements.messagesWindow.appendChild(messageBubble);
        });
        
        // Scroll to bottom
        elements.messagesWindow.scrollTop = elements.messagesWindow.scrollHeight;
    }

    function sendMessage() {
        const input = elements.messageInput;
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add message to current conversation (simulated)
        const newMessage = {
            id: Date.now(),
            content: message,
            time: 'Just now',
            sent: true
        };
        
        // In a real app, this would be sent to the server
        const messageBubble = document.createElement('div');
        messageBubble.className = 'message-bubble sent';
        messageBubble.innerHTML = `
            <div class="message-content">${message}</div>
            <div class="message-time">Just now</div>
        `;
        elements.messagesWindow.appendChild(messageBubble);
        
        // Clear input
        input.value = '';
        
        // Scroll to bottom
        elements.messagesWindow.scrollTop = elements.messagesWindow.scrollHeight;
        
        // Simulate reply after 1 second
        setTimeout(() => {
            const replyBubble = document.createElement('div');
            replyBubble.className = 'message-bubble received';
            replyBubble.innerHTML = `
                <div class="message-content">Thanks for your message! I'll get back to you soon.</div>
                <div class="message-time">Just now</div>
            `;
            elements.messagesWindow.appendChild(replyBubble);
            elements.messagesWindow.scrollTop = elements.messagesWindow.scrollHeight;
        }, 1000);
    }

    function loadEvents() {
        // Simulated events data
        events = [
            {
                id: 1,
                title: 'Tech Networking Mixer',
                type: 'networking',
                date: '2024-02-15',
                time: '6:00 PM - 8:00 PM',
                location: 'Virtual',
                description: 'Connect with tech professionals from around the world.',
                attendees: 125,
                registered: true
            },
            {
                id: 2,
                title: 'React Advanced Patterns',
                type: 'webinar',
                date: '2024-02-20',
                time: '2:00 PM - 4:00 PM',
                location: 'Online',
                description: 'Learn advanced React patterns and best practices.',
                attendees: 300,
                registered: true
            },
            {
                id: 3,
                title: 'Leadership in Tech',
                type: 'workshop',
                date: '2024-02-25',
                time: '10:00 AM - 12:00 PM',
                location: 'Conference Center',
                description: 'Developing leadership skills for tech professionals.',
                attendees: 85,
                registered: false
            }
        ];
        
        renderEvents();
        initializeCalendar();
    }

    function renderEvents() {
        if (!elements.eventsCards) return;
        
        elements.eventsCards.innerHTML = '';
        
        events.forEach(event => {
            const eventCard = document.createElement('div');
            eventCard.className = 'event-card';
            eventCard.innerHTML = `
                <div class="event-header">
                    <div>
                        <h3 class="event-title">${event.title}</h3>
                        <span class="event-type">${event.type}</span>
                    </div>
                </div>
                <div class="event-details">
                    <div class="event-detail">
                        <span>📅</span>
                        <span>${formatDate(event.date)}</span>
                    </div>
                    <div class="event-detail">
                        <span>🕒</span>
                        <span>${event.time}</span>
                    </div>
                    <div class="event-detail">
                        <span>📍</span>
                        <span>${event.location}</span>
                    </div>
                </div>
                <p class="event-description">${event.description}</p>
                <div class="event-actions">
                    <button class="btn-small ${event.registered ? 'btn-secondary' : 'btn-primary'}" 
                            onclick="toggleEventRegistration(${event.id})">
                        ${event.registered ? 'Registered' : 'Register Now'}
                    </button>
                    <button class="btn-small btn-secondary" onclick="shareEvent(${event.id})">
                        Share
                    </button>
                </div>
            `;
            
            elements.eventsCards.appendChild(eventCard);
        });
    }

    function loadGroups() {
        // Simulated groups data
        groups = [
            {
                id: 1,
                name: 'Frontend Developers',
                description: 'A community for frontend developers to share knowledge and opportunities.',
                members: 2450,
                discussions: 124,
                isAdmin: false,
                joined: true,
                icon: '🎨'
            },
            {
                id: 2,
                name: 'Tech Entrepreneurs',
                description: 'Networking and knowledge sharing for tech entrepreneurs.',
                members: 1800,
                discussions: 89,
                isAdmin: true,
                joined: true,
                icon: '🚀'
            },
            {
                id: 3,
                name: 'AI & Machine Learning',
                description: 'Discuss the latest in AI and machine learning technologies.',
                members: 3200,
                discussions: 156,
                isAdmin: false,
                joined: true,
                icon: '🤖'
            }
        ];
        
        renderGroups();
        renderGroupRecommendations();
    }

    function renderGroups() {
        if (!elements.groupsGrid) return;
        
        elements.groupsGrid.innerHTML = '';
        
        groups.forEach(group => {
            const groupCard = document.createElement('div');
            groupCard.className = 'group-card';
            groupCard.innerHTML = `
                <div class="group-banner">
                    ${group.isAdmin ? '<span class="group-admin-badge">Admin</span>' : ''}
                    <div class="group-avatar">${group.icon}</div>
                </div>
                <div class="group-content">
                    <h3 class="group-title">${group.name}</h3>
                    <p class="group-description">${group.description}</p>
                    <div class="group-stats">
                        <span>👥 ${group.members.toLocaleString()} members</span>
                        <span>💬 ${group.discussions} discussions</span>
                    </div>
                    <div class="group-actions">
                        <button class="group-btn ${group.joined ? 'secondary' : 'primary'}" 
                                onclick="toggleGroupMembership(${group.id})">
                            ${group.joined ? 'Leave Group' : 'Join Group'}
                        </button>
                        <button class="group-btn secondary" onclick="viewGroup(${group.id})">
                            View
                        </button>
                    </div>
                </div>
            `;
            
            elements.groupsGrid.appendChild(groupCard);
        });
    }

    function loadResources() {
        // Simulated resources data
        resources = [
            {
                id: 1,
                title: 'The Complete JavaScript Guide 2024',
                category: 'articles',
                description: 'A comprehensive guide covering modern JavaScript features and best practices.',
                length: '45 min read',
                downloads: 1250,
                icon: '📄'
            },
            {
                id: 2,
                title: 'React Performance Optimization',
                category: 'videos',
                description: 'Learn techniques to optimize React application performance.',
                length: '30 min video',
                downloads: 890,
                icon: '🎬'
            },
            {
                id: 3,
                title: 'Advanced CSS Techniques',
                category: 'courses',
                description: 'Master advanced CSS techniques for modern web development.',
                length: '4 hour course',
                downloads: 2100,
                icon: '🎓'
            }
        ];
        
        renderResources();
        renderDownloads();
    }

    function renderResources() {
        if (!elements.resourcesGrid) return;
        
        elements.resourcesGrid.innerHTML = '';
        
        resources.forEach(resource => {
            const resourceCard = document.createElement('div');
            resourceCard.className = 'resource-card';
            resourceCard.innerHTML = `
                <div class="resource-thumbnail">${resource.icon}</div>
                <div class="resource-content">
                    <span class="resource-category">${resource.category}</span>
                    <h3 class="resource-title">${resource.title}</h3>
                    <p class="resource-description">${resource.description}</p>
                    <div class="resource-meta">
                        <div class="resource-stats">
                            <span>⏱️ ${resource.length}</span>
                            <span>⬇️ ${resource.downloads.toLocaleString()}</span>
                        </div>
                        <button class="resource-btn" onclick="downloadResource(${resource.id})">
                            Download
                        </button>
                    </div>
                </div>
            `;
            
            elements.resourcesGrid.appendChild(resourceCard);
        });
    }

    function loadRecentActivity() {
        if (!elements.activityList) return;
        
        // Simulated activity data
        const activities = [
            {
                id: 1,
                user: 'Sarah Chen',
                action: 'commented on your post',
                time: '2 hours ago',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
            },
            {
                id: 2,
                user: 'John Doe',
                action: 'shared an article with you',
                time: '5 hours ago',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
            },
            {
                id: 3,
                user: 'You',
                action: 'joined the "AI & Machine Learning" group',
                time: '1 day ago',
                avatar: currentUser?.avatar || 'https://ui-avatars.com/api/?name=User&background=4361ee&color=fff'
            }
        ];
        
        elements.activityList.innerHTML = '';
        
        activities.forEach(activity => {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            activityItem.innerHTML = `
                <div class="activity-avatar">
                    <img src="${activity.avatar}" alt="${activity.user}">
                </div>
                <div class="activity-content">
                    <div class="activity-text">
                        <strong>${activity.user}</strong> ${activity.action}
                    </div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            `;
            
            elements.activityList.appendChild(activityItem);
        });
    }

    // ===== CALENDAR FUNCTIONS =====
    function initializeCalendar() {
        const now = new Date();
        renderCalendar(now.getFullYear(), now.getMonth());
    }

    function renderCalendar(year, month) {
        if (!elements.calendarGrid) return;
        
        elements.calendarGrid.innerHTML = '';
        
        // Update month display
        if (elements.currentMonth) {
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                               'July', 'August', 'September', 'October', 'November', 'December'];
            elements.currentMonth.textContent = `${monthNames[month]} ${year}`;
        }
        
        // Day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day-header';
            dayElement.textContent = day;
            elements.calendarGrid.appendChild(dayElement);
        });
        
        // Get first day of month
        const firstDay = new Date(year, month, 1);
        const startingDay = firstDay.getDay();
        
        // Get days in month
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        // Previous month days
        const prevMonth = new Date(year, month - 1, 1);
        const daysInPrevMonth = new Date(year, month, 0).getDate();
        
        // Fill calendar
        for (let i = 0; i < 42; i++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            
            let dayNumber;
            let currentMonth = true;
            
            if (i < startingDay) {
                // Previous month
                dayNumber = daysInPrevMonth - startingDay + i + 1;
                currentMonth = false;
            } else if (i < startingDay + daysInMonth) {
                // Current month
                dayNumber = i - startingDay + 1;
                currentMonth = true;
            } else {
                // Next month
                dayNumber = i - startingDay - daysInMonth + 1;
                currentMonth = false;
            }
            
            dayElement.textContent = dayNumber;
            
            // Check if today
            const today = new Date();
            if (currentMonth && dayNumber === today.getDate() && 
                month === today.getMonth() && year === today.getFullYear()) {
                dayElement.classList.add('today');
            }
            
            // Check if has events
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNumber).padStart(2, '0')}`;
            const hasEvent = events.some(event => event.date === dateStr);
            if (hasEvent && currentMonth) {
                dayElement.classList.add('event-day');
            }
            
            if (!currentMonth) {
                dayElement.style.color = 'var(--text-tertiary)';
            }
            
            elements.calendarGrid.appendChild(dayElement);
        }
    }

    function navigateCalendarMonth(e) {
        const currentText = elements.currentMonth.textContent;
        const [monthName, year] = currentText.split(' ');
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                          'July', 'August', 'September', 'October', 'November', 'December'];
        
        let currentMonth = monthNames.indexOf(monthName);
        let currentYear = parseInt(year);
        
        if (e.target.id === 'prevMonth') {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
        } else {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
        }
        
        renderCalendar(currentYear, currentMonth);
    }

    // ===== NOTIFICATION FUNCTIONS =====
    function toggleNotificationsPanel() {
        elements.notificationsPanelMobile.classList.toggle('active');
        
        // Load notifications if panel is opening
        if (elements.notificationsPanelMobile.classList.contains('active') && notifications.length === 0) {
            loadNotifications();
        }
    }

    function markAllNotificationsAsRead() {
        notifications.forEach(notification => {
            notification.read = true;
        });
        
        renderNotifications();
        updateNotificationBadges();
        showToast('All notifications marked as read', 'success');
    }

    function markNotificationAsRead(notificationId) {
        const notification = notifications.find(n => n.id === notificationId);
        if (notification) {
            notification.read = true;
            renderNotifications();
            updateNotificationBadges();
        }
    }

    function updateNotificationBadges() {
        const unreadCount = notifications.filter(n => !n.read).length;
        const notificationBadge = document.getElementById('notificationsBadge');
        
        if (notificationBadge) {
            notificationBadge.textContent = unreadCount || '';
            notificationBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }
        
        // Update mobile badge
        const mobileBadge = elements.mobileNotifications?.querySelector('.notification-badge');
        if (mobileBadge) {
            mobileBadge.textContent = unreadCount || '';
            mobileBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }
    }

    // ===== SETTINGS FUNCTIONS =====
    function loadUserSettings() {
        // Load theme preference
        const savedTheme = localStorage.getItem('interconnect_theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        // Load other settings from localStorage
        const savedSettings = localStorage.getItem('interconnect_settings');
        if (savedSettings) {
            try {
                const settings = JSON.parse(savedSettings);
                // Apply settings to forms
                Object.keys(settings).forEach(key => {
                    const element = document.getElementById(key);
                    if (element) {
                        if (element.type === 'checkbox') {
                            element.checked = settings[key];
                        } else {
                            element.value = settings[key];
                        }
                    }
                });
            } catch (error) {
                console.error('Error loading settings:', error);
            }
        }
    }

    function switchSettingsTab(tabId) {
        // Update active tab
        document.querySelectorAll('.settings-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-tab') === tabId) {
                tab.classList.add('active');
            }
        });
        
        // Show corresponding panel
        document.querySelectorAll('.settings-panel').forEach(panel => {
            panel.classList.remove('active');
            if (panel.id === `${tabId}Panel`) {
                panel.classList.add('active');
            }
        });
    }

    // ===== HELPER FUNCTIONS =====
    function updateUI() {
        // Update stats with animation
        animateCounter(elements.connectionsCount, 0, 147, 2000);
        animateCounter(elements.eventsAttended, 0, 23, 1500);
        animateCounter(elements.mentorships, 0, 5, 1000);
        
        // Update welcome stats
        animateCounter(elements.networkGrowth, 0, 12, 1000);
        animateCounter(elements.profileViews, 0, 247, 1500);
        animateCounter(elements.connectionRequests, 0, 8, 800);
        animateCounter(elements.goalsProgress, 0, 75, 1800);
    }

    function animateCounter(element, start, end, duration) {
        if (!element) return;
        
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value + (element.id === 'networkGrowth' ? '%' : '');
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }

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

    function showToast(message, type = 'info') {
        if (!elements.toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="toast-icon">${getToastIcon(type)}</div>
            <div class="toast-content">
                <div class="toast-title">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>
        `;
        
        elements.toastContainer.appendChild(toast);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 5000);
    }

    function getToastIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || 'ℹ️';
    }

    function handleResize() {
        if (window.innerWidth > 1024) {
            // On desktop, ensure sidebar is visible
            elements.dashboardSidebar.classList.remove('active');
            elements.modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            // On mobile, close sidebar if open
            if (isSidebarOpen) {
                elements.dashboardSidebar.classList.remove('active');
                elements.modalOverlay.classList.remove('active');
                isSidebarOpen = false;
            }
        }
    }

    function handleQuickAction(e) {
        const action = e.currentTarget.id;
        
        switch(action) {
            case 'findConnectionsBtn':
                showToast('Opening connection suggestions...', 'info');
                // In a real app, this would navigate or open a modal
                break;
            case 'joinEventBtn':
                switchSection('events');
                showToast('Navigating to events...', 'info');
                break;
            case 'shareUpdateBtn':
                promptShareUpdate();
                break;
            case 'requestMentorBtn':
                showToast('Searching for available mentors...', 'info');
                break;
        }
    }

    function promptShareUpdate() {
        const update = prompt('What would you like to share with your network?');
        if (update) {
            // Simulate sharing
            showToast('Update shared successfully!', 'success');
            
            // Add to activity
            setTimeout(() => {
                const activityList = document.getElementById('activityList');
                if (activityList) {
                    const activityItem = document.createElement('div');
                    activityItem.className = 'activity-item';
                    activityItem.innerHTML = `
                        <div class="activity-avatar">
                            <img src="${currentUser?.avatar || 'https://ui-avatars.com/api/?name=User&background=4361ee&color=fff'}" alt="You">
                        </div>
                        <div class="activity-content">
                            <div class="activity-text">
                                <strong>You</strong> shared an update
                            </div>
                            <div class="activity-time">Just now</div>
                        </div>
                    `;
                    activityList.prepend(activityItem);
                }
            }, 500);
        }
    }

    function searchGroups() {
        const searchTerm = elements.groupSearch.value.toLowerCase();
        const groupCards = elements.groupsGrid.querySelectorAll('.group-card');
        
        groupCards.forEach(card => {
            const title = card.querySelector('.group-title').textContent.toLowerCase();
            const description = card.querySelector('.group-description').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    function filterEvents(tabType) {
        // Update active tab
        document.querySelectorAll('.events-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-tab') === tabType) {
                tab.classList.add('active');
            }
        });
        
        // Filter events based on tab type
        let filteredEvents = events;
        
        switch(tabType) {
            case 'upcoming':
                filteredEvents = events.filter(event => !event.registered);
                break;
            case 'registered':
                filteredEvents = events.filter(event => event.registered);
                break;
            case 'past':
                filteredEvents = events.filter(event => new Date(event.date) < new Date());
                break;
        }
        
        // Re-render events
        if (elements.eventsCards) {
            elements.eventsCards.innerHTML = '';
            filteredEvents.forEach(event => {
                const eventCard = document.createElement('div');
                eventCard.className = 'event-card';
                eventCard.innerHTML = `
                    <div class="event-header">
                        <div>
                            <h3 class="event-title">${event.title}</h3>
                            <span class="event-type">${event.type}</span>
                        </div>
                    </div>
                    <div class="event-details">
                        <div class="event-detail">
                            <span>📅</span>
                            <span>${formatDate(event.date)}</span>
                        </div>
                        <div class="event-detail">
                            <span>🕒</span>
                            <span>${event.time}</span>
                        </div>
                        <div class="event-detail">
                            <span>📍</span>
                            <span>${event.location}</span>
                        </div>
                    </div>
                    <p class="event-description">${event.description}</p>
                    <div class="event-actions">
                        <button class="btn-small ${event.registered ? 'btn-secondary' : 'btn-primary'}" 
                                onclick="toggleEventRegistration(${event.id})">
                            ${event.registered ? 'Registered' : 'Register Now'}
                        </button>
                    </div>
                `;
                elements.eventsCards.appendChild(eventCard);
            });
        }
    }

    function filterGroups(tabType) {
        // Update active tab
        document.querySelectorAll('.group-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-tab') === tabType) {
                tab.classList.add('active');
            }
        });
        
        // Filter groups based on tab type
        let filteredGroups = groups;
        
        switch(tabType) {
            case 'joined':
                filteredGroups = groups.filter(group => group.joined);
                break;
            case 'admin':
                filteredGroups = groups.filter(group => group.isAdmin);
                break;
            case 'pending':
                // Simulated pending groups
                filteredGroups = [
                    {
                        id: 4,
                        name: 'Digital Marketing Pros',
                        description: 'For digital marketing professionals.',
                        members: 1200,
                        discussions: 45,
                        isAdmin: false,
                        joined: false,
                        icon: '📱'
                    }
                ];
                break;
        }
        
        // Re-render groups
        if (elements.groupsGrid) {
            elements.groupsGrid.innerHTML = '';
            filteredGroups.forEach(group => {
                const groupCard = document.createElement('div');
                groupCard.className = 'group-card';
                groupCard.innerHTML = `
                    <div class="group-banner">
                        ${group.isAdmin ? '<span class="group-admin-badge">Admin</span>' : ''}
                        <div class="group-avatar">${group.icon}</div>
                    </div>
                    <div class="group-content">
                        <h3 class="group-title">${group.name}</h3>
                        <p class="group-description">${group.description}</p>
                        <div class="group-stats">
                            <span>👥 ${group.members.toLocaleString()} members</span>
                            <span>💬 ${group.discussions} discussions</span>
                        </div>
                        <div class="group-actions">
                            <button class="group-btn ${group.joined ? 'secondary' : 'primary'}" 
                                    onclick="toggleGroupMembership(${group.id})">
                                ${group.joined ? 'Leave Group' : tabType === 'pending' ? 'Accept Invite' : 'Join Group'}
                            </button>
                            <button class="group-btn secondary" onclick="viewGroup(${group.id})">
                                View
                            </button>
                        </div>
                    </div>
                `;
                elements.groupsGrid.appendChild(groupCard);
            });
        }
    }

    function filterResources(categoryType) {
        // Update active category
        document.querySelectorAll('.category').forEach(cat => {
            cat.classList.remove('active');
            if (cat.getAttribute('data-category') === categoryType) {
                cat.classList.add('active');
            }
        });
        
        // Filter resources
        let filteredResources = resources;
        
        if (categoryType !== 'all') {
            filteredResources = resources.filter(resource => resource.category === categoryType);
        }
        
        // Re-render resources
        if (elements.resourcesGrid) {
            elements.resourcesGrid.innerHTML = '';
            filteredResources.forEach(resource => {
                const resourceCard = document.createElement('div');
                resourceCard.className = 'resource-card';
                resourceCard.innerHTML = `
                    <div class="resource-thumbnail">${resource.icon}</div>
                    <div class="resource-content">
                        <span class="resource-category">${resource.category}</span>
                        <h3 class="resource-title">${resource.title}</h3>
                        <p class="resource-description">${resource.description}</p>
                        <div class="resource-meta">
                            <div class="resource-stats">
                                <span>⏱️ ${resource.length}</span>
                                <span>⬇️ ${resource.downloads.toLocaleString()}</span>
                            </div>
                            <button class="resource-btn" onclick="downloadResource(${resource.id})">
                                Download
                            </button>
                        </div>
                    </div>
                `;
                elements.resourcesGrid.appendChild(resourceCard);
            });
        }
    }

    function renderGroupRecommendations() {
        if (!elements.recommendationsList) return;
        
        // Simulated recommendations
        const recommendations = [
            {
                id: 1,
                name: 'Cloud Computing',
                members: 890,
                icon: '☁️'
            },
            {
                id: 2,
                name: 'Startup Founders',
                members: 540,
                icon: '💡'
            },
            {
                id: 3,
                name: 'UX/UI Designers',
                members: 1200,
                icon: '🎨'
            }
        ];
        
        elements.recommendationsList.innerHTML = '';
        
        recommendations.forEach(rec => {
            const recItem = document.createElement('div');
            recItem.className = 'recommendation-item';
            recItem.innerHTML = `
                <div class="recommendation-avatar">${rec.icon}</div>
                <div class="recommendation-info">
                    <div class="recommendation-title">${rec.name}</div>
                    <div class="recommendation-members">${rec.members.toLocaleString()} members</div>
                </div>
                <button class="join-btn" onclick="joinRecommendedGroup(${rec.id})">
                    Join
                </button>
            `;
            elements.recommendationsList.appendChild(recItem);
        });
    }

    function renderDownloads() {
        if (!elements.downloadList) return;
        
        // Simulated downloads
        const downloads = [
            {
                id: 1,
                name: 'Networking Guide.pdf',
                size: '2.4 MB',
                icon: '📄'
            },
            {
                id: 2,
                name: 'Event Calendar.ics',
                size: '15 KB',
                icon: '📅'
            },
            {
                id: 3,
                name: 'Resource Templates.zip',
                size: '8.7 MB',
                icon: '🗂️'
            }
        ];
        
        elements.downloadList.innerHTML = '';
        
        downloads.forEach(download => {
            const downloadItem = document.createElement('div');
            downloadItem.className = 'download-item';
            downloadItem.innerHTML = `
                <div class="download-icon">${download.icon}</div>
                <div class="download-info">
                    <div class="download-name">${download.name}</div>
                    <div class="download-meta">
                        <span>Size: ${download.size}</span>
                        <span>Last updated: 2 days ago</span>
                    </div>
                </div>
                <button class="download-btn" onclick="downloadFile(${download.id})">
                    Download
                </button>
            `;
            elements.downloadList.appendChild(downloadItem);
        });
    }

    function initializeAnimations() {
        // Add animation classes to elements as they come into view
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Observe all cards and sections
        document.querySelectorAll('.stat-card, .group-card, .event-card, .resource-card').forEach(el => {
            observer.observe(el);
        });
    }

    // ===== PUBLIC FUNCTIONS (exposed to window) =====
    window.toggleEventRegistration = function(eventId) {
        const event = events.find(e => e.id === eventId);
        if (event) {
            event.registered = !event.registered;
            renderEvents();
            showToast(
                event.registered 
                    ? `Registered for "${event.title}"` 
                    : `Unregistered from "${event.title}"`,
                event.registered ? 'success' : 'info'
            );
        }
    };

    window.toggleGroupMembership = function(groupId) {
        const group = groups.find(g => g.id === groupId);
        if (group) {
            group.joined = !group.joined;
            renderGroups();
            showToast(
                group.joined 
                    ? `Joined "${group.name}"` 
                    : `Left "${group.name}"`,
                group.joined ? 'success' : 'info'
            );
        }
    };

    window.downloadResource = function(resourceId) {
        const resource = resources.find(r => r.id === resourceId);
        if (resource) {
            showToast(`Downloading "${resource.title}"...`, 'info');
            // In a real app, this would trigger a file download
            resource.downloads++;
            renderResources();
        }
    };

    window.markNotificationAsRead = markNotificationAsRead;
    window.markConversationAsRead = function(conversationId) {
        const conversation = messages.find(c => c.id === conversationId);
        if (conversation) {
            conversation.unread = false;
            renderConversations();
        }
    };

    window.shareEvent = function(eventId) {
        const event = events.find(e => e.id === eventId);
        if (event) {
            if (navigator.share) {
                navigator.share({
                    title: event.title,
                    text: `Check out this event: ${event.description}`,
                    url: window.location.href
                });
            } else {
                showToast('Event link copied to clipboard!', 'success');
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(`${event.title} - ${window.location.href}`);
            }
        }
    };

    window.viewGroup = function(groupId) {
        const group = groups.find(g => g.id === groupId);
        if (group) {
            showToast(`Opening "${group.name}"...`, 'info');
            // In a real app, this would navigate to group page
        }
    };

    window.joinRecommendedGroup = function(groupId) {
        showToast('Request sent to join group', 'info');
        // In a real app, this would send a join request
    };

    window.downloadFile = function(fileId) {
        showToast('Download started...', 'info');
        // In a real app, this would trigger a file download
    };

    // ===== INITIALIZE DASHBOARD =====
    document.addEventListener('DOMContentLoaded', initializeDashboard);

    // Export initializeDashboard for global access
    window.initializeDashboard = initializeDashboard;

})();