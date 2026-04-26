// Vidyantra Application Logic - Architect Enhanced
const Storage = {
    get: (key, defaultVal) => JSON.parse(localStorage.getItem(key) || JSON.stringify(defaultVal)),
    set: (key, val) => localStorage.setItem(key, JSON.stringify(val)),
    updateUser: (data) => {
        const user = Storage.get('vidyantra_user', App.state.user);
        const updated = { ...user, ...data };
        Storage.set('vidyantra_user', updated);
        App.state.user = updated;
    }
};

const App = {
    state: {
        currentView: 'login',
        isLoggedIn: false,
        sessionStartTime: Date.now(),
        user: Storage.get('vidyantra_user', {
            name: "",
            email: "",
            level: "Undergraduate",
            learningHours: 0,
            lastLogin: Date.now(),
            scores: {},
            dailyQuizzes: [false, false, false, false, false, false],
            examHistory: []
        }),
        syllabus: [
            "Introduction and Historical Context",
            "Foundational Principles and Mathematical Models",
            "Real-world Applications and Case Studies",
            "Advanced Optimization Techniques",
            "Ethical Considerations and Future Trends",
            "Final Review and Comprehensive Summary"
        ],
        quizData: {
            1: [
                { q: "What is the primary goal of Artificial Intelligence?", a: ["To create machines that mimic human thinking", "To build faster computers", "To replace human workers", "To store data efficiently"], correct: 0, domain: "AI Core", explanation: "AI aims to create systems that can perform tasks that typically require human intelligence, such as reasoning and learning." },
                { q: "Who is often considered the father of AI?", a: ["Bill Gates", "Alan Turing", "Elon Musk", "Steve Jobs"], correct: 1, domain: "History", explanation: "Alan Turing's work on computability and the Turing Test laid the foundation for AI research." }
            ],
            2: [
                { q: "Which evaluation metric is best suited for a highly imbalanced classification dataset?", a: ["Accuracy", "F1-Score", "Mean Squared Error", "R-Squared"], correct: 1, domain: "Data Science", explanation: "Accuracy can be misleading for imbalanced data. F1-Score combines Precision and Recall, providing a better measure of incorrectly classified cases." },
                { q: "In Gradient Descent, what happens if the learning rate is too high?", a: ["Convergence is faster", "It may oscillate or diverge", "It always finds the global minimum", "The model underfits"], correct: 1, domain: "Data Science", explanation: "A high learning rate can cause the optimizer to overshoot the minimum, leading to oscillation or even divergence from the solution." }
            ],
            3: [
                { q: "Which design pattern is used to provide a single point of access to a global instance?", a: ["Factory", "Observer", "Singleton", "Adapter"], correct: 2, domain: "Software Engineering", explanation: "The Singleton pattern ensures a class has only one instance and provides a global point of access to it." },
                { q: "What is the primary benefit of Microservices over Monolithic architecture?", a: ["Simpler deployment", "Easier debugging", "Independent scalability", "Lower resource usage"], correct: 2, domain: "Software Engineering", explanation: "Microservices allow individual components of an application to be scaled, updated, and deployed independently." }
            ],
            4: [
                { q: "In OS, what is 'Thrashing'?", a: ["High CPU utilization", "Frequent page faults causing low CPU utilization", "Disk fragmentation", "Memory leak"], correct: 1, domain: "Computer Science", explanation: "Thrashing occurs when the OS spends more time swapping pages in and out of memory than executing actual instructions." },
                { q: "What is the primary purpose of Dropout in a Neural Network?", a: ["Reduce training time", "Increase model complexity", "Prevent overfitting", "Initialize weights"], correct: 2, domain: "Data Science", explanation: "Dropout randomly ignores neurons during training to prevent overfitting." }
            ],
            5: [
                { q: "What does the Second Law of Thermodynamics state about entropy in an isolated system?", a: ["Always decreases", "Remains constant", "Never decreases", "Becomes zero"], correct: 2, domain: "Engineering", explanation: "The Second Law states that entropy in an isolated system can only remain constant or increase over time." },
                { q: "Which component is used to store electrical energy in an electric field?", a: ["Resistor", "Inductor", "Capacitor", "Transistor"], correct: 2, domain: "Engineering", explanation: "Capacitors store energy in an electric field between two conductive plates." }
            ],
            6: [
                { q: "What is the time complexity of searching for an element in a balanced Binary Search Tree?", a: ["O(n)", "O(1)", "O(log n)", "O(n log n)"], correct: 2, domain: "Computer Science", explanation: "In a balanced BST, each comparison eliminates half of the remaining nodes, resulting in logarithmic time complexity." },
                { q: "Which protocol is used to map an IP address to a physical MAC address?", a: ["DNS", "DHCP", "ARP", "HTTP"], correct: 2, domain: "Computer Science", explanation: "ARP (Address Resolution Protocol) maps IP addresses to MAC addresses at the Link Layer." }
            ]
        },
        courses: Storage.get('vidyantra_courses', [
            { id: 1, title: "Applied Data Science", category: "Computing", progress: 0, icon: "database", color: "#4f46e5", lessons: 12, videoId: "9f-GarcDY58" },
            { id: 2, title: "Modern Web Architecture", category: "Software", progress: 0, icon: "code", color: "#06b6d4", lessons: 8, videoId: "fXp-Q_Aka_A" },
            { id: 3, title: "Linear Algebra for ML", category: "Mathematics", progress: 0, icon: "square-root-variable", color: "#8b5cf6", lessons: 15, videoId: "fNk_zzaMoSs" },
            { id: 4, title: "Distributed Systems", category: "Engineering", progress: 0, icon: "network-wired", color: "#f59e0b", lessons: 10, videoId: "Y6Ev8G6guFk" },
            { id: 5, title: "Strategic Management", category: "Business", progress: 0, icon: "briefcase", color: "#10b981", lessons: 6, videoId: "p_6B6h0mXkI" }
        ])
    },

    init() {
        console.log("Vidyantra Architect Version Final-v2 Initialized");
        this.startSessionTracker();
        this.bindEvents();
        this.renderView();
    },

    startSessionTracker() {
        setInterval(() => {
            if (this.state.isLoggedIn) {
                const now = Date.now();
                const diffHours = (now - this.state.sessionStartTime) / (1000 * 60 * 60);
                this.state.sessionStartTime = now; // Reset for next tick
                this.state.user.learningHours = parseFloat((this.state.user.learningHours + diffHours).toFixed(2));
                Storage.set('vidyantra_user', this.state.user);
                
                // If we are on dashboard, update the hours display dynamically
                if (this.state.currentView === 'dashboard') {
                    const hoursVal = document.querySelector('.stat-card:nth-child(3) .stat-value');
                    if (hoursVal) hoursVal.textContent = this.state.user.learningHours + 'h';
                }
            }
        }, 30000); // Update every 30 seconds
    },

    bindEvents() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const view = e.currentTarget.getAttribute('data-view');
                if (view) {
                    this.setView(view);
                }
            });
        });
    },

    togglePasswordVisibility(inputId, icon) {
        const input = document.getElementById(inputId);
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.replace('fa-eye', 'fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.replace('fa-eye-slash', 'fa-eye');
        }
    },

    setView(view) {
        this.state.currentView = view;
        const sidebar = document.querySelector('.sidebar');
        
        if (view === 'login' || view === 'register') {
            sidebar.style.display = 'none';
            document.querySelector('.user-profile').style.display = 'none';
        } else {
            sidebar.style.display = 'flex'; // CSS handles mobile vs desktop layout
            document.querySelector('.user-profile').style.display = 'flex';
            // Update header name dynamically
            const nameEl = document.getElementById('user-name-display');
            const initialsEl = document.getElementById('user-avatar-initials');
            if (nameEl && this.state.user.name) {
                nameEl.textContent = this.state.user.name;
                if (initialsEl) {
                    initialsEl.textContent = this.state.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
                }
            }
        }

        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        const activeItem = document.querySelector(`[data-view="${view}"]`);
        if (activeItem) activeItem.classList.add('active');
        
        this.renderView();
    },

    renderView() {
        const container = document.getElementById('app-view');
        container.style.opacity = '1'; // Immediate transition for reliability
        
        switch(this.state.currentView) {
            case 'login':
                this.renderLogin(container);
                break;
            case 'subjects':
                this.renderSubjectSelection(container);
                break;
            case 'dashboard':
                this.renderDashboard(container);
                break;
            case 'courses':
                this.renderCourses(container);
                break;
            case 'lesson':
                this.renderLesson(container);
                break;
            case 'quizzes':
                this.renderQuizzes(container);
                break;
            case 'analytics':
                this.renderAnalytics(container);
                break;
            case 'register':
                this.renderRegister(container);
                break;
            case 'settings':
                this.renderSettings(container);
                break;
            case 'profile':
                this.renderProfile(container);
                break;
            default:
                container.innerHTML = `<h1>${this.state.currentView.charAt(0).toUpperCase() + this.state.currentView.slice(1)}</h1><p>Work in progress...</p>`;
        }
    },

    renderLogin(container) {
        // Hide sidebar for login
        document.querySelector('.sidebar').style.display = 'none';
        container.innerHTML = `
            <div class="auth-page auth-login">
                <div class="auth-container">
                    <div class="auth-info">
                        <h1>Master Your Future with Vidyantra</h1>
                        <p>The next generation of adaptive learning. Personalize your education, track your progress, and achieve your academic goals with AI-powered insights.</p>
                        
                        <div class="auth-features">
                            <div class="auth-feature-item">
                                <i class="fas fa-brain"></i>
                                <div>
                                    <h4>Adaptive Pathing</h4>
                                    <span>Content tailored to your pace.</span>
                                </div>
                            </div>
                            <div class="auth-feature-item">
                                <i class="fas fa-chart-line"></i>
                                <div>
                                    <h4>Real-time Analytics</h4>
                                    <span>Track your growth instantly.</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="auth-form-side">
                        <div class="auth-form-card">
                            <div class="auth-header">
                                <div class="logo">
                                    <i class="fas fa-brain"></i>
                                    <span>Vidyantra</span>
                                </div>
                                <h2>Welcome Back</h2>
                                <p>Sign in to continue your journey.</p>
                            </div>
                            
                            <div class="input-group">
                                <label for="login-email">Email Address</label>
                                <input type="email" id="login-email" placeholder="Enter your email" class="input-field" autocomplete="off">
                            </div>
                            
                            <div class="input-group">
                                <label for="login-password">Password</label>
                                <div class="password-wrapper">
                                    <input type="password" id="login-password" placeholder="Enter your password" class="input-field" autocomplete="off">
                                    <i class="fas fa-eye password-toggle" onclick="App.togglePasswordVisibility('login-password', this)"></i>
                                </div>
                                <a href="javascript:void(0)" class="forgot-password" onclick="App.handleForgotPassword()">Forgot Password?</a>
                            </div>
                            
                            <button class="btn btn-primary auth-btn" onclick="App.handleLogin()">
                                <span>Sign In</span>
                                <i class="fas fa-arrow-right"></i>
                            </button>
                            
                            <div class="auth-footer">
                                Don't have an account? <a href="javascript:void(0)" onclick="App.setView('register')">Create Account</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    handleLogin() {
        const email = document.getElementById('login-email')?.value;
        const password = document.getElementById('login-password')?.value;
        
        // Dummy Credentials for testing
        const dummyUser = {
            email: 'student@vidyantra.com',
            password: 'password123',
            name: 'Ajay Kumar'
        };

        if (email === dummyUser.email && password === dummyUser.password) {
            this.state.isLoggedIn = true;
            this.state.user.email = email;
            this.state.user.name = dummyUser.name;
            Storage.set('vidyantra_user', this.state.user);
            this.setView('subjects');
        } else if (!email || !password) {
            alert("Please enter both email and password.");
        } else {
            alert("Invalid credentials. Please use:\nEmail: student@vidyantra.com\nPassword: password123");
        }
        document.querySelector('.sidebar').style.display = 'flex';
    },

    handleForgotPassword() {
        const email = document.getElementById('login-email')?.value;
        if (!email) {
            alert("Please enter your email address first.");
            return;
        }
        
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.innerHTML = `
            <div class="modal glass-card" style="max-width: 450px; text-align: center; padding: 3rem; border-color: var(--primary);">
                <div class="modal-header" style="justify-content: flex-end; margin-bottom: 0;">
                    <i class="fas fa-times close-btn" onclick="Components.closeModal()"></i>
                </div>
                <div style="margin-bottom: 2rem;">
                    <div style="width: 80px; height: 80px; background: rgba(79, 70, 229, 0.1); color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; font-size: 2rem;">
                        <i class="fas fa-paper-plane"></i>
                    </div>
                    <h2 style="font-size: 1.75rem; margin-bottom: 1rem;">Reset Link Sent!</h2>
                    <p style="color: var(--text-muted); line-height: 1.6;">A secure password reset link has been dispatched to:<br><strong style="color: white; display: block; margin-top: 0.5rem;">${email}</strong></p>
                </div>
                <button class="btn btn-primary" style="width: 100%; justify-content: center; padding: 1rem;" onclick="Components.closeModal()">Got it, thanks!</button>
                <p style="margin-top: 1.5rem; font-size: 0.85rem; color: var(--text-muted);">Didn't receive it? Check your spam folder.</p>
            </div>
        `;
        document.body.appendChild(overlay);
    },

    renderRegister(container) {
        document.querySelector('.sidebar').style.display = 'none';
        container.innerHTML = `
            <div class="auth-page auth-register">
                <div class="auth-container">
                    <div class="auth-info">
                        <h1>Join the Learning Revolution</h1>
                        <p>Unlock your full potential with Vidyantra's intelligent ecosystem. Connect, learn, and grow with students worldwide.</p>
                        
                        <div class="auth-features">
                            <div class="auth-feature-item">
                                <i class="fas fa-rocket"></i>
                                <div>
                                    <h4>Fast-track Success</h4>
                                    <span>Efficiency optimized learning.</span>
                                </div>
                            </div>
                            <div class="auth-feature-item">
                                <i class="fas fa-users"></i>
                                <div>
                                    <h4>Global Community</h4>
                                    <span>Collaborate with peers.</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="auth-form-side">
                        <div class="auth-form-card">
                            <div class="auth-header">
                                <div class="logo">
                                    <i class="fas fa-brain"></i>
                                    <span>Vidyantra</span>
                                </div>
                                <h2>Join Vidyantra</h2>
                                <p>Start your personalized journey today.</p>
                            </div>
                            
                            <div class="input-group">
                                <label for="reg-name">Full Name</label>
                                <input type="text" id="reg-name" placeholder="Enter your full name" class="input-field" autocomplete="off">
                            </div>
                            
                            <div class="input-group">
                                <label for="reg-email">Email Address</label>
                                <input type="email" id="reg-email" placeholder="Enter your email" class="input-field" autocomplete="off">
                            </div>
                            
                            <div class="input-group">
                                <label for="reg-password">Password</label>
                                <div class="password-wrapper">
                                    <input type="password" id="reg-password" placeholder="Enter your password" class="input-field" autocomplete="off">
                                    <i class="fas fa-eye password-toggle" onclick="App.togglePasswordVisibility('reg-password', this)"></i>
                                </div>
                            </div>
                            
                            <button class="btn btn-primary auth-btn" onclick="App.handleRegister()">
                                <span>Create Account</span>
                                <i class="fas fa-user-plus"></i>
                            </button>
                            
                            <div class="auth-footer">
                                Already have an account? <a href="javascript:void(0)" onclick="App.setView('login')">Sign In</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    handleRegister() {
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        if (!name || !email || !password) {
            alert("Please fill all fields.");
            return;
        }

        // Mock registration logic (Laravel backend simulation)
        const newUser = {
            name: name,
            email: email,
            level: "Undergraduate",
            learningHours: 0,
            lastLogin: Date.now(),
            scores: {},
            dailyQuizzes: [false, false, false, false, false, false]
        };

        Storage.set('vidyantra_user', newUser);
        this.state.user = newUser;
        this.state.isLoggedIn = true;
        this.setView('subjects');
        alert("Registration successful! Welcome to Vidyantra.");
    },

    handleLogout() {
        this.state.isLoggedIn = false;
        this.state.user = {
            name: "",
            email: "",
            level: "Undergraduate",
            learningHours: 0,
            lastLogin: Date.now(),
            scores: {},
            dailyQuizzes: [false, false, false, false, false, false]
        };
        localStorage.removeItem('vidyantra_user');
        localStorage.removeItem('vidyantra_courses');
        this.setView('login');
    },

    renderSubjectSelection(container) {
        container.innerHTML = `
            <div style="max-width: 900px; margin: 0 auto; text-align: center;">
                <h1 style="margin-bottom: 1rem;">Select Your Academic Level</h1>
                <p style="color: var(--text-muted); margin-bottom: 3rem;">We'll personalize your learning path based on your current studies.</p>
                
                <div class="grid" style="grid-template-columns: repeat(3, 1fr);">
                    <div class="glass-card" style="padding: 2.5rem; cursor: pointer;" onclick="App.selectLevel('Intermediate')">
                        <i class="fas fa-school" style="font-size: 2.5rem; color: var(--secondary); margin-bottom: 1.5rem;"></i>
                        <h3>Intermediate</h3>
                        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem;">High school & foundation courses.</p>
                    </div>
                    <div class="glass-card" style="padding: 2.5rem; cursor: pointer; border-color: var(--primary);" onclick="App.selectLevel('Undergraduate')">
                        <i class="fas fa-university" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 1.5rem;"></i>
                        <h3>Undergraduate</h3>
                        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem;">Degree programs & core subjects.</p>
                    </div>
                    <div class="glass-card" style="padding: 2.5rem; cursor: pointer;" onclick="App.selectLevel('Advanced')">
                        <i class="fas fa-user-graduate" style="font-size: 2.5rem; color: var(--accent); margin-bottom: 1.5rem;"></i>
                        <h3>Advanced</h3>
                        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem;">Post-grad & research level.</p>
                    </div>
                </div>
            </div>
        `;
    },

    selectLevel(level) {
        this.state.user.level = level;
        this.setView('dashboard');
    },

    renderDashboard(container) {
        // Dynamic Metrics Calculation
        const activeCourses = this.state.courses.filter(c => c.progress > 0).length;
        const scores = Object.values(this.state.user.scores);
        const avgScore = scores.length > 0 
            ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) 
            : 0;
        
        // Retention calculation (mock logic: daily progress + avg score)
        const dailyProgress = (this.state.user.dailyQuizzes.filter(q => q).length / 6) * 100;
        const retentionRate = Math.round((avgScore * 0.6) + (dailyProgress * 0.4)) || 0;

        container.innerHTML = `
            <section class="welcome-section">
                <h1>Welcome back, ${this.state.user.name} 👋</h1>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Your adaptive learning path is updated. You're doing great!</p>
            </section>

            <div class="stats-container">
                <div class="glass-card stat-card">
                    <div class="stat-label">Average Score</div>
                    <div class="stat-value">${avgScore > 0 ? avgScore + '%' : 'N/A'}</div>
                    <div style="color: ${avgScore > 0 ? 'var(--success)' : 'var(--text-muted)'}; font-size: 0.8rem; margin-top: 0.5rem;">
                        <i class="fas fa-${avgScore > 0 ? 'arrow-up' : 'info-circle'}"></i> 
                        ${avgScore > 0 ? 'Dynamic Update' : 'No quizzes taken'}
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-label">Courses Active</div>
                    <div class="stat-value">${activeCourses}</div>
                    <div style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.5rem;">
                        ${activeCourses > 0 ? 'In progress' : 'No active courses'}
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-label">Learning Hours</div>
                    <div class="stat-value">${this.state.user.learningHours}h</div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-label">Retention Rate</div>
                    <div class="stat-value">${retentionRate}%</div>
                </div>
            </div>

            <section>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h2>Adaptive Recommendations</h2>
                    <span style="color: var(--primary); cursor: pointer; font-weight: 500;">View All</span>
                </div>
                <div class="grid">
                    ${(!this.state.user.scores['last_quiz']) ? `
                        <div class="glass-card" style="padding: 1.5rem; display: flex; gap: 1.5rem; align-items: center;">
                            <div style="width: 60px; height: 60px; background: rgba(79, 70, 229, 0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--primary); font-size: 1.5rem;">
                                <i class="fas fa-graduation-cap"></i>
                            </div>
                            <div>
                                <h3 style="margin-bottom: 0.25rem;">Start Your Journey</h3>
                                <p style="font-size: 0.875rem; color: var(--text-muted);">Complete your first quiz to get personalized recommendations.</p>
                                <button class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.8rem; margin-top: 0.75rem;" onclick="App.setView('courses')">Explore Courses</button>
                            </div>
                        </div>
                    ` : (this.state.user.scores['last_quiz'] < 70) ? `
                        <div class="glass-card" style="padding: 1.5rem; display: flex; gap: 1.5rem; align-items: center; border-left: 4px solid var(--warning);">
                            <div style="width: 60px; height: 60px; background: rgba(245, 158, 11, 0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--warning); font-size: 1.5rem;">
                                <i class="fas fa-redo"></i>
                            </div>
                            <div>
                                <h3 style="margin-bottom: 0.25rem;">Revision Required</h3>
                                <p style="font-size: 0.875rem; color: var(--text-muted);">Your last score was ${this.state.user.scores['last_quiz']}%. Let's review <b>Fundamental Statistics</b>.</p>
                                <button class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.8rem; margin-top: 0.75rem;" onclick="App.setView('lesson')">Start Review</button>
                            </div>
                        </div>
                    ` : `
                        <div class="glass-card" style="padding: 1.5rem; display: flex; gap: 1.5rem; align-items: center; border-left: 4px solid var(--success);">
                            <div style="width: 60px; height: 60px; background: rgba(16, 185, 129, 0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--success); font-size: 1.5rem;">
                                <i class="fas fa-rocket"></i>
                            </div>
                            <div>
                                <h3 style="margin-bottom: 0.25rem;">Advanced Topic Unlocked</h3>
                                <p style="font-size: 0.875rem; color: var(--text-muted);">Mastery achieved! Ready for <b>Deep Learning Foundations</b>?</p>
                                <button class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.8rem; margin-top: 0.75rem;" onclick="App.setView('lesson')">Explore Now</button>
                            </div>
                        </div>
                    `}
                    <div class="glass-card" style="padding: 1.5rem; display: flex; gap: 1.5rem; align-items: center;">
                        <div style="width: 60px; height: 60px; background: rgba(6, 182, 212, 0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--secondary); font-size: 1.5rem;">
                            <i class="fas fa-network-wired"></i>
                        </div>
                        <div>
                            <h3 style="margin-bottom: 0.25rem;">Practice: OS Scheduling</h3>
                            <p style="font-size: 0.875rem; color: var(--text-muted);">Improve your systems architecture score.</p>
                            <button class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.8rem; margin-top: 0.75rem;" onclick="App.setView('quizzes')">Take Quiz</button>
                        </div>
                    </div>
                </div>
            </section>

            <section style="margin-top: 3rem;">
                <h2>My Progress</h2>
                <div class="glass-card" style="padding: 2rem;">
                    <div style="height: 200px; display: flex; align-items: flex-end; gap: 1rem; justify-content: space-around;">
                        ${[40, 65, 55, 80, 95, 70, 85].map(h => `<div style="width: 30px; height: ${h}%; background: linear-gradient(to top, var(--primary), var(--secondary)); border-radius: 6px 6px 0 0; position: relative;">
                            <div style="position: absolute; top: -25px; left: 50%; transform: translateX(-50%); font-size: 0.7rem; color: var(--text-muted);">${h}%</div>
                        </div>`).join('')}
                    </div>
                    <div style="display: flex; justify-content: space-around; margin-top: 1rem; color: var(--text-muted); font-size: 0.8rem;">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>
            </section>
        `;

        // Sync Header Profile
        const headerName = document.querySelector('.user-profile span');
        const headerAvatar = document.querySelector('.user-profile .avatar');
        if (headerName) headerName.textContent = this.state.user.name;
        if (headerAvatar) headerAvatar.textContent = this.state.user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    },

    renderSettings(container) {
        container.innerHTML = `
            <h1>Profile Settings</h1>
            <p style="color: var(--text-muted); margin-bottom: 2rem;">Manage your account information and preferences.</p>
            
            <div class="glass-card" style="max-width: 600px; padding: 3rem;">
                <div style="display: flex; align-items: center; gap: 2rem; margin-bottom: 3rem;">
                    <div class="avatar" style="width: 80px; height: 80px; font-size: 2rem;">${this.state.user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)}</div>
                    <div>
                        <button class="btn glass" style="font-size: 0.8rem;">Change Avatar</button>
                    </div>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.5rem;">FULL NAME</label>
                    <input type="text" id="edit-name" value="${this.state.user.name}" class="glass" style="width: 100%; padding: 0.75rem; border-radius: 8px; color: white; border: 1px solid var(--glass-border);">
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.5rem;">EMAIL ADDRESS</label>
                    <input type="email" id="edit-email" value="${this.state.user.email || ''}" class="glass" style="width: 100%; padding: 0.75rem; border-radius: 8px; color: white; border: 1px solid var(--glass-border);">
                </div>

                <div style="margin-bottom: 2.5rem;">
                    <label style="display: block; font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.5rem;">ACADEMIC LEVEL</label>
                    <select id="edit-level" class="glass" style="width: 100%; padding: 0.75rem; border-radius: 8px; color: white; border: 1px solid var(--glass-border); background: transparent;">
                        <option value="Intermediate" ${this.state.user.level === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
                        <option value="Undergraduate" ${this.state.user.level === 'Undergraduate' ? 'selected' : ''}>Undergraduate</option>
                        <option value="Advanced" ${this.state.user.level === 'Advanced' ? 'selected' : ''}>Advanced</option>
                    </select>
                </div>

                <div style="display: flex; gap: 1rem;">
                    <button class="btn btn-primary" style="padding: 0.8rem 2rem;" onclick="App.updateProfile()">Save Changes</button>
                    <button class="btn glass" onclick="App.setView('dashboard')">Cancel</button>
                </div>
            </div>
        `;
    },

    updateProfile() {
        const name = document.getElementById('edit-name').value;
        const email = document.getElementById('edit-email').value;
        const level = document.getElementById('edit-level').value;

        if (!name || !email) {
            alert("Name and Email are required.");
            return;
        }

        Storage.updateUser({
            name: name,
            email: email,
            level: level
        });

        alert("Profile updated successfully!");
        this.setView('dashboard');
    },

    renderCourses(container) {
        container.innerHTML = `
            <section>
                <h1>My Courses</h1>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Continue where you left off or start something new.</p>
                <div class="grid">
                    ${this.state.courses.map(course => `
                        <div class="glass-card" style="padding: 1.5rem;">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem;">
                                <div style="width: 48px; height: 48px; border-radius: 12px; background: ${course.color}22; color: ${course.color}; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
                                    <i class="fas fa-${course.icon}"></i>
                                </div>
                                <span style="font-size: 0.75rem; background: var(--glass); padding: 0.25rem 0.5rem; border-radius: 4px;">${course.category}</span>
                            </div>
                            <h3 style="margin-bottom: 1rem;">${course.title}</h3>
                            <div style="margin-bottom: 1.5rem;">
                                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 1rem; color: var(--text-muted);">
                                    <span>${course.lessons} Lessons</span>
                                    <span>${course.progress}% Done</span>
                                </div>
                                <div style="width: 100%; height: 6px; background: var(--glass); border-radius: 3px; overflow: hidden; margin-bottom: 1.5rem;">
                                    <div style="width: ${course.progress}%; height: 100%; background: ${course.color};"></div>
                                </div>
                            </div>
                            <button class="btn btn-primary" style="width: 100%; justify-content: center;" onclick="App.viewCourse(${course.id})">Continue Learning</button>
                        </div>
                    `).join('')}
                    <div class="glass-card" style="border: 2px dashed var(--glass-border); background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; cursor: pointer;">
                        <i class="fas fa-plus" style="font-size: 2rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                        <p style="color: var(--text-muted);">Explore More Courses</p>
                    </div>
                </div>
            </section>
        `;
    },

    viewCourse(id) {
        this.state.currentCourse = id;
        const course = this.state.courses.find(c => c.id === id);
        if (course && course.progress === 0) {
            course.progress = 5; // Start the course
            Storage.set('vidyantra_courses', this.state.courses);
        }
        this.setView('lesson');
    },

    renderLesson(container) {
        const course = this.state.courses.find(c => c.id === this.state.currentCourse) || this.state.courses[0];
        const syllabus = this.state.syllabus;

        container.innerHTML = `
            <div style="display: flex; gap: 2rem;">
                <div style="flex: 2;">
                    <!-- Dynamic Course Video (YouTube Embed) -->
                    <div class="glass-card" style="aspect-ratio: 16/9; background: #000; border-radius: 20px; overflow: hidden; position: relative; margin-bottom: 2rem;">
                        <iframe 
                            width="100%" 
                            height="100%" 
                            src="https://www.youtube.com/embed/${course.videoId}" 
                            title="${course.title} Lecture" 
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            referrerpolicy="strict-origin-when-cross-origin" 
                            allowfullscreen
                            style="border: none;">
                        </iframe>
                    </div>
                    <h1>${course.title}: Comprehensive Guide</h1>
                    <p style="color: var(--text-muted); margin-bottom: 2rem;">Explore the depths of ${course.title} through our structured curriculum designed for ${this.state.user.level} students.</p>
                    
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <button class="btn btn-primary" onclick="Components.showFlashcards()"><i class="fas fa-clone"></i> Flashcards</button>
                        <button class="btn glass" onclick="Components.showMindMap()"><i class="fas fa-project-diagram"></i> Mind Map</button>
                        <button class="btn glass" id="summary-gen-btn" onclick="Components.generateSummary()"><i class="fas fa-magic"></i> Generate Summary</button>
                        <button class="btn glass" style="background: rgba(16, 185, 129, 0.1); border-color: var(--success); color: var(--success);" onclick="App.setView('quizzes')">
                            <i class="fas fa-vial"></i> Take Assessment
                        </button>
                    </div>
                </div>
                <div style="flex: 1;">
                    <h2>Course Syllabus</h2>
                    <div class="glass-card" style="padding: 1rem;">
                        ${syllabus.map((topic, i) => `
                            <div style="padding: 1rem; border-radius: 12px; background: ${i === 0 ? 'rgba(79, 70, 229, 0.1)' : 'transparent'}; margin-bottom: 0.5rem; cursor: pointer; display: flex; align-items: center; gap: 1rem;">
                                <i class="fas ${i === 0 ? 'fa-play' : 'fa-lock'}" style="color: ${i === 0 ? 'var(--primary)' : 'var(--text-muted)'};"></i>
                                <div>
                                    <div style="font-weight: 500; font-size: 0.9rem;">${i+1}. ${topic}</div>
                                    <div style="font-size: 0.75rem; color: var(--text-muted);">Dur: 6:00 mins</div>
                                </div>
                            </div>
                        `).join('')}
                        <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--glass-border);">
                            <button class="btn btn-primary" style="width: 100%; justify-content: center; background: linear-gradient(to right, var(--primary), var(--secondary));" onclick="App.setView('quizzes')">
                                <i class="fas fa-arrow-right" style="margin-right: 0.5rem;"></i> Proceed to Assessment
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderQuizzes(container) {
        const dailyQuizzes = this.state.user.dailyQuizzes;
        const dailyCompletedCount = dailyQuizzes.filter(q => q).length;
        const isReviewMode = dailyQuizzes.every(q => q === true);
        const currentActiveDay = dailyQuizzes.indexOf(false); // First day not completed

        container.innerHTML = `
            <h1>Assessments</h1>
            <p style="color: var(--text-muted); margin-bottom: 2rem;">Test your knowledge and get personalized recommendations.</p>
            
            <div style="margin-bottom: 4rem;">
                <h2 style="margin-bottom: 1.5rem;">Daily Progress (${dailyCompletedCount}/6) ${isReviewMode ? '<span style="font-size: 0.9rem; color: var(--success); background: rgba(16, 185, 129, 0.1); padding: 0.2rem 0.6rem; border-radius: 4px; margin-left: 1rem;">Review Mode Active</span>' : ''}</h2>
                <div style="display: flex; gap: 1rem;">
                    ${dailyQuizzes.map((done, i) => {
                        let status = 'locked';
                        let icon = 'fa-lock';
                        let color = 'var(--text-muted)';
                        let cursor = 'not-allowed';
                        let onClick = '';
                        let opacity = '0.5';

                        if (isReviewMode) {
                            status = 'review';
                            icon = 'fa-redo';
                            color = 'var(--primary)';
                            cursor = 'pointer';
                            onClick = `onclick="App.startQuiz(5, 'Daily', ${i + 1})"`;
                            opacity = '1';
                        } else if (i === currentActiveDay) {
                            status = 'active';
                            icon = 'fa-play-circle';
                            color = 'var(--primary)';
                            cursor = 'pointer';
                            onClick = `onclick="App.startQuiz(5, 'Daily', ${i + 1})"`;
                            opacity = '1';
                        } else if (done) {
                            status = 'completed';
                            icon = 'fa-check-circle';
                            color = 'var(--success)';
                            opacity = '0.7';
                        }

                        return `
                            <div class="glass-card quiz-day-card ${status}" 
                                style="flex: 1; padding: 1.5rem 1rem; text-align: center; cursor: ${cursor}; opacity: ${opacity}; border: 2px solid ${status === 'active' ? 'var(--primary)' : 'var(--glass-border)'}; display: flex; flex-direction: column; align-items: center;"
                                ${onClick}>
                                <i class="fas ${icon}" style="color: ${color}; font-size: 1.5rem; margin-bottom: 0.75rem;"></i>
                                <div style="font-size: 0.8rem; font-weight: 600;">Day ${i+1}</div>
                                <div style="font-size: 0.6rem; color: var(--text-muted); margin-top: 0.5rem; text-overflow: ellipsis; white-space: nowrap; overflow: hidden; max-width: 100%;" title="${this.state.syllabus[i]}">${this.state.syllabus[i]}</div>
                                ${status === 'active' || status === 'review' ? `<button class="btn btn-primary" style="padding: 0.3rem 0.8rem; font-size: 0.7rem; margin-top: 1rem; pointer-events: none;">Start</button>` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="grid">
                <!-- Topic Quiz -->
                <div class="glass-card" style="padding: 2rem; text-align: center; opacity: ${isReviewMode ? 1 : 0.6}">
                    <i class="fas fa-clock" style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;"></i>
                    <h3>Topic Quiz</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1.5rem;">20 Questions • 15 Minutes</p>
                    ${isReviewMode ? 
                        `<button class="btn btn-primary" onclick="App.startQuiz(20, 'Topic')">Start Quiz</button>` : 
                        `<button class="btn glass" disabled><i class="fas fa-lock"></i> Locked</button>`
                    }
                </div>

                <!-- Formative Assessment -->
                <div class="glass-card" style="padding: 2rem; text-align: center; opacity: ${isReviewMode ? 1 : 0.6}">
                    <i class="fas fa-brain" style="font-size: 3rem; color: var(--accent); margin-bottom: 1rem;"></i>
                    <h3>Formative Assessment</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1.5rem;">50 Questions • 40 Minutes</p>
                    ${isReviewMode ? 
                        `<button class="btn btn-primary" onclick="App.startQuiz(50, 'Formative')">Start Exam</button>` : 
                        `<button class="btn glass" disabled><i class="fas fa-lock"></i> Locked</button>`
                    }
                </div>

                <!-- Weekly Assessment -->
                <div class="glass-card" style="padding: 2rem; text-align: center; opacity: ${isReviewMode ? 1 : 0.6}">
                    <i class="fas fa-calendar-check" style="font-size: 3rem; color: var(--secondary); margin-bottom: 1rem;"></i>
                    <h3>Weekly Assessment</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1.5rem;">60 Questions • 50 Minutes</p>
                    ${isReviewMode ? 
                        `<button class="btn btn-primary" onclick="App.startQuiz(60, 'Weekly')">Start Exam</button>` : 
                        `<button class="btn glass" disabled><i class="fas fa-lock"></i> Locked</button>`
                    }
                </div>

                <!-- Mock Exam -->
                <div class="glass-card" style="padding: 2rem; text-align: center; opacity: ${isReviewMode ? 1 : 0.6}">
                    <i class="fas fa-graduation-cap" style="font-size: 3rem; color: #f59e0b; margin-bottom: 1rem;"></i>
                    <h3>Mock Exam</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1.5rem;">80 Questions • 60 Minutes</p>
                    ${isReviewMode ? 
                        `<button class="btn btn-primary" onclick="App.startQuiz(80, 'Mock')">Start Exam</button>` : 
                        `<button class="btn glass" disabled><i class="fas fa-lock"></i> Locked</button>`
                    }
                </div>
            </div>

            <section style="margin-top: 4rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                    <div>
                        <h2>Mind Refreshers</h2>
                        <p style="color: var(--text-muted); font-size: 0.9rem;">Take a quick break and sharpen your focus with these cognitive games.</p>
                    </div>
                    <i class="fas fa-gamepad" style="font-size: 2rem; color: var(--primary); opacity: 0.5;"></i>
                </div>
                <div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));">
                    <div class="glass-card" style="padding: 2rem; text-align: center; border-bottom: 4px solid var(--secondary);">
                        <i class="fas fa-th" style="font-size: 2.5rem; color: var(--secondary); margin-bottom: 1.5rem;"></i>
                        <h3>Mini Sudoku</h3>
                        <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 1.5rem;">Quick 4x4 logic puzzle to boost concentration.</p>
                        <button class="btn glass" onclick="Components.startSudoku()" style="width: 100%; justify-content: center;">Play Now</button>
                    </div>
                    <div class="glass-card" style="padding: 2rem; text-align: center; border-bottom: 4px solid var(--accent);">
                        <i class="fas fa-font" style="font-size: 2.5rem; color: var(--accent); margin-bottom: 1.5rem;"></i>
                        <h3>Word Scramble</h3>
                        <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 1.5rem;">Unscramble educational terms and definitions.</p>
                        <button class="btn glass" onclick="Components.startWordPuzzle()" style="width: 100%; justify-content: center;">Challenge</button>
                    </div>
                </div>
            </section>
        `;
    },

    startQuiz(count, type, dayIndex = null) {
        this.state.currentQuiz = {
            type: type,
            total: count,
            current: 0,
            score: 0,
            dayIndex: dayIndex,
            questions: this.generateQuestions(count, dayIndex)
        };
        this.enableExamSecurity();
        this.renderQuizUI();
    },

    enableExamSecurity() {
        // Prevent Right Click
        document.addEventListener('contextmenu', this.preventEvent);
        // Prevent Text Selection
        document.body.style.userSelect = 'none';
        document.body.style.webkitUserSelect = 'none';
        
        // Tab Switch Detection
        window.onblur = () => {
            if (this.state.currentQuiz) {
                alert("🚨 Security Violation: Tab switching is not allowed during exams! This incident will be reported.");
            }
        };

        // Screenshot Key Detection (Simplified)
        document.onkeyup = (e) => {
            if (e.key === 'PrintScreen' || (e.ctrlKey && e.shiftKey && e.key === 'S')) {
                alert("📸 Security Violation: Screenshots are prohibited!");
            }
        };

        // Fullscreen Enforcement
        document.documentElement.requestFullscreen().catch(() => {});
    },

    disableExamSecurity() {
        document.removeEventListener('contextmenu', this.preventEvent);
        document.body.style.userSelect = 'auto';
        document.body.style.webkitUserSelect = 'auto';
        window.onblur = null;
        document.onkeyup = null;
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }
    },

    preventEvent(e) {
        e.preventDefault();
        return false;
    },

    generateQuestions(count, dayIndex = null) {
        let base = [];
        if (dayIndex && this.state.quizData[dayIndex]) {
            base = this.state.quizData[dayIndex];
        } else {
            // Fallback: concatenate all or use day 1
            base = Object.values(this.state.quizData).flat();
        }
        
        return Array.from({ length: count }, (_, i) => {
            const q = base[i % base.length];
            return { ...q, userAnswer: null }; // Clone and reset
        });
    },

    renderQuizUI() {
        const container = document.getElementById('app-view');
        const quiz = this.state.currentQuiz;
        
        if (quiz.current < quiz.total) {
            const q = quiz.questions[quiz.current];
            container.innerHTML = `
                <div class="glass-card" style="max-width: 800px; margin: 0 auto; padding: 3rem;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2rem; align-items: center;">
                        <span style="font-weight: 500;">Question ${quiz.current + 1} of ${quiz.total}</span>
                        <div style="width: 200px; height: 8px; background: var(--glass); border-radius: 4px;">
                            <div style="width: ${(quiz.current / quiz.total) * 100}%; height: 100%; background: var(--primary); transition: width 0.3s;"></div>
                        </div>
                    </div>
                    <h2 style="margin-bottom: 2rem; min-height: 80px;">${q.q}</h2>
                    <div style="display: flex; flex-direction: column; gap: 1rem; margin-bottom: 3rem;">
                        ${q.a.map((ans, i) => `
                            <button class="btn glass ${q.userAnswer === i ? 'active' : ''}" 
                                style="text-align: left; padding: 1.25rem; border: 1px solid ${q.userAnswer === i ? 'var(--primary)' : 'var(--glass-border)'}; background: ${q.userAnswer === i ? 'rgba(79, 70, 229, 0.1)' : ''};" 
                                onclick="App.handleAnswer(${i})">
                                <span style="width: 30px; display: inline-block; color: var(--primary); font-weight: bold;">${String.fromCharCode(65 + i)}.</span> ${ans}
                            </button>
                        `).join('')}
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding-top: 2rem; border-top: 1px solid var(--glass-border);">
                        <button class="btn glass" onclick="App.prevQuestion()" ${quiz.current === 0 ? 'disabled style="opacity: 0.5"' : ''}>
                            <i class="fas fa-chevron-left"></i> Previous
                        </button>
                        <button class="btn btn-primary" onclick="App.nextQuestion()" style="padding: 0.8rem 2.5rem;">
                            ${quiz.current === quiz.total - 1 ? 'Review & Submit' : 'Next <i class="fas fa-chevron-right" style="margin-left: 0.5rem"></i>'}
                        </button>
                    </div>
                </div>
            `;
        } else {
            // Last step: Show Submit Confirmation
            container.innerHTML = `
                <div class="glass-card" style="max-width: 600px; margin: 0 auto; padding: 4rem; text-align: center;">
                    <i class="fas fa-file-signature" style="font-size: 4rem; color: var(--primary); margin-bottom: 2rem;"></i>
                    <h1>Final Review</h1>
                    <p style="color: var(--text-muted); margin-bottom: 2.5rem;">All ${quiz.total} questions answered. Are you ready to submit your exam for grading?</p>
                    <div style="display: flex; gap: 1rem; justify-content: center;">
                        <button class="btn btn-primary" onclick="App.finishQuiz()" style="padding: 1rem 3rem;">Submit Exam</button>
                        <button class="btn glass" onclick="App.state.currentQuiz.current--; App.renderQuizUI()">Review Last Question</button>
                    </div>
                </div>
            `;
        }
    },

    handleAnswer(index) {
        const quiz = this.state.currentQuiz;
        quiz.questions[quiz.current].userAnswer = index;
        this.renderQuizUI();
    },

    nextQuestion() {
        this.state.currentQuiz.current++;
        this.renderQuizUI();
    },

    prevQuestion() {
        if (this.state.currentQuiz.current > 0) {
            this.state.currentQuiz.current--;
            this.renderQuizUI();
        }
    },

    finishQuiz() {
        this.disableExamSecurity();
        // Calculate final score only at submission
        const quiz = this.state.currentQuiz;
        quiz.score = quiz.questions.reduce((acc, q) => acc + (q.userAnswer === q.correct ? 1 : 0), 0);
        
        const percentage = Math.round((quiz.score / quiz.total) * 100);
        
        // If it was a daily quiz, mark the specific day completed
        if (quiz.type === 'Daily' && quiz.dayIndex !== null) {
            this.state.user.dailyQuizzes[quiz.dayIndex - 1] = true;
        }

        // Reset cycle if Weekly is completed
        if (this.state.currentQuiz.type === 'Weekly') {
            this.state.user.dailyQuizzes = [false, false, false, false, false, false];
        }

        // Save score and update user state
        this.state.user.scores[quiz.type === 'Daily' ? `day_${quiz.dayIndex}` : quiz.type.toLowerCase()] = percentage;
        this.state.user.scores['last_quiz'] = percentage;

        // Record in History
        this.state.user.examHistory.unshift({
            date: new Date().toISOString().split('T')[0],
            topic: quiz.type === 'Daily' ? this.state.syllabus[quiz.dayIndex - 1] : quiz.type,
            score: percentage,
            type: quiz.type + (quiz.type === 'Daily' ? ' Challenge' : ' Exam')
        });

        Storage.set('vidyantra_user', this.state.user);
        
        // Disable security
        this.disableExamSecurity();

        const container = document.getElementById('app-view');
        container.innerHTML = `
            <div style="max-width: 900px; margin: 0 auto; padding: 2rem;">
                <div class="glass-card" style="padding: 3rem; text-align: center; margin-bottom: 2rem;">
                    <div style="width: 120px; height: 120px; border-radius: 50%; border: 5px solid var(--primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem; font-size: 2.5rem; font-weight: 700; color: var(--primary);">
                        ${percentage}%
                    </div>
                    <h1>Assessment Completed!</h1>
                    <p style="color: var(--text-muted); margin-bottom: 2.5rem; font-size: 1.1rem;">
                        ${percentage >= 70 ? '🎉 Exceptional performance! You have mastered these concepts.' : '💪 Good effort! Review the detailed explanations below to strengthen your understanding.'}
                    </p>
                    <div style="display: flex; gap: 1rem; justify-content: center;">
                        <button class="btn btn-primary" onclick="App.setView('dashboard')">Back to Dashboard</button>
                        <button class="btn glass" onclick="document.getElementById('answer-key').scrollIntoView({behavior: 'smooth'})">Review Answers</button>
                    </div>
                </div>

                <h2 id="answer-key" style="margin: 3rem 0 1.5rem;">Detailed Answer Key</h2>
                <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                    ${this.state.currentQuiz.questions.map((q, i) => `
                        <div class="glass-card" style="padding: 2rem; border-left: 5px solid ${q.userAnswer === q.correct ? 'var(--success)' : 'var(--error)'};">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                                <span style="font-weight: 600; color: var(--text-muted);">Question ${i + 1}</span>
                                <span style="font-size: 0.8rem; padding: 0.2rem 0.6rem; border-radius: 4px; background: ${q.userAnswer === q.correct ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}; color: ${q.userAnswer === q.correct ? 'var(--success)' : 'var(--error)'};">
                                    ${q.userAnswer === q.correct ? 'Correct' : 'Incorrect'}
                                </span>
                            </div>
                            <h3 style="margin-bottom: 1.5rem; line-height: 1.4;">${q.q}</h3>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
                                <div style="padding: 1rem; border-radius: 8px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border);">
                                    <div style="font-size: 0.7rem; color: var(--text-muted); margin-bottom: 0.5rem; text-transform: uppercase;">Your Answer</div>
                                    <div style="font-weight: 500; color: ${q.userAnswer === q.correct ? 'var(--success)' : 'var(--error)'}">${q.a[q.userAnswer] || 'No Answer'}</div>
                                </div>
                                <div style="padding: 1rem; border-radius: 8px; background: rgba(16, 185, 129, 0.05); border: 1px solid var(--success);">
                                    <div style="font-size: 0.7rem; color: var(--success); margin-bottom: 0.5rem; text-transform: uppercase;">Correct Answer</div>
                                    <div style="font-weight: 500; color: var(--success)">${q.a[q.correct]}</div>
                                </div>
                            </div>
                            <div style="padding: 1.5rem; border-radius: 12px; background: rgba(79, 70, 229, 0.05); border: 1px solid rgba(79, 70, 229, 0.2);">
                                <div style="font-weight: 600; font-size: 0.85rem; color: var(--primary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                                    <i class="fas fa-info-circle"></i> Explanation
                                </div>
                                <p style="font-size: 0.9rem; line-height: 1.6; color: var(--text-main); opacity: 0.9;">${q.explanation}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- Final Action Section -->
                <div style="margin: 6rem 0; padding: 4rem 0; text-align: center; border-top: 1px solid var(--glass-border); display: flex; flex-direction: column; align-items: center; gap: 1.5rem;">
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Review complete? Head back to continue your progress.</p>
                    <button class="btn btn-primary" onclick="App.setView('quizzes')" style="padding: 1.2rem 4rem; font-size: 1.1rem; font-weight: 600; box-shadow: 0 15px 35px -12px var(--primary-glow); background: var(--primary); border: none; border-radius: 50px; display: flex; align-items: center; gap: 1rem; transition: transform 0.2s ease;">
                        <i class="fas fa-chevron-left"></i> 
                        <span>Back to Assessments</span>
                    </button>
                </div>
            </div>
        `;
    },

    renderProfile(container) {
        const u = this.state.user;
        const initials = u.name ? u.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'U?';
        const completedDays = u.dailyQuizzes.filter(Boolean).length;
        const lastScore = u.scores['last_quiz'] || '--';
        const history = u.examHistory.slice(0, 5);

        container.innerHTML = `
            <div style="max-width: 900px; margin: 0 auto;">
                <!-- Profile Header Card -->
                <div class="glass-card" style="padding: 3rem; display: flex; align-items: center; gap: 3rem; margin-bottom: 2rem; background: linear-gradient(135deg, rgba(79,70,229,0.15), rgba(139,92,246,0.1));">
                    <div style="width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), var(--accent)); display: flex; align-items: center; justify-content: center; font-size: 2.5rem; font-weight: 700; color: white; flex-shrink: 0; box-shadow: 0 10px 30px rgba(79,70,229,0.4);">${initials}</div>
                    <div style="flex: 1;">
                        <h1 style="margin-bottom: 0.25rem; font-size: 2rem;">${u.name || 'Unknown User'}</h1>
                        <p style="color: var(--text-muted); margin-bottom: 1rem;">${u.email || 'No email set'}</p>
                        <span style="background: rgba(79,70,229,0.15); color: var(--primary); padding: 0.3rem 1rem; border-radius: 50px; font-size: 0.85rem; font-weight: 600;">${u.level || 'Undergraduate'}</span>
                    </div>
                    <button class="btn btn-primary" onclick="App.setView('settings')" style="padding: 0.75rem 1.5rem; flex-shrink: 0;">
                        <i class="fas fa-edit"></i> Edit Profile
                    </button>
                </div>

                <!-- Stats Row -->
                <div class="stats-container" style="margin-bottom: 2rem;">
                    <div class="glass-card stat-card" style="padding: 1.5rem; text-align: center;">
                        <i class="fas fa-clock" style="font-size: 1.75rem; color: var(--primary); margin-bottom: 0.75rem;"></i>
                        <div class="stat-value">${u.learningHours.toFixed(1)}h</div>
                        <div class="stat-label">Learning Hours</div>
                    </div>
                    <div class="glass-card stat-card" style="padding: 1.5rem; text-align: center;">
                        <i class="fas fa-calendar-check" style="font-size: 1.75rem; color: var(--secondary); margin-bottom: 0.75rem;"></i>
                        <div class="stat-value">${completedDays}/6</div>
                        <div class="stat-label">Daily Quizzes Done</div>
                    </div>
                    <div class="glass-card stat-card" style="padding: 1.5rem; text-align: center;">
                        <i class="fas fa-star" style="font-size: 1.75rem; color: #f59e0b; margin-bottom: 0.75rem;"></i>
                        <div class="stat-value">${lastScore}${typeof lastScore === 'number' ? '%' : ''}</div>
                        <div class="stat-label">Last Quiz Score</div>
                    </div>
                    <div class="glass-card stat-card" style="padding: 1.5rem; text-align: center;">
                        <i class="fas fa-file-alt" style="font-size: 1.75rem; color: var(--accent); margin-bottom: 0.75rem;"></i>
                        <div class="stat-value">${u.examHistory.length}</div>
                        <div class="stat-label">Exams Taken</div>
                    </div>
                </div>

                <!-- Recent Activity -->
                <div class="glass-card" style="padding: 2rem;">
                    <h2 style="margin-bottom: 1.5rem;">Recent Activity</h2>
                    ${history.length > 0 ? `
                        <div style="display: flex; flex-direction: column; gap: 1rem;">
                            ${history.map(h => `
                                <div style="display: flex; align-items: center; gap: 1.5rem; padding: 1rem; border-radius: 12px; background: var(--glass);">
                                    <div style="width: 48px; height: 48px; border-radius: 12px; background: ${h.score >= 70 ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}; color: ${h.score >= 70 ? 'var(--success)' : 'var(--error)'}; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; flex-shrink: 0;">
                                        <i class="fas ${h.score >= 70 ? 'fa-check' : 'fa-redo'}"></i>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-weight: 600; margin-bottom: 0.25rem;">${h.topic}</div>
                                        <div style="font-size: 0.8rem; color: var(--text-muted);">${h.type} &bull; ${h.date}</div>
                                    </div>
                                    <div style="font-size: 1.5rem; font-weight: 700; color: ${h.score >= 70 ? 'var(--success)' : 'var(--error)'}">${h.score}%</div>
                                </div>
                            `).join('')}
                        </div>
                    ` : `
                        <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
                            <i class="fas fa-history" style="font-size: 2.5rem; margin-bottom: 1rem; opacity: 0.4;"></i>
                            <p>No activity yet. Take your first quiz to see your history here!</p>
                        </div>
                    `}
                </div>
            </div>
        `;
    },

    renderAnalytics(container) {
        const history = this.state.user.examHistory.slice(0, 5); // Show last 5
        const hasHistory = history.length > 0;

        container.innerHTML = `
            <h1>Performance Analytics</h1>
            <div class="grid" style="grid-template-columns: 2fr 1fr; margin-bottom: 2rem;">
                <div class="glass-card" style="padding: 2rem;">
                    <h3>Knowledge Heatmap</h3>
                    <div style="height: 250px; display: flex; align-items: flex-end; gap: 0.5rem; justify-content: space-around; padding-top: 2rem;">
                        ${Array.from({length: 20}, (_, i) => `<div style="width: 20px; height: ${40 + Math.random()*50}%; background: ${i > 15 ? 'var(--primary)' : 'var(--glass-border)'}; border-radius: 4px; opacity: ${0.3 + (i/20)}"></div>`).join('')}
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-top: 1rem; color: var(--text-muted); font-size: 0.75rem;">
                        <span>Weak</span>
                        <span>Proficient</span>
                        <span>Expert</span>
                    </div>
                </div>
                <div class="glass-card" style="padding: 2rem;">
                    <h3>Formative Insight</h3>
                    <div style="margin-top: 1.5rem;">
                        <div style="margin-bottom: 1.5rem;">
                            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
                                <span>Consistency</span>
                                <span style="color: var(--success);">+12%</span>
                            </div>
                            <div style="width: 100%; height: 6px; background: var(--glass); border-radius: 3px;">
                                <div style="width: 72%; height: 100%; background: var(--success);"></div>
                            </div>
                        </div>
                        <div style="margin-bottom: 1.5rem;">
                            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
                                <span>Retention</span>
                                <span style="color: var(--primary);">92%</span>
                            </div>
                            <div style="width: 100%; height: 6px; background: var(--glass); border-radius: 3px;">
                                <div style="width: 92%; height: 100%; background: var(--primary);"></div>
                            </div>
                        </div>
                    </div>
                    <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2rem; background: rgba(79, 70, 229, 0.1); padding: 1rem; border-radius: 8px;">
                        <i class="fas fa-lightbulb" style="color: var(--warning);"></i> <b>Tip:</b> Your retention is highest in the morning. Try scheduling <b>Advanced Calculus</b> then.
                    </p>
                </div>
            </div>

            <section>
                <h2>Assessment History</h2>
                <div class="glass-card" style="overflow: hidden;">
                    <table style="width: 100%; border-collapse: collapse; text-align: left;">
                        <thead>
                            <tr style="background: var(--glass); color: var(--text-muted); font-size: 0.8rem;">
                                <th style="padding: 1rem 1.5rem;">DATE</th>
                                <th style="padding: 1rem 1.5rem;">TOPIC</th>
                                <th style="padding: 1rem 1.5rem;">TYPE</th>
                                <th style="padding: 1rem 1.5rem;">SCORE</th>
                                <th style="padding: 1rem 1.5rem;">STATUS</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${hasHistory ? history.map(row => `
                                <tr style="border-bottom: 1px solid var(--glass-border);">
                                    <td style="padding: 1rem 1.5rem; font-size: 0.9rem;">${row.date}</td>
                                    <td style="padding: 1rem 1.5rem; font-weight: 500;">${row.topic}</td>
                                    <td style="padding: 1rem 1.5rem; font-size: 0.85rem; color: var(--text-muted);">${row.type}</td>
                                    <td style="padding: 1rem 1.5rem; font-weight: 700;">${row.score}%</td>
                                    <td style="padding: 1rem 1.5rem;">
                                        <span style="padding: 0.25rem 0.75rem; border-radius: 50px; font-size: 0.75rem; background: ${row.score >= 70 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}; color: ${row.score >= 70 ? 'var(--success)' : 'var(--error)'};">
                                            ${row.score >= 70 ? 'Passed' : 'Review'}
                                        </span>
                                    </td>
                                </tr>
                            `).join('') : `
                                <tr>
                                    <td colspan="5" style="padding: 3rem; text-align: center; color: var(--text-muted);">
                                        <i class="fas fa-history" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                                        <p>No assessment history found. Complete your first quiz to see analytics!</p>
                                    </td>
                                </tr>
                            `}
                        </tbody>
                    </table>
                </div>
            </section>
        `;
    }
};

// Start the app
document.addEventListener('DOMContentLoaded', () => App.init());
