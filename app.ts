// ==================== Interfaces and Types ====================
interface Course {
    id: string;
    title: string;
    category: string;
    instructor: string;
    description: string;
    thumbnail: string;
    rating: number;
    duration: string;
    lessons: Lesson[];
    progress: number;
    enrolled: boolean;
    bookmarked: boolean;
    status: 'not-started' | 'in-progress' | 'completed';
}

interface Lesson {
    id: string;
    title: string;
    duration: string;
    type: 'video' | 'quiz' | 'assignment' | 'reading';
    completed: boolean;
    locked: boolean;
    content?: string;
}

interface Assignment {
    id: string;
    title: string;
    courseId: string;
    courseName: string;
    dueDate: Date;
    type: 'assignment' | 'quiz' | 'project';
    status: 'pending' | 'submitted' | 'graded';
}

interface ChatMessage {
    id: string;
    author: string;
    avatar: string;
    message: string;
    timestamp: Date;
}

interface Participant {
    id: string;
    name: string;
    avatar: string;
    role: 'student' | 'instructor' | 'ta';
    status: 'online' | 'offline';
}

// ==================== Data Store ====================
class DataStore {
    private courses: Course[] = [];
    private assignments: Assignment[] = [];
    private messages: ChatMessage[] = [];
    private participants: Participant[] = [];

    constructor() {
        this.initializeSampleData();
    }

    private initializeSampleData(): void {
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
    }

    getCourses(): Course[] {
        return this.courses;
    }

    getCourseById(id: string): Course | undefined {
        return this.courses.find(course => course.id === id);
    }

    getEnrolledCourses(): Course[] {
        return this.courses.filter(course => course.enrolled);
    }

    getInProgressCourses(): Course[] {
        return this.courses.filter(course => course.status === 'in-progress');
    }

    getAssignments(): Assignment[] {
        return this.assignments;
    }

    getMessages(): ChatMessage[] {
        return this.messages;
    }

    addMessage(message: ChatMessage): void {
        this.messages.push(message);
    }

    getParticipants(): Participant[] {
        return this.participants;
    }
}

// ==================== App Controller ====================
class EduLearnApp {
    private dataStore: DataStore;
    private currentView: string = 'dashboard';
    private selectedCourse: Course | null = null;

    constructor() {
        this.dataStore = new DataStore();
        this.init();
    }

    private init(): void {
        this.setupEventListeners();
        this.renderDashboard();
        this.updateStats();
    }

