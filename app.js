// ==================== Data Store ====================
var DataStore = /** @class */ (function () {
    function DataStore() {
        this.courses = [];
        this.assignments = [];
        this.messages = [];
        this.participants = [];
        this.initializeSampleData();
    }
    DataStore.prototype.initializeSampleData = function () {
        // Sample Courses
        this.courses = [
            {
                id: '1',
                title: 'Complete Web Development Bootcamp',
                category: 'Programming',
                instructor: 'Dr. Angela Yu',
                description: 'Master web development from scratch with HTML, CSS, JavaScript, React, Node.js and more!',
                thumbnail: '💻',
                rating: 4.8,
                duration: '65h',
                progress: 65,
                enrolled: true,
                bookmarked: true,
                status: 'in-progress',
                lessons: [
                    { id: '1-1', title: 'Introduction to Web Development', duration: '15min', type: 'video', completed: true, locked: false },
                    { id: '1-2', title: 'HTML Fundamentals', duration: '45min', type: 'video', completed: true, locked: false },
                    { id: '1-3', title: 'CSS Styling Basics', duration: '50min', type: 'video', completed: true, locked: false },
                    { id: '1-4', title: 'JavaScript ES6+', duration: '1h 30min', type: 'video', completed: false, locked: false },
                    { id: '1-5', title: 'React Framework', duration: '2h', type: 'video', completed: false, locked: false },
                    { id: '1-6', title: 'Final Project', duration: '3h', type: 'assignment', completed: false, locked: true }
                ]
            },
            {
                id: '2',
                title: 'Machine Learning A-Z',
                category: 'Data Science',
                instructor: 'Kirill Eremenko',
                description: 'Learn to create Machine Learning Algorithms in Python and R from two Data Science experts.',
                thumbnail: '🤖',
                rating: 4.9,
                duration: '44h',
                progress: 30,
                enrolled: true,
                bookmarked: false,
                status: 'in-progress',
                lessons: [
                    { id: '2-1', title: 'Introduction to ML', duration: '20min', type: 'video', completed: true, locked: false },
                    { id: '2-2', title: 'Data Preprocessing', duration: '1h', type: 'video', completed: true, locked: false },
                    { id: '2-3', title: 'Regression Models', duration: '1h 30min', type: 'video', completed: false, locked: false },
                    { id: '2-4', title: 'Classification Algorithms', duration: '2h', type: 'video', completed: false, locked: false },
                    { id: '2-5', title: 'Clustering', duration: '1h 45min', type: 'video', completed: false, locked: true }
                ]
            },
            {
                id: '3',
                title: 'UI/UX Design Masterclass',
                category: 'Design',
                instructor: 'Daniel Scott',
                description: 'Learn User Interface Design and User Experience Design with Figma and Adobe XD.',
                thumbnail: '🎨',
                rating: 4.7,
                duration: '32h',
                progress: 45,
                enrolled: true,
                bookmarked: true,
                status: 'in-progress',
                lessons: [
                    { id: '3-1', title: 'Design Fundamentals', duration: '30min', type: 'video', completed: true, locked: false },
                    { id: '3-2', title: 'Color Theory', duration: '45min', type: 'video', completed: true, locked: false },
                    { id: '3-3', title: 'Typography', duration: '40min', type: 'video', completed: false, locked: false },
                    { id: '3-4', title: 'Wireframing', duration: '1h', type: 'video', completed: false, locked: false },
                    { id: '3-5', title: 'Prototyping in Figma', duration: '1h 30min', type: 'video', completed: false, locked: true }
                ]
            },
            {
                id: '4',
                title: 'Digital Marketing Strategy',
                category: 'Business',
                instructor: 'Rob Percival',
                description: 'Master digital marketing with SEO, social media marketing, email marketing, and more.',
                thumbnail: '📱',
                rating: 4.6,
                duration: '28h',
                progress: 0,
                enrolled: true,
                bookmarked: false,
                status: 'not-started',
                lessons: [
                    { id: '4-1', title: 'Marketing Basics', duration: '25min', type: 'video', completed: false, locked: false },
                    { id: '4-2', title: 'SEO Fundamentals', duration: '1h', type: 'video', completed: false, locked: false },
                    { id: '4-3', title: 'Social Media Strategy', duration: '1h 15min', type: 'video', completed: false, locked: true }
                ]
            },
            {
                id: '5',
                title: 'Python Programming Complete',
                category: 'Programming',
                instructor: 'Jose Portilla',
                description: 'Go from beginner to expert in Python programming with real-world projects.',
                thumbnail: '🐍',
                rating: 4.9,
                duration: '52h',
                progress: 100,
                enrolled: true,
                bookmarked: false,
                status: 'completed',
                lessons: [
                    { id: '5-1', title: 'Python Basics', duration: '1h', type: 'video', completed: true, locked: false },
                    { id: '5-2', title: 'Data Structures', duration: '1h 30min', type: 'video', completed: true, locked: false },
                    { id: '5-3', title: 'OOP in Python', duration: '2h', type: 'video', completed: true, locked: false },
                    { id: '5-4', title: 'Advanced Python', duration: '2h 30min', type: 'video', completed: true, locked: false }
                ]
            },
            {
                id: '6',
                title: 'Photography Masterclass',
                category: 'Design',
                instructor: 'Phil Ebiner',
                description: 'A complete guide to photography - from basics to advanced techniques.',
                thumbnail: '📷',
                rating: 4.8,
                duration: '36h',
                progress: 0,
                enrolled: false,
                bookmarked: true,
                status: 'not-started',
                lessons: [
                    { id: '6-1', title: 'Camera Basics', duration: '30min', type: 'video', completed: false, locked: false },
                    { id: '6-2', title: 'Exposure Triangle', duration: '45min', type: 'video', completed: false, locked: true }
                ]
            }
        ];
        // Sample Assignments
        this.assignments = [
            {
                id: 'a1',
                title: 'JavaScript Quiz - Variables & Functions',
                courseId: '1',
                courseName: 'Complete Web Development Bootcamp',
                dueDate: new Date(2025, 10, 12), // Nov 12, 2025
                type: 'quiz',
                status: 'pending'
            },
            {
                id: 'a2',
                title: 'ML Model Implementation',
                courseId: '2',
                courseName: 'Machine Learning A-Z',
                dueDate: new Date(2025, 10, 15), // Nov 15, 2025
                type: 'assignment',
                status: 'pending'
            },
            {
                id: 'a3',
                title: 'Design Portfolio Project',
                courseId: '3',
                courseName: 'UI/UX Design Masterclass',
                dueDate: new Date(2025, 10, 18), // Nov 18, 2025
                type: 'project',
                status: 'pending'
            }
        ];
        // Sample Chat Messages
        this.messages = [
            {
                id: 'm1',
                author: 'Sarah Johnson',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
                message: 'Great session today! Really enjoyed the explanation on async/await.',
                timestamp: new Date()
            },
            {
                id: 'm2',
                author: 'Michael Chen',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
                message: 'Can someone share the slide deck from today\'s lecture?',
                timestamp: new Date()
            },
            {
                id: 'm3',
                author: 'Dr. Angela Yu',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Angela',
                message: 'I\'ll upload the slides to the course materials section. Great questions everyone!',
                timestamp: new Date()
            }
        ];
        // Sample Participants
        this.participants = [
            { id: 'p1', name: 'Dr. Angela Yu', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Angela', role: 'instructor', status: 'online' },
            { id: 'p2', name: 'Sarah Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', role: 'student', status: 'online' },
            { id: 'p3', name: 'Michael Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael', role: 'student', status: 'online' },
            { id: 'p4', name: 'Emma Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma', role: 'student', status: 'online' },
            { id: 'p5', name: 'James Taylor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James', role: 'ta', status: 'online' },
            { id: 'p6', name: 'Olivia Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia', role: 'student', status: 'online' },
            { id: 'p7', name: 'David Miller', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David', role: 'student', status: 'offline' },
            { id: 'p8', name: 'Sophia Garcia', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia', role: 'student', status: 'online' }
        ];
    };
    DataStore.prototype.getCourses = function () {
        return this.courses;
    };
    DataStore.prototype.getCourseById = function (id) {
        return this.courses.find(function (course) { return course.id === id; });
    };
    DataStore.prototype.getEnrolledCourses = function () {
        return this.courses.filter(function (course) { return course.enrolled; });
    };
    DataStore.prototype.getInProgressCourses = function () {
        return this.courses.filter(function (course) { return course.status === 'in-progress'; });
    };
    DataStore.prototype.getAssignments = function () {
        return this.assignments;
    };
    DataStore.prototype.getMessages = function () {
        return this.messages;
    };
    DataStore.prototype.addMessage = function (message) {
        this.messages.push(message);
    };
    DataStore.prototype.getParticipants = function () {
        return this.participants;
    };
    return DataStore;
}());
// ==================== App Controller ====================
var EduLearnApp = /** @class */ (function () {
    function EduLearnApp() {
        this.currentView = 'dashboard';
        this.selectedCourse = null;
        this.dataStore = new DataStore();
        this.init();
    }
    EduLearnApp.prototype.init = function () {
        this.setupEventListeners();
        this.renderDashboard();
        this.updateStats();
    };
    EduLearnApp.prototype.setupEventListeners = function () {
        var _this = this;
        // Navigation
        var navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(function (item) {
            item.addEventListener('click', function (e) {
                var target = e.currentTarget;
                var view = target.dataset.view;
                if (view) {
                    _this.switchView(view);
                    _this.updateActiveNav(target);
                }
            });
        });
        // Sidebar filters
        var sidebarLinks = document.querySelectorAll('.sidebar-menu a');
        sidebarLinks.forEach(function (link) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                var target = e.currentTarget;
                _this.updateActiveSidebar(target);
                var filter = target.dataset.filter;
                var category = target.dataset.category;
                if (filter) {
                    _this.filterCourses(filter);
                }
                else if (category) {
                    _this.filterByCategory(category);
                }
            });
        });
        // Back button
        var backBtn = document.getElementById('backToCourses');
        if (backBtn) {
            backBtn.addEventListener('click', function () {
                _this.switchView('courses');
            });
        }
        // Chat input
        var chatInput = document.getElementById('chatInput');
        var chatBtn = chatInput === null || chatInput === void 0 ? void 0 : chatInput.nextElementSibling;
        if (chatBtn) {
            chatBtn.addEventListener('click', function () {
                _this.sendChatMessage(chatInput.value);
                chatInput.value = '';
            });
        }
        if (chatInput) {
            chatInput.addEventListener('keypress', function (e) {
                if (e.key === 'Enter') {
                    _this.sendChatMessage(chatInput.value);
                    chatInput.value = '';
                }
            });
        }
        // Search
        var searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', function (e) {
                var query = e.target.value;
                _this.searchCourses(query);
            });
        }
        // Modal close
        var closeModal = document.getElementById('closeModal');
        if (closeModal) {
            closeModal.addEventListener('click', function () {
                _this.closeModal();
            });
        }
    };
    EduLearnApp.prototype.switchView = function (view) {
        this.currentView = view;
        // Hide all views
        var views = document.querySelectorAll('.view-container');
        views.forEach(function (v) { return v.classList.remove('active'); });
        // Show selected view
        var selectedView = document.getElementById("".concat(view, "-view"));
        if (selectedView) {
            selectedView.classList.add('active');
        }
        // Render view content
        switch (view) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'courses':
                this.renderCoursesView();
                break;
            case 'classroom':
                this.renderClassroom();
                break;
        }
    };
    EduLearnApp.prototype.updateActiveNav = function (activeItem) {
        var navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(function (item) { return item.classList.remove('active'); });
        activeItem.classList.add('active');
    };
    EduLearnApp.prototype.updateActiveSidebar = function (activeItem) {
        var sidebarLinks = document.querySelectorAll('.sidebar-menu a');
        sidebarLinks.forEach(function (link) { return link.classList.remove('active'); });
        activeItem.classList.add('active');
    };
    EduLearnApp.prototype.renderDashboard = function () {
        var _this = this;
        // Continue Learning Section
        var continueGrid = document.getElementById('continueLearnigGrid');
        if (continueGrid) {
            var inProgressCourses = this.dataStore.getInProgressCourses();
            continueGrid.innerHTML = inProgressCourses
                .slice(0, 3)
                .map(function (course) { return _this.createCourseCard(course); })
                .join('');
            this.attachCourseCardListeners(continueGrid);
        }
        // Recommended Courses
        var recommendedGrid = document.getElementById('recommendedGrid');
        if (recommendedGrid) {
            var allCourses = this.dataStore.getCourses();
            var notEnrolled = allCourses.filter(function (c) { return !c.enrolled; });
            recommendedGrid.innerHTML = notEnrolled
                .slice(0, 3)
                .map(function (course) { return _this.createCourseCard(course); })
                .join('');
            this.attachCourseCardListeners(recommendedGrid);
        }
        // Upcoming Deadlines
        var deadlinesList = document.getElementById('deadlinesList');
        if (deadlinesList) {
            var assignments = this.dataStore.getAssignments();
            deadlinesList.innerHTML = assignments
                .map(function (assignment) { return _this.createDeadlineItem(assignment); })
                .join('');
        }
    };
    EduLearnApp.prototype.renderCoursesView = function () {
        var _this = this;
        var coursesGrid = document.getElementById('allCoursesGrid');
        if (coursesGrid) {
            var enrolledCourses = this.dataStore.getEnrolledCourses();
            coursesGrid.innerHTML = enrolledCourses
                .map(function (course) { return _this.createCourseCard(course); })
                .join('');
            this.attachCourseCardListeners(coursesGrid);
        }
    };
    EduLearnApp.prototype.renderClassroom = function () {
        var _this = this;
        // Render chat messages
        var chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
            var messages = this.dataStore.getMessages();
            chatMessages.innerHTML = messages
                .map(function (msg) { return _this.createChatMessage(msg); })
                .join('');
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        // Render participants
        var participantsGrid = document.getElementById('participantsGrid');
        if (participantsGrid) {
            var participants = this.dataStore.getParticipants();
            participantsGrid.innerHTML = participants
                .map(function (p) { return _this.createParticipantCard(p); })
                .join('');
        }
    };
    EduLearnApp.prototype.createCourseCard = function (course) {
        var progressColor = course.progress === 100 ? 'var(--success-color)' :
            course.progress > 0 ? 'var(--primary-color)' : 'var(--text-tertiary)';
        var statusBadge = course.status === 'completed' ? '<span class="course-badge">✓ Completed</span>' :
            course.status === 'in-progress' ? '<span class="course-badge">In Progress</span>' : '';
        return "\n            <div class=\"course-card\" data-course-id=\"".concat(course.id, "\">\n                <div class=\"course-thumbnail\">\n                    ").concat(statusBadge, "\n                    <div style=\"font-size: 4rem;\">").concat(course.thumbnail, "</div>\n                </div>\n                <div class=\"course-content\">\n                    <span class=\"course-category\">").concat(course.category, "</span>\n                    <h3 class=\"course-title\">").concat(course.title, "</h3>\n                    <div class=\"course-instructor\">\n                        <i class=\"fas fa-user\"></i>\n                        <span>").concat(course.instructor, "</span>\n                    </div>\n                    ").concat(course.enrolled ? "\n                        <div class=\"course-progress\">\n                            <div class=\"progress-bar\">\n                                <div class=\"progress-fill\" style=\"width: ".concat(course.progress, "%; background: ").concat(progressColor, "\"></div>\n                            </div>\n                            <div class=\"progress-text\">\n                                <span>").concat(course.progress, "% Complete</span>\n                                <span>").concat(course.lessons.filter(function (l) { return l.completed; }).length, "/").concat(course.lessons.length, " Lessons</span>\n                            </div>\n                        </div>\n                    ") : '', "\n                    <div class=\"course-meta\">\n                        <div class=\"course-rating\">\n                            <i class=\"fas fa-star\"></i>\n                            <span>").concat(course.rating, "</span>\n                        </div>\n                        <div class=\"course-duration\">\n                            <i class=\"fas fa-clock\"></i>\n                            <span>").concat(course.duration, "</span>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        ");
    };
    EduLearnApp.prototype.createDeadlineItem = function (assignment) {
        var icons = {
            quiz: '📝',
            assignment: '📄',
            project: '🎯'
        };
        var dueDate = assignment.dueDate;
        var day = dueDate.getDate();
        var month = dueDate.toLocaleString('default', { month: 'short' });
        return "\n            <div class=\"deadline-item\">\n                <div class=\"deadline-icon\">".concat(icons[assignment.type], "</div>\n                <div class=\"deadline-info\">\n                    <div class=\"deadline-title\">").concat(assignment.title, "</div>\n                    <div class=\"deadline-course\">").concat(assignment.courseName, "</div>\n                </div>\n                <div class=\"deadline-date\">\n                    <div class=\"deadline-day\">").concat(day, "</div>\n                    <div class=\"deadline-month\">").concat(month, "</div>\n                </div>\n            </div>\n        ");
    };
    EduLearnApp.prototype.createChatMessage = function (message) {
        var time = message.timestamp.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
        return "\n            <div class=\"chat-message\">\n                <img src=\"".concat(message.avatar, "\" alt=\"").concat(message.author, "\" class=\"chat-avatar\">\n                <div class=\"chat-content\">\n                    <div class=\"chat-author\">").concat(message.author, "</div>\n                    <div class=\"chat-text\">").concat(message.message, "</div>\n                    <div class=\"chat-time\">").concat(time, "</div>\n                </div>\n            </div>\n        ");
    };
    EduLearnApp.prototype.createParticipantCard = function (participant) {
        var roleIcons = {
            instructor: '👨‍🏫',
            ta: '🎓',
            student: '👨‍🎓'
        };
        return "\n            <div class=\"participant-card\">\n                <img src=\"".concat(participant.avatar, "\" alt=\"").concat(participant.name, "\" class=\"participant-avatar\">\n                <div class=\"participant-name\">").concat(participant.name, "</div>\n                <div class=\"participant-status\">").concat(roleIcons[participant.role], " ").concat(participant.role, "</div>\n            </div>\n        ");
    };
    EduLearnApp.prototype.attachCourseCardListeners = function (container) {
        var _this = this;
        var cards = container.querySelectorAll('.course-card');
        cards.forEach(function (card) {
            card.addEventListener('click', function () {
                var courseId = card.dataset.courseId;
                if (courseId) {
                    _this.showCourseDetail(courseId);
                }
            });
        });
    };
    EduLearnApp.prototype.showCourseDetail = function (courseId) {
        var _this = this;
        var course = this.dataStore.getCourseById(courseId);
        if (!course)
            return;
        this.selectedCourse = course;
        var detailContent = document.getElementById('courseDetailContent');
        if (detailContent) {
            detailContent.innerHTML = "\n                <div class=\"course-detail\">\n                    <div class=\"course-header\">\n                        <div class=\"course-header-content\">\n                            <h1>".concat(course.title, "</h1>\n                            <p>").concat(course.description, "</p>\n                            <div class=\"course-header-meta\">\n                                <div><i class=\"fas fa-user\"></i> ").concat(course.instructor, "</div>\n                                <div><i class=\"fas fa-star\"></i> ").concat(course.rating, " Rating</div>\n                                <div><i class=\"fas fa-clock\"></i> ").concat(course.duration, "</div>\n                                <div><i class=\"fas fa-book\"></i> ").concat(course.lessons.length, " Lessons</div>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"course-body\">\n                        <div class=\"course-tabs\">\n                            <button class=\"tab-btn active\" data-tab=\"lessons\">\n                                <i class=\"fas fa-list\"></i> Lessons\n                            </button>\n                            <button class=\"tab-btn\" data-tab=\"overview\">\n                                <i class=\"fas fa-info-circle\"></i> Overview\n                            </button>\n                            <button class=\"tab-btn\" data-tab=\"resources\">\n                                <i class=\"fas fa-download\"></i> Resources\n                            </button>\n                        </div>\n                        <div class=\"tab-content\">\n                            <div class=\"lessons-list\">\n                                ").concat(course.lessons.map(function (lesson, index) { return "\n                                    <div class=\"lesson-item ".concat(lesson.completed ? 'completed' : '', "\" data-lesson-id=\"").concat(lesson.id, "\">\n                                        <div class=\"lesson-number\">").concat(index + 1, "</div>\n                                        <div class=\"lesson-details\">\n                                            <div class=\"lesson-title\">").concat(lesson.title, "</div>\n                                            <div class=\"lesson-duration\">\n                                                <i class=\"fas fa-").concat(_this.getLessonIcon(lesson.type), "\"></i>\n                                                ").concat(lesson.duration, "\n                                            </div>\n                                        </div>\n                                        <div class=\"lesson-status ").concat(lesson.completed ? 'completed' : lesson.locked ? 'locked' : '', "\">\n                                            ").concat(lesson.completed ? '<i class="fas fa-check"></i> Completed' :
                lesson.locked ? '<i class="fas fa-lock"></i> Locked' :
                    '<i class="fas fa-play"></i> Start', "\n                                        </div>\n                                    </div>\n                                "); }).join(''), "\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            ");
            // Attach lesson click listeners
            var lessonItems = detailContent.querySelectorAll('.lesson-item');
            lessonItems.forEach(function (item) {
                item.addEventListener('click', function () {
                    var lessonId = item.dataset.lessonId;
                    if (lessonId && !item.classList.contains('locked')) {
                        _this.playLesson(lessonId);
                    }
                });
            });
        }
        this.switchView('course-detail');
    };
    EduLearnApp.prototype.getLessonIcon = function (type) {
        var icons = {
            video: 'video',
            quiz: 'question-circle',
            assignment: 'file-alt',
            reading: 'book'
        };
        return icons[type] || 'play';
    };
    EduLearnApp.prototype.playLesson = function (lessonId) {
        var modal = document.getElementById('lessonModal');
        var content = document.getElementById('lessonPlayerContent');
        if (modal && content && this.selectedCourse) {
            var lesson = this.selectedCourse.lessons.find(function (l) { return l.id === lessonId; });
            if (lesson) {
                content.innerHTML = "\n                    <div style=\"padding: 2rem;\">\n                        <h2 style=\"margin-bottom: 1rem;\">".concat(lesson.title, "</h2>\n                        <div style=\"width: 100%; height: 500px; background: linear-gradient(135deg, #1e293b, #334155); \n                                    border-radius: 10px; display: flex; align-items: center; justify-content: center;\n                                    color: white; font-size: 3rem;\">\n                            <i class=\"fas fa-").concat(this.getLessonIcon(lesson.type), "\"></i>\n                        </div>\n                        <div style=\"margin-top: 2rem;\">\n                            <p style=\"color: var(--text-secondary); line-height: 1.8;\">\n                                This is where the ").concat(lesson.type, " content would be displayed. \n                                In a full implementation, this would show video players, interactive quizzes, \n                                reading materials, or assignment submissions based on the lesson type.\n                            </p>\n                        </div>\n                        <div style=\"margin-top: 2rem; display: flex; gap: 1rem;\">\n                            <button class=\"btn-primary\" onclick=\"app.markLessonComplete('").concat(lessonId, "')\">\n                                <i class=\"fas fa-check\"></i> Mark as Complete\n                            </button>\n                            <button class=\"btn-secondary\" onclick=\"app.closeModal()\">\n                                Close\n                            </button>\n                        </div>\n                    </div>\n                ");
                modal.classList.add('active');
            }
        }
    };
    EduLearnApp.prototype.markLessonComplete = function (lessonId) {
        if (this.selectedCourse) {
            var lesson = this.selectedCourse.lessons.find(function (l) { return l.id === lessonId; });
            if (lesson) {
                lesson.completed = true;
                // Update course progress
                var completed = this.selectedCourse.lessons.filter(function (l) { return l.completed; }).length;
                this.selectedCourse.progress = Math.round((completed / this.selectedCourse.lessons.length) * 100);
                if (this.selectedCourse.progress === 100) {
                    this.selectedCourse.status = 'completed';
                }
                else if (this.selectedCourse.progress > 0) {
                    this.selectedCourse.status = 'in-progress';
                }
                this.closeModal();
                this.showCourseDetail(this.selectedCourse.id);
                this.updateStats();
            }
        }
    };
    EduLearnApp.prototype.closeModal = function () {
        var modal = document.getElementById('lessonModal');
        if (modal) {
            modal.classList.remove('active');
        }
    };
    EduLearnApp.prototype.sendChatMessage = function (message) {
        if (message.trim()) {
            var newMessage = {
                id: "m".concat(Date.now()),
                author: 'John Doe',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
                message: message,
                timestamp: new Date()
            };
            this.dataStore.addMessage(newMessage);
            var chatMessages = document.getElementById('chatMessages');
            if (chatMessages) {
                chatMessages.innerHTML += this.createChatMessage(newMessage);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
        }
    };
    EduLearnApp.prototype.updateStats = function () {
        var courses = this.dataStore.getEnrolledCourses();
        var totalCourses = courses.length;
        var totalProgress = courses.reduce(function (sum, c) { return sum + c.progress; }, 0);
        var avgCompletion = totalCourses > 0 ? Math.round(totalProgress / totalCourses) : 0;
        // Calculate total hours (rough estimate)
        var totalHours = courses.reduce(function (sum, c) {
            var hours = parseInt(c.duration);
            return sum + (isNaN(hours) ? 0 : hours);
        }, 0);
        var totalCoursesEl = document.getElementById('totalCourses');
        var completionRateEl = document.getElementById('completionRate');
        var totalHoursEl = document.getElementById('totalHours');
        if (totalCoursesEl)
            totalCoursesEl.textContent = totalCourses.toString();
        if (completionRateEl)
            completionRateEl.textContent = "".concat(avgCompletion, "%");
        if (totalHoursEl)
            totalHoursEl.textContent = "".concat(totalHours, "h");
    };
    EduLearnApp.prototype.filterCourses = function (filter) {
        var _this = this;
        var coursesGrid = document.getElementById('allCoursesGrid');
        if (coursesGrid) {
            var courses = this.dataStore.getEnrolledCourses();
            switch (filter) {
                case 'in-progress':
                    courses = courses.filter(function (c) { return c.status === 'in-progress'; });
                    break;
                case 'completed':
                    courses = courses.filter(function (c) { return c.status === 'completed'; });
                    break;
                case 'bookmarked':
                    courses = courses.filter(function (c) { return c.bookmarked; });
                    break;
            }
            coursesGrid.innerHTML = courses
                .map(function (course) { return _this.createCourseCard(course); })
                .join('');
            this.attachCourseCardListeners(coursesGrid);
        }
    };
    EduLearnApp.prototype.filterByCategory = function (category) {
        var _this = this;
        var coursesGrid = document.getElementById('allCoursesGrid');
        if (coursesGrid) {
            var courses = this.dataStore.getEnrolledCourses()
                .filter(function (c) { return c.category.toLowerCase() === category.toLowerCase(); });
            coursesGrid.innerHTML = courses
                .map(function (course) { return _this.createCourseCard(course); })
                .join('');
            this.attachCourseCardListeners(coursesGrid);
        }
    };
    EduLearnApp.prototype.searchCourses = function (query) {
        var _this = this;
        if (!query.trim()) {
            this.renderCoursesView();
            return;
        }
        var coursesGrid = document.getElementById('allCoursesGrid');
        if (coursesGrid && this.currentView === 'courses') {
            var courses = this.dataStore.getCourses().filter(function (c) {
                return c.title.toLowerCase().includes(query.toLowerCase()) ||
                    c.category.toLowerCase().includes(query.toLowerCase()) ||
                    c.instructor.toLowerCase().includes(query.toLowerCase());
            });
            coursesGrid.innerHTML = courses
                .map(function (course) { return _this.createCourseCard(course); })
                .join('');
            this.attachCourseCardListeners(coursesGrid);
        }
    };
    return EduLearnApp;
}());
// ==================== Initialize App ====================
var app;
document.addEventListener('DOMContentLoaded', function () {
    app = new EduLearnApp();
});
// Make app globally accessible for inline event handlers
window.app = app;
