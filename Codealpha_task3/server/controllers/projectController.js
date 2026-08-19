import { db } from '../utils/memoryDb.js';

export const getProjects = async (req, res) => {
  try {
    res.json({ success: true, projects: db.projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createProject = async (req, res) => {
  try {
    const { title, description, category, priority, themeColor, coverImage, deadline } = req.body;

    const newProject = {
      id: `proj_${Date.now()}`,
      title: title || 'Untitled Project',
      description: description || '',
      category: category || 'General',
      status: 'Active',
      priority: priority || 'Medium',
      coverImage: coverImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      themeColor: themeColor || '#4F46E5',
      favorite: false,
      archived: false,
      deadline: deadline || '2026-12-31',
      ownerId: req.user.id,
      members: [req.user.id],
      milestones: [],
      createdAt: new Date().toISOString()
    };

    db.projects.push(newProject);
    res.status(201).json({ success: true, project: newProject });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const index = db.projects.findIndex(p => p.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    db.projects[index] = { ...db.projects[index], ...req.body };
    res.json({ success: true, project: db.projects[index] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    db.projects = db.projects.filter(p => p.id !== id);
    db.tasks = db.tasks.filter(t => t.projectId !== id);
    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const toggleFavorite = async (req, res) => {
  try {
    const { id } = req.params;
    const project = db.projects.find(p => p.id === id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });

    project.favorite = !project.favorite;
    res.json({ success: true, favorite: project.favorite, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
