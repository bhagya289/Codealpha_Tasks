import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    {
      id: 'proj_1',
      title: 'ZenSprint SaaS Launch v2.0',
      description: 'Enterprise Project Management suite with Aurora UI design, AI task generation, and real-time collaboration.',
      category: 'Product Development',
      status: 'Active',
      priority: 'High',
      coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      themeColor: '#4F46E5',
      favorite: true,
      deadline: '2026-08-30',
      milestones: [
        { id: 'm1', title: 'Design System & Aurora Aesthetics', completed: true },
        { id: 'm2', title: 'Kanban Board Drag & Drop', completed: true },
        { id: 'm3', title: 'AI Automation Engine', completed: false }
      ]
    },
    {
      id: 'proj_2',
      title: 'AI Productivity Suite & Copilot',
      description: 'Intelligent task assistant for automated title generation, priority suggestion, and meeting notes summarization.',
      category: 'AI Research',
      status: 'Active',
      priority: 'Urgent',
      coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
      themeColor: '#7C3AED',
      favorite: true,
      deadline: '2026-09-15',
      milestones: [
        { id: 'm21', title: 'Gemini API Fine-tuning', completed: true }
      ]
    }
  ]);

  const [activeProjectId, setActiveProjectId] = useState('proj_1');
  const [tasks, setTasks] = useState([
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
      assignedName: 'Sarah Chen',
      assignedAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      progress: 100,
      labels: ['Design', 'Frontend', 'Aurora UI'],
      checklist: [
        { id: 'c1', text: 'Define Glassmorphism CSS variables', completed: true },
        { id: 'c2', text: 'Build responsive animated sidebar', completed: true }
      ],
      commentsCount: 3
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
      assignedName: 'Alex Morgan',
      assignedAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      progress: 75,
      labels: ['React', 'Kanban', 'DragNDrop'],
      checklist: [
        { id: 'c3', text: 'Setup column state management', completed: true },
        { id: 'c4', text: 'Implement task drag events', completed: true }
      ],
      commentsCount: 5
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
      assignedName: 'Marcus Vance',
      assignedAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      progress: 90,
      labels: ['WebSockets', 'Socket.io', 'RealTime'],
      checklist: [
        { id: 'c5', text: 'Configure socket server connection', completed: true }
      ],
      commentsCount: 2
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
      assignedName: 'Alex Morgan',
      assignedAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      progress: 20,
      labels: ['AI Copilot', 'Gemini API', 'Productivity'],
      checklist: [
        { id: 'c6', text: 'Create AI Controller route', completed: true }
      ],
      commentsCount: 1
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
      assignedName: 'Sarah Chen',
      assignedAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      progress: 85,
      labels: ['Canvas', 'Whiteboard'],
      checklist: [],
      commentsCount: 4
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  // Load from server API with local fallback
  useEffect(() => {
    axios.get('/api/projects').then(res => {
      if (res.data.success && res.data.projects.length) {
        setProjects(res.data.projects);
      }
    }).catch(() => {});

    axios.get('/api/tasks').then(res => {
      if (res.data.success && res.data.tasks.length) {
        setTasks(res.data.tasks);
      }
    }).catch(() => {});
  }, []);

  const addProject = (projectData) => {
    const newProj = {
      id: `proj_${Date.now()}`,
      status: 'Active',
      favorite: false,
      milestones: [],
      ...projectData
    };
    setProjects(prev => [newProj, ...prev]);
    setActiveProjectId(newProj.id);
    axios.post('/api/projects', newProj).catch(() => {});
  };

  const updateProject = (id, updates) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    axios.put(`/api/projects/${id}`, updates).catch(() => {});
  };

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    setTasks(prev => prev.filter(t => t.projectId !== id));
    axios.delete(`/api/projects/${id}`).catch(() => {});
  };

  const toggleFavoriteProject = (id) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, favorite: !p.favorite } : p));
    axios.patch(`/api/projects/${id}/favorite`).catch(() => {});
  };

  const addTask = (taskData) => {
    const newTask = {
      id: `tsk_${Date.now()}`,
      projectId: activeProjectId,
      status: 'Todo',
      priority: 'Medium',
      progress: 0,
      commentsCount: 0,
      labels: ['Sprint'],
      checklist: [],
      ...taskData
    };
    setTasks(prev => [newTask, ...prev]);
    axios.post('/api/tasks', newTask).catch(() => {});
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const updatedProgress = newStatus === 'Completed' ? 100 : t.progress;
        return { ...t, status: newStatus, progress: updatedProgress };
      }
      return t;
    }));
    axios.put(`/api/tasks/${taskId}`, { status: newStatus }).catch(() => {});
  };

  const updateTask = (id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    axios.put(`/api/tasks/${id}`, updates).catch(() => {});
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    axios.delete(`/api/tasks/${id}`).catch(() => {});
  };

  const activeProject = projects.find(p => p.id === activeProjectId) || projects[0];

  return (
    <ProjectContext.Provider value={{
      projects,
      activeProject,
      activeProjectId,
      setActiveProjectId,
      addProject,
      updateProject,
      deleteProject,
      toggleFavoriteProject,
      tasks,
      addTask,
      updateTaskStatus,
      updateTask,
      deleteTask,
      searchQuery,
      setSearchQuery,
      filterPriority,
      setFilterPriority,
      filterStatus,
      setFilterStatus
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => useContext(ProjectContext);
