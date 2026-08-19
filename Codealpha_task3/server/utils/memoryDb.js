import bcrypt from 'bcryptjs';

// High-performance in-memory database store for out-of-the-box operation
class MemoryDatabase {
  constructor() {
    this.users = [];
    this.projects = [];
    this.tasks = [];
    this.teams = [];
    this.comments = [];
    this.notifications = [];
    this.activities = [];
    this.habits = [];
    this.goals = [];
    this.seedInitialData();
  }

  async seedInitialData() {
    const passwordHash = await bcrypt.hash('password123', 10);
    
    // Seed Demo Users
    const demoUser = {
      id: 'usr_demo',
      name: 'Alex Morgan',
      email: 'alex@zensprint.io',
      password: passwordHash,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      role: 'Admin',
      department: 'Product Architecture',
      skills: ['React', 'Node.js', 'System Design', 'UI/UX'],
      bio: 'Lead Architect & Product Strategist at ZenSprint.',
      xp: 2450,
      streak: 12,
      badges: ['Sprint Master', 'Early Bird', 'AI Pioneer', 'Bug Hunter', 'Top Performer'],
      createdAt: new Date().toISOString()
    };

    const teamUser1 = {
      id: 'usr_2',
      name: 'Sarah Chen',
      email: 'sarah@zensprint.io',
      password: passwordHash,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      role: 'Manager',
      department: 'Frontend Engineering',
      skills: ['Framer Motion', 'Tailwind', 'Accessibility'],
      bio: 'Crafting pixel-perfect aurora interface experiences.',
      xp: 1890,
      streak: 8,
      badges: ['UI Wizard', 'Code Ninja'],
      createdAt: new Date().toISOString()
    };

    const teamUser2 = {
      id: 'usr_3',
      name: 'Marcus Vance',
      email: 'marcus@zensprint.io',
      password: passwordHash,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      role: 'Member',
      department: 'Backend & Infrastructure',
      skills: ['Express', 'MongoDB', 'Socket.io', 'Docker'],
      bio: 'Real-time WebSocket & Scalable Microservices Engineer.',
      xp: 1420,
      streak: 5,
      badges: ['Database Guru'],
      createdAt: new Date().toISOString()
    };

    this.users.push(demoUser, teamUser1, teamUser2);

    // Seed Demo Projects
    const project1 = {
      id: 'proj_1',
      title: 'ZenSprint SaaS Launch v2.0',
      description: 'Enterprise Project Management suite with Aurora UI design, AI task generation, and real-time collaboration.',
      category: 'Product Development',
      status: 'Active',
      priority: 'High',
      coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      themeColor: '#4F46E5',
      favorite: true,
      archived: false,
      deadline: '2026-08-30',
      ownerId: 'usr_demo',
      members: ['usr_demo', 'usr_2', 'usr_3'],
      milestones: [
        { id: 'm1', title: 'Design System & Aurora Aesthetics', completed: true, dueDate: '2026-08-05' },
        { id: 'm2', title: 'Kanban Board Drag & Drop', completed: true, dueDate: '2026-08-12' },
        { id: 'm3', title: 'AI Automation Engine', completed: false, dueDate: '2026-08-20' },
        { id: 'm4', title: 'Production Launch', completed: false, dueDate: '2026-08-30' }
      ],
      createdAt: new Date().toISOString()
    };

    const project2 = {
      id: 'proj_2',
      title: 'AI Productivity Suite & Copilot',
      description: 'Intelligent task assistant for automated title generation, priority suggestion, and meeting notes summarization.',
      category: 'AI Research',
      status: 'Active',
      priority: 'Urgent',
      coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
      themeColor: '#7C3AED',
      favorite: true,
      archived: false,
      deadline: '2026-09-15',
      ownerId: 'usr_demo',
      members: ['usr_demo', 'usr_2'],
      milestones: [
        { id: 'm21', title: 'Gemini API Fine-tuning', completed: true, dueDate: '2026-08-10' },
        { id: 'm22', title: 'Voice-to-Task Transcription', completed: false, dueDate: '2026-08-25' }
      ],
      createdAt: new Date().toISOString()
    };

    const project3 = {
      id: 'proj_3',
      title: 'Mobile App React Native Port',
      description: 'Cross-platform iOS and Android companion app with offline mode and instant push notifications.',
      category: 'Mobile App',
      status: 'Planning',
      priority: 'Medium',
      coverImage: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800',
      themeColor: '#06B6D4',
      favorite: false,
      archived: false,
      deadline: '2026-10-01',
      ownerId: 'usr_demo',
      members: ['usr_demo', 'usr_3'],
      milestones: [],
      createdAt: new Date().toISOString()
    };

    this.projects.push(project1, project2, project3);

    // Seed Tasks
    const tasksData = [
      {
        id: 'tsk_1',
        projectId: 'proj_1',
        title: 'Design Glassmorphism Component Library',
        description: 'Create reusable GlassCard, AuroraBg, NeonButton, and floating glow elements in Tailwind CSS.',
        status: 'Completed',
        priority: 'High',
        category: 'UI/UX',
        dueDate: '2026-08-02',
        dueTime: '16:00',
        assignedTo: 'usr_2',
        progress: 100,
        labels: ['Design', 'Frontend', 'Aurora UI'],
        checklist: [
          { id: 'chk_1', text: 'Define Glassmorphism CSS variables', completed: true },
          { id: 'chk_2', text: 'Build responsive animated sidebar', completed: true },
          { id: 'chk_3', text: 'Add interactive ripple click feedback', completed: true }
        ],
        commentsCount: 3,
        createdAt: new Date().toISOString()
      },
      {
        id: 'tsk_2',
        projectId: 'proj_1',
        title: 'Implement Multi-Column Kanban Board',
        description: 'Build responsive drag-and-drop board with auto-save, status transitions, and priority color badges.',
        status: 'In Progress',
        priority: 'Urgent',
        category: 'Feature',
        dueDate: '2026-08-10',
        dueTime: '18:00',
        assignedTo: 'usr_demo',
        progress: 75,
        labels: ['React', 'Kanban', 'DragNDrop'],
        checklist: [
          { id: 'chk_4', text: 'Setup column state management', completed: true },
          { id: 'chk_5', text: 'Implement task drag events', completed: true },
          { id: 'chk_6', text: 'Connect real-time socket emit on drop', completed: false }
        ],
        commentsCount: 5,
        createdAt: new Date().toISOString()
      },
      {
        id: 'tsk_3',
        projectId: 'proj_1',
        title: 'Socket.io Real-Time Collaboration Engine',
        description: 'Set up real-time socket handlers for live task movements, presence indicators, and notification broadcasts.',
        status: 'Review',
        priority: 'High',
        category: 'Backend',
        dueDate: '2026-08-14',
        dueTime: '12:00',
        assignedTo: 'usr_3',
        progress: 90,
        labels: ['WebSockets', 'Socket.io', 'RealTime'],
        checklist: [
          { id: 'chk_7', text: 'Configure socket server connection', completed: true },
          { id: 'chk_8', text: 'Emit typing status and active users', completed: true },
          { id: 'chk_9', text: 'Broadcast task updates to project channel', completed: false }
        ],
        commentsCount: 2,
        createdAt: new Date().toISOString()
      },
      {
        id: 'tsk_4',
        projectId: 'proj_1',
        title: 'Integrate AI Task & Summary Generator',
        description: 'Connect Gemini AI endpoints to generate smart subtasks, estimate effort, and write meeting summaries.',
        status: 'Todo',
        priority: 'High',
        category: 'AI',
        dueDate: '2026-08-18',
        dueTime: '17:00',
        assignedTo: 'usr_demo',
        progress: 20,
        labels: ['AI Copilot', 'Gemini API', 'Productivity'],
        checklist: [
          { id: 'chk_10', text: 'Create AI Controller route', completed: true },
          { id: 'chk_11', text: 'Build AI Task Generator Modal', completed: false },
          { id: 'chk_12', text: 'Add voice-to-text prompt parser', completed: false }
        ],
        commentsCount: 1,
        createdAt: new Date().toISOString()
      },
      {
        id: 'tsk_5',
        projectId: 'proj_2',
        title: 'Build Collaborative Canvas Whiteboard',
        description: 'Create interactive whiteboard with drawing tools, shape tools, sticky notes, and image export.',
        status: 'Testing',
        priority: 'Medium',
        category: 'Feature',
        dueDate: '2026-08-22',
        dueTime: '15:00',
        assignedTo: 'usr_2',
        progress: 85,
        labels: ['Canvas', 'Whiteboard', 'Brainstorming'],
        checklist: [
          { id: 'chk_13', text: 'HTML5 Canvas drawing context', completed: true },
          { id: 'chk_14', text: 'Sticky note overlay elements', completed: true },
          { id: 'chk_15', text: 'PNG canvas export handler', completed: true }
        ],
        commentsCount: 4,
        createdAt: new Date().toISOString()
      },
      {
        id: 'tsk_6',
        projectId: 'proj_2',
        title: 'Pomodoro Focus Timer & Habit Tracker',
        description: 'Construct focus mode view with Pomodoro timer, custom sound alerts, habit streak counter, and XP badges.',
        status: 'In Progress',
        priority: 'Low',
        category: 'Productivity',
        dueDate: '2026-08-25',
        dueTime: '19:00',
        assignedTo: 'usr_demo',
        progress: 60,
        labels: ['Gamification', 'Pomodoro', 'Streaks'],
        checklist: [
          { id: 'chk_16', text: 'Countdown interval timer logic', completed: true },
          { id: 'chk_17', text: 'Habit grid heatmap component', completed: true },
          { id: 'chk_18', text: 'XP points multiplier calculations', completed: false }
        ],
        commentsCount: 0,
        createdAt: new Date().toISOString()
      }
    ];

    this.tasks.push(...tasksData);

    // Seed Comments
    this.comments.push(
      {
        id: 'cmt_1',
        taskId: 'tsk_2',
        userId: 'usr_2',
        userName: 'Sarah Chen',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        text: 'The glassmorphism card animations look phenomenal! Dragging feel is super crisp.',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        id: 'cmt_2',
        taskId: 'tsk_2',
        userId: 'usr_demo',
        userName: 'Alex Morgan',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        text: 'Awesome work Sarah! Make sure to verify column auto-saving on drop.',
        createdAt: new Date(Date.now() - 3600000 * 1).toISOString()
      }
    );

    // Seed Notifications
    this.notifications.push(
      {
        id: 'notif_1',
        userId: 'usr_demo',
        title: 'New Milestone Reached! 🎉',
        message: 'ZenSprint SaaS Launch v2.0 design system milestone completed.',
        type: 'success',
        read: false,
        createdAt: new Date(Date.now() - 1800000).toISOString()
      },
      {
        id: 'notif_2',
        userId: 'usr_demo',
        title: 'Task Assigned',
        message: 'Marcus Vance assigned you to Socket.io Real-Time Engine review.',
        type: 'info',
        read: false,
        createdAt: new Date(Date.now() - 7200000).toISOString()
      }
    );

    // Seed Habits
    this.habits.push(
      { id: 'hb_1', userId: 'usr_demo', title: 'Morning Code Review', streak: 12, completedToday: true },
      { id: 'hb_2', userId: 'usr_demo', title: 'Deep Work (2 Hours)', streak: 8, completedToday: true },
      { id: 'hb_3', userId: 'usr_demo', title: 'Clean Architecture Audit', streak: 4, completedToday: false }
    );
  }
}

export const db = new MemoryDatabase();