    private setupEventListeners(): void {
        // Navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const target = e.currentTarget as HTMLElement;
                const view = target.dataset.view;
                if (view) {
                    this.switchView(view);
                    this.updateActiveNav(target);
                }
            });
        });

        // Sidebar filters
        const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
        sidebarLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = e.currentTarget as HTMLElement;
                this.updateActiveSidebar(target);
                
                const filter = target.dataset.filter;
                const category = target.dataset.category;
                
                if (filter) {
                    this.filterCourses(filter);
                } else if (category) {
                    this.filterByCategory(category);
                }
            });
        });

        // Back button
        const backBtn = document.getElementById('backToCourses');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.switchView('courses');
            });
        }

        // Chat input
        const chatInput = document.getElementById('chatInput') as HTMLInputElement;
        const chatBtn = chatInput?.nextElementSibling as HTMLButtonElement;
        
        if (chatBtn) {
            chatBtn.addEventListener('click', () => {
                this.sendChatMessage(chatInput.value);
                chatInput.value = '';
            });
        }

        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendChatMessage(chatInput.value);
                    chatInput.value = '';
                }
            });
        }

        // Search
        const searchInput = document.getElementById('searchInput') as HTMLInputElement;
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const query = (e.target as HTMLInputElement).value;
                this.searchCourses(query);
            });
        }

        // Modal close
        const closeModal = document.getElementById('closeModal');
        if (closeModal) {
            closeModal.addEventListener('click', () => {
                this.closeModal();
            });
        }
    }

    private switchView(view: string): void {
        this.currentView = view;
        
        // Hide all views
        const views = document.querySelectorAll('.view-container');
        views.forEach(v => v.classList.remove('active'));

        // Show selected view
        const selectedView = document.getElementById(`${view}-view`);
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
    }

    private updateActiveNav(activeItem: HTMLElement): void {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));
        activeItem.classList.add('active');
    }

    private updateActiveSidebar(activeItem: HTMLElement): void {
        const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
        sidebarLinks.forEach(link => link.classList.remove('active'));
        activeItem.classList.add('active');
    }

    private renderDashboard(): void {
        // Continue Learning Section
        const continueGrid = document.getElementById('continueLearnigGrid');
        if (continueGrid) {
            const inProgressCourses = this.dataStore.getInProgressCourses();
            continueGrid.innerHTML = inProgressCourses
                .slice(0, 3)
                .map(course => this.createCourseCard(course))
                .join('');
            
            this.attachCourseCardListeners(continueGrid);
        }

        // Recommended Courses
        const recommendedGrid = document.getElementById('recommendedGrid');
        if (recommendedGrid) {
            const allCourses = this.dataStore.getCourses();
            const notEnrolled = allCourses.filter(c => !c.enrolled);
            recommendedGrid.innerHTML = notEnrolled
                .slice(0, 3)
                .map(course => this.createCourseCard(course))
                .join('');
            
            this.attachCourseCardListeners(recommendedGrid);
        }

        // Upcoming Deadlines
        const deadlinesList = document.getElementById('deadlinesList');
        if (deadlinesList) {
            const assignments = this.dataStore.getAssignments();
            deadlinesList.innerHTML = assignments
                .map(assignment => this.createDeadlineItem(assignment))
                .join('');
        }
    }

    private renderCoursesView(): void {
        const coursesGrid = document.getElementById('allCoursesGrid');
        if (coursesGrid) {
            const enrolledCourses = this.dataStore.getEnrolledCourses();
            coursesGrid.innerHTML = enrolledCourses
                .map(course => this.createCourseCard(course))
                .join('');
            
            this.attachCourseCardListeners(coursesGrid);
        }
    }

    private renderClassroom(): void {
        // Render chat messages
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
            const messages = this.dataStore.getMessages();
            chatMessages.innerHTML = messages
                .map(msg => this.createChatMessage(msg))
                .join('');
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        // Render participants
        const participantsGrid = document.getElementById('participantsGrid');
        if (participantsGrid) {
            const participants = this.dataStore.getParticipants();
            participantsGrid.innerHTML = participants
                .map(p => this.createParticipantCard(p))
                .join('');
        }
    }

    private createCourseCard(course: Course): string {
        const progressColor = course.progress === 100 ? 'var(--success-color)' : 
                             course.progress > 0 ? 'var(--primary-color)' : 'var(--text-tertiary)';
        
        const statusBadge = course.status === 'completed' ? '<span class="course-badge">✓ Completed</span>' :
                           course.status === 'in-progress' ? '<span class="course-badge">In Progress</span>' : '';

        return `
            <div class="course-card" data-course-id="${course.id}">
                <div class="course-thumbnail">
                    ${statusBadge}
                    <div style="font-size: 4rem;">${course.thumbnail}</div>
                </div>
                <div class="course-content">
                    <span class="course-category">${course.category}</span>
                    <h3 class="course-title">${course.title}</h3>
                    <div class="course-instructor">
                        <i class="fas fa-user"></i>
                        <span>${course.instructor}</span>
                    </div>
                    ${course.enrolled ? `
                        <div class="course-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${course.progress}%; background: ${progressColor}"></div>
                            </div>
                            <div class="progress-text">
                                <span>${course.progress}% Complete</span>
                                <span>${course.lessons.filter(l => l.completed).length}/${course.lessons.length} Lessons</span>
                            </div>
                        </div>
                    ` : ''}
                    <div class="course-meta">
                        <div class="course-rating">
                            <i class="fas fa-star"></i>
                            <span>${course.rating}</span>
                        </div>
                        <div class="course-duration">
                            <i class="fas fa-clock"></i>
                            <span>${course.duration}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    private createDeadlineItem(assignment: Assignment): string {
        const icons = {
            quiz: '📝',
            assignment: '📄',
            project: '🎯'
        };

        const dueDate = assignment.dueDate;
        const day = dueDate.getDate();
        const month = dueDate.toLocaleString('default', { month: 'short' });

        return `
            <div class="deadline-item">
                <div class="deadline-icon">${icons[assignment.type]}</div>
                <div class="deadline-info">
                    <div class="deadline-title">${assignment.title}</div>
                    <div class="deadline-course">${assignment.courseName}</div>
                </div>
                <div class="deadline-date">
                    <div class="deadline-day">${day}</div>
                    <div class="deadline-month">${month}</div>
                </div>
            </div>
        `;
    }

    private createChatMessage(message: ChatMessage): string {
        const time = message.timestamp.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });

        return `
            <div class="chat-message">
                <img src="${message.avatar}" alt="${message.author}" class="chat-avatar">
                <div class="chat-content">
                    <div class="chat-author">${message.author}</div>
                    <div class="chat-text">${message.message}</div>
                    <div class="chat-time">${time}</div>
                </div>
            </div>
        `;
    }

    private createParticipantCard(participant: Participant): string {
        const roleIcons = {
            instructor: '👨‍🏫',
            ta: '🎓',
            student: '👨‍🎓'
        };

        return `
            <div class="participant-card">
                <img src="${participant.avatar}" alt="${participant.name}" class="participant-avatar">
                <div class="participant-name">${participant.name}</div>
                <div class="participant-status">${roleIcons[participant.role]} ${participant.role}</div>
            </div>
        `;
    }

    private attachCourseCardListeners(container: HTMLElement): void {
        const cards = container.querySelectorAll('.course-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const courseId = (card as HTMLElement).dataset.courseId;
                if (courseId) {
                    this.showCourseDetail(courseId);
                }
            });
        });
    }

    private showCourseDetail(courseId: string): void {
        const course = this.dataStore.getCourseById(courseId);
        if (!course) return;

        this.selectedCourse = course;
        
        const detailContent = document.getElementById('courseDetailContent');
        if (detailContent) {
            detailContent.innerHTML = `
                <div class="course-detail">
                    <div class="course-header">
                        <div class="course-header-content">
                            <h1>${course.title}</h1>
                            <p>${course.description}</p>
                            <div class="course-header-meta">
                                <div><i class="fas fa-user"></i> ${course.instructor}</div>
                                <div><i class="fas fa-star"></i> ${course.rating} Rating</div>
                                <div><i class="fas fa-clock"></i> ${course.duration}</div>
                                <div><i class="fas fa-book"></i> ${course.lessons.length} Lessons</div>
                            </div>
                        </div>
                    </div>
                    <div class="course-body">
                        <div class="course-tabs">
                            <button class="tab-btn active" data-tab="lessons">
                                <i class="fas fa-list"></i> Lessons
                            </button>
                            <button class="tab-btn" data-tab="overview">
                                <i class="fas fa-info-circle"></i> Overview
                            </button>
                            <button class="tab-btn" data-tab="resources">
                                <i class="fas fa-download"></i> Resources
                            </button>
                        </div>
                        <div class="tab-content">
                            <div class="lessons-list">
                                ${course.lessons.map((lesson, index) => `
                                    <div class="lesson-item ${lesson.completed ? 'completed' : ''}" data-lesson-id="${lesson.id}">
                                        <div class="lesson-number">${index + 1}</div>
                                        <div class="lesson-details">
                                            <div class="lesson-title">${lesson.title}</div>
                                            <div class="lesson-duration">
                                                <i class="fas fa-${this.getLessonIcon(lesson.type)}"></i>
                                                ${lesson.duration}
                                            </div>
                                        </div>
                                        <div class="lesson-status ${lesson.completed ? 'completed' : lesson.locked ? 'locked' : ''}">
                                            ${lesson.completed ? '<i class="fas fa-check"></i> Completed' : 
                                              lesson.locked ? '<i class="fas fa-lock"></i> Locked' : 
                                              '<i class="fas fa-play"></i> Start'}
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;

            // Attach lesson click listeners
            const lessonItems = detailContent.querySelectorAll('.lesson-item');
            lessonItems.forEach(item => {
                item.addEventListener('click', () => {
                    const lessonId = (item as HTMLElement).dataset.lessonId;
                    if (lessonId && !item.classList.contains('locked')) {
                        this.playLesson(lessonId);
                    }
                });
            });
        }

        this.switchView('course-detail');
    }

    private getLessonIcon(type: string): string {
        const icons: Record<string, string> = {
            video: 'video',
            quiz: 'question-circle',
            assignment: 'file-alt',
            reading: 'book'
        };
        return icons[type] || 'play';
    }

    private playLesson(lessonId: string): void {
        const modal = document.getElementById('lessonModal');
        const content = document.getElementById('lessonPlayerContent');
        
        if (modal && content && this.selectedCourse) {
            const lesson = this.selectedCourse.lessons.find(l => l.id === lessonId);
            if (lesson) {
                content.innerHTML = `
                    <div style="padding: 2rem;">
                        <h2 style="margin-bottom: 1rem;">${lesson.title}</h2>
                        <div style="width: 100%; height: 500px; background: linear-gradient(135deg, #1e293b, #334155); 
                                    border-radius: 10px; display: flex; align-items: center; justify-content: center;
                                    color: white; font-size: 3rem;">
                            <i class="fas fa-${this.getLessonIcon(lesson.type)}"></i>
                        </div>
                        <div style="margin-top: 2rem;">
                            <p style="color: var(--text-secondary); line-height: 1.8;">
                                This is where the ${lesson.type} content would be displayed. 
                                In a full implementation, this would show video players, interactive quizzes, 
                                reading materials, or assignment submissions based on the lesson type.
                            </p>
                        </div>
                        <div style="margin-top: 2rem; display: flex; gap: 1rem;">
                            <button class="btn-primary" onclick="app.markLessonComplete('${lessonId}')">
                                <i class="fas fa-check"></i> Mark as Complete
                            </button>
                            <button class="btn-secondary" onclick="app.closeModal()">
                                Close
                            </button>
                        </div>
                    </div>
                `;
                modal.classList.add('active');
            }
        }
    }

    public markLessonComplete(lessonId: string): void {
        if (this.selectedCourse) {
            const lesson = this.selectedCourse.lessons.find(l => l.id === lessonId);
            if (lesson) {
                lesson.completed = true;
                
                // Update course progress
                const completed = this.selectedCourse.lessons.filter(l => l.completed).length;
                this.selectedCourse.progress = Math.round((completed / this.selectedCourse.lessons.length) * 100);
                
                if (this.selectedCourse.progress === 100) {
                    this.selectedCourse.status = 'completed';
                } else if (this.selectedCourse.progress > 0) {
                    this.selectedCourse.status = 'in-progress';
                }

                this.closeModal();
                this.showCourseDetail(this.selectedCourse.id);
                this.updateStats();
            }
        }
    }

    public closeModal(): void {
        const modal = document.getElementById('lessonModal');
        if (modal) {
            modal.classList.remove('active');
        }
    }

    private sendChatMessage(message: string): void {
        if (message.trim()) {
            const newMessage: ChatMessage = {
                id: `m${Date.now()}`,
                author: 'John Doe',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
                message: message,
                timestamp: new Date()
            };

            this.dataStore.addMessage(newMessage);
            
            const chatMessages = document.getElementById('chatMessages');
            if (chatMessages) {
                chatMessages.innerHTML += this.createChatMessage(newMessage);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
        }
    }

    private updateStats(): void {
        const courses = this.dataStore.getEnrolledCourses();
        const totalCourses = courses.length;
        const totalProgress = courses.reduce((sum, c) => sum + c.progress, 0);
        const avgCompletion = totalCourses > 0 ? Math.round(totalProgress / totalCourses) : 0;
        
        // Calculate total hours (rough estimate)
        const totalHours = courses.reduce((sum, c) => {
            const hours = parseInt(c.duration);
            return sum + (isNaN(hours) ? 0 : hours);
        }, 0);

        const totalCoursesEl = document.getElementById('totalCourses');
        const completionRateEl = document.getElementById('completionRate');
        const totalHoursEl = document.getElementById('totalHours');

        if (totalCoursesEl) totalCoursesEl.textContent = totalCourses.toString();
        if (completionRateEl) completionRateEl.textContent = `${avgCompletion}%`;
        if (totalHoursEl) totalHoursEl.textContent = `${totalHours}h`;
    }

    private filterCourses(filter: string): void {
        const coursesGrid = document.getElementById('allCoursesGrid');
        if (coursesGrid) {
            let courses = this.dataStore.getEnrolledCourses();
            
            switch (filter) {
                case 'in-progress':
                    courses = courses.filter(c => c.status === 'in-progress');
                    break;
                case 'completed':
                    courses = courses.filter(c => c.status === 'completed');
                    break;
                case 'bookmarked':
                    courses = courses.filter(c => c.bookmarked);
                    break;
            }

            coursesGrid.innerHTML = courses
                .map(course => this.createCourseCard(course))
                .join('');
            
            this.attachCourseCardListeners(coursesGrid);
        }
    }

    private filterByCategory(category: string): void {
        const coursesGrid = document.getElementById('allCoursesGrid');
        if (coursesGrid) {
            const courses = this.dataStore.getEnrolledCourses()
                .filter(c => c.category.toLowerCase() === category.toLowerCase());

            coursesGrid.innerHTML = courses
                .map(course => this.createCourseCard(course))
                .join('');
            
            this.attachCourseCardListeners(coursesGrid);
        }
    }

    private searchCourses(query: string): void {
        if (!query.trim()) {
            this.renderCoursesView();
            return;
        }

        const coursesGrid = document.getElementById('allCoursesGrid');
        if (coursesGrid && this.currentView === 'courses') {
            const courses = this.dataStore.getCourses().filter(c => 
                c.title.toLowerCase().includes(query.toLowerCase()) ||
                c.category.toLowerCase().includes(query.toLowerCase()) ||
                c.instructor.toLowerCase().includes(query.toLowerCase())
            );

            coursesGrid.innerHTML = courses
                .map(course => this.createCourseCard(course))
                .join('');
            
            this.attachCourseCardListeners(coursesGrid);
        }
    }
}

// ==================== Initialize App ====================
let app: EduLearnApp;

document.addEventListener('DOMContentLoaded', () => {
    app = new EduLearnApp();
});

// Make app globally accessible for inline event handlers
(window as any).app = app;
