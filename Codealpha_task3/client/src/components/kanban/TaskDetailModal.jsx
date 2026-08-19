import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, CheckSquare, MessageSquare, Tag, User, Trash2, Send, Plus } from 'lucide-react';
import { useProjects } from '../../context/ProjectContext';
import { useAuth } from '../../context/AuthContext';
import confetti from 'canvas-confetti';

export const TaskDetailModal = ({ task, onClose }) => {
  if (!task) return null;

  const { updateTask, deleteTask } = useProjects();
  const { user } = useAuth();

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState(task.status);
  const [priority, setPriority] = useState(task.priority);
  const [checklist, setChecklist] = useState(task.checklist || []);
  const [newSubtask, setNewSubtask] = useState('');
  const [comments, setComments] = useState([
    {
      id: 'c1',
      userName: 'Sarah Chen',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      text: 'Verified design system color tokens and typography scale.',
      time: '2 hours ago'
    }
  ]);
  const [newComment, setNewComment] = useState('');

  const statuses = ['Todo', 'In Progress', 'Review', 'Testing', 'Completed'];
  const priorities = ['Low', 'Medium', 'High', 'Urgent'];

  const handleToggleChecklist = (id) => {
    const updated = checklist.map(c => {
      if (c.id === id) {
        const nextState = !c.completed;
        if (nextState) confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
        return { ...c, completed: nextState };
      }
      return c;
    });
    setChecklist(updated);

    const completedCount = updated.filter(c => c.completed).length;
    const progress = updated.length ? Math.round((completedCount / updated.length) * 100) : task.progress;
    updateTask(task.id, { checklist: updated, progress });
  };

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!newSubtask.trim()) return;
    const updated = [...checklist, { id: `c_${Date.now()}`, text: newSubtask, completed: false }];
    setChecklist(updated);
    setNewSubtask('');
    updateTask(task.id, { checklist: updated });
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments(prev => [
      ...prev,
      {
        id: `cmt_${Date.now()}`,
        userName: user?.name || 'Alex Morgan',
        userAvatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        text: newComment,
        time: 'Just now'
      }
    ]);
    setNewComment('');
  };

  const handleStatusChange = (newStat) => {
    setStatus(newStat);
    if (newStat === 'Completed') {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    }
    updateTask(task.id, { status: newStat, progress: newStat === 'Completed' ? 100 : task.progress });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-3xl glass-panel rounded-3xl overflow-hidden border border-indigo-500/30 shadow-2xl max-h-[90vh] flex flex-col"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-slate-900/60">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {task.category || 'Task Details'}
              </span>
              <span className="text-xs text-slate-400 font-mono">ID: {task.id}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { deleteTask(task.id); onClose(); }}
                className="p-2 hover:bg-rose-500/20 rounded-xl text-rose-400 transition-colors"
                title="Delete Task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            {/* Title & Description */}
            <div>
              <input
                type="text"
                value={title}
                onChange={(e) => { setTitle(e.target.value); updateTask(task.id, { title: e.target.value }); }}
                className="w-full text-xl font-extrabold bg-transparent text-white border-b border-transparent hover:border-slate-700 focus:border-indigo-500 focus:outline-none pb-1"
              />
              <textarea
                value={description}
                onChange={(e) => { setDescription(e.target.value); updateTask(task.id, { description: e.target.value }); }}
                rows={3}
                placeholder="Add a detailed description..."
                className="w-full mt-3 p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Selectors: Status, Priority, Assignee */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-800/30 border border-slate-700/50">
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1.5">Status</label>
                <select
                  value={status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-semibold focus:outline-none"
                >
                  {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1.5">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => { setPriority(e.target.value); updateTask(task.id, { priority: e.target.value }); }}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-semibold focus:outline-none"
                >
                  {priorities.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1.5">Assigned To</label>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white">
                  <img src={task.assignedAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'} alt="Avatar" className="w-5 h-5 rounded-full" />
                  <span>{task.assignedName || 'Alex Morgan'}</span>
                </div>
              </div>
            </div>

            {/* Checklist Section */}
            <div>
              <h4 className="font-bold text-sm text-slate-200 mb-3 flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-indigo-400" /> Subtask Checklist
              </h4>
              <div className="space-y-2 mb-3">
                {checklist.map(item => (
                  <div key={item.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/70 transition-colors">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => handleToggleChecklist(item.id)}
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                    <span className={`text-xs ${item.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
              <form onSubmit={handleAddSubtask} className="flex items-center gap-2">
                <input
                  type="text"
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  placeholder="Add a new subtask item..."
                  className="flex-1 p-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
                <button type="submit" className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Add
                </button>
              </form>
            </div>

            {/* Threaded Comments */}
            <div>
              <h4 className="font-bold text-sm text-slate-200 mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyan-400" /> Activity & Discussion
              </h4>
              <div className="space-y-3 mb-4">
                {comments.map(c => (
                  <div key={c.id} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-800/30 border border-slate-700/40 text-xs">
                    <img src={c.userAvatar} alt={c.userName} className="w-7 h-7 rounded-full object-cover mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-slate-200">{c.userName}</span>
                        <span className="text-[10px] text-slate-500">{c.time}</span>
                      </div>
                      <p className="text-slate-300">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddComment} className="flex items-center gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment or mention @team..."
                  className="flex-1 p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
                />
                <button type="submit" className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5" /> Post
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
