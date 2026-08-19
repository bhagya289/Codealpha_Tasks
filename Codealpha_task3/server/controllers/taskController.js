import { db } from '../utils/memoryDb.js';

export const getTasks = async (req, res) => {
  try {
    const { projectId, status, priority } = req.query;
    let filteredTasks = db.tasks;

    if (projectId) {
      filteredTasks = filteredTasks.filter(t => t.projectId === projectId);
    }
    if (status) {
      filteredTasks = filteredTasks.filter(t => t.status === status);
    }
    if (priority) {
      filteredTasks = filteredTasks.filter(t => t.priority === priority);
    }

    res.json({ success: true, tasks: filteredTasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { projectId, title, description, status, priority, category, dueDate, dueTime, assignedTo, labels, checklist } = req.body;

    const newTask = {
      id: `tsk_${Date.now()}`,
      projectId: projectId || 'proj_1',
      title: title || 'Untitled Task',
      description: description || '',
      status: status || 'Todo',
      priority: priority || 'Medium',
      category: category || 'Feature',
      dueDate: dueDate || '2026-08-30',
      dueTime: dueTime || '17:00',
      assignedTo: assignedTo || req.user.id,
      progress: status === 'Completed' ? 100 : 0,
      labels: labels || ['Sprint'],
      checklist: checklist || [],
      commentsCount: 0,
      createdAt: new Date().toISOString()
    };

    db.tasks.push(newTask);

    // Record activity
    db.activities.push({
      id: `act_${Date.now()}`,
      userId: req.user.id,
      userName: req.user.name,
      action: 'created task',
      target: newTask.title,
      timestamp: new Date().toISOString()
    });

    res.status(201).json({ success: true, task: newTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const index = db.tasks.findIndex(t => t.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const updatedTask = { ...db.tasks[index], ...req.body };
    db.tasks[index] = updatedTask;

    res.json({ success: true, task: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = db.tasks.find(t => t.id === id);
    db.tasks = db.tasks.filter(t => t.id !== id);

    res.json({ success: true, message: 'Task deleted', task: deletedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getComments = async (req, res) => {
  try {
    const { taskId } = req.params;
    const comments = db.comments.filter(c => c.taskId === taskId);
    res.json({ success: true, comments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addComment = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { text } = req.body;

    const newComment = {
      id: `cmt_${Date.now()}`,
      taskId,
      userId: req.user.id,
      userName: req.user.name,
      userAvatar: req.user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      text,
      createdAt: new Date().toISOString()
    };

    db.comments.push(newComment);

    const task = db.tasks.find(t => t.id === taskId);
    if (task) {
      task.commentsCount = (task.commentsCount || 0) + 1;
    }

    res.status(201).json({ success: true, comment: newComment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
