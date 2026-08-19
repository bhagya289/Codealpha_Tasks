import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MessageSquare, CheckSquare, AlertCircle, MoreHorizontal, User } from 'lucide-react';

export const TaskCard = ({ task, onClick, onDragStart, onDragOver, onDrop }) => {
  const priorityColors = {
    Urgent: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    High: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    Medium: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    Low: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
  };

  const completedChecklist = task.checklist ? task.checklist.filter(c => c.completed).length : 0;
  const totalChecklist = task.checklist ? task.checklist.length : 0;

  return (
    <motion.div
      layout
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, task.status)}
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={() => onClick(task)}
      className="glass-card rounded-2xl p-4 cursor-grab active:cursor-grabbing border border-slate-700/50 hover:border-indigo-500/50 transition-all shadow-lg hover:shadow-indigo-500/10 group relative"
    >
      {/* Priority Badge & Category Tag */}
      <div className="flex items-center justify-between mb-2">
        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md border ${priorityColors[task.priority] || priorityColors.Medium}`}>
          {task.priority}
        </span>
        <span className="text-[11px] font-medium text-slate-400">{task.category || 'Feature'}</span>
      </div>

      {/* Task Title */}
      <h4 className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-2 mb-2">
        {task.title}
      </h4>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800/80 rounded-full h-1.5 mb-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 h-full rounded-full transition-all duration-300"
          style={{ width: `${task.progress || 0}%` }}
        />
      </div>

      {/* Task Metadata Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          {/* Due Date */}
          <div className="flex items-center gap-1 text-[11px]">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString([], { month: 'short', day: 'numeric' }) : 'No date'}</span>
          </div>

          {/* Checklist Counter */}
          {totalChecklist > 0 && (
            <div className="flex items-center gap-1 text-[11px]">
              <CheckSquare className="w-3.5 h-3.5 text-indigo-400" />
              <span>{completedChecklist}/{totalChecklist}</span>
            </div>
          )}

          {/* Comments Count */}
          {task.commentsCount > 0 && (
            <div className="flex items-center gap-1 text-[11px]">
              <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
              <span>{task.commentsCount}</span>
            </div>
          )}
        </div>

        {/* Assigned Avatar */}
        <img
          src={task.assignedAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
          alt={task.assignedName || 'Assignee'}
          className="w-6 h-6 rounded-full object-cover border border-indigo-400/40"
        />
      </div>
    </motion.div>
  );
};
