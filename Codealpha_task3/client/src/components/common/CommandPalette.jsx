import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutDashboard, CheckSquare, BarChart3, Clock, Sparkles, Settings, ArrowRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../../context/ProjectContext';

export const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { projects, tasks, setActiveProjectId } = useProjects();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose(prev => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        onClose(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase()));
  const filteredProjects = projects.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (path, projectId = null) => {
    if (projectId) setActiveProjectId(projectId);
    navigate(path);
    onClose(false);
    setQuery('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-slate-950/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-full max-w-2xl glass-panel rounded-2xl overflow-hidden border border-indigo-500/30 shadow-2xl shadow-indigo-950/50"
        >
          {/* Search Input Bar */}
          <div className="relative flex items-center px-4 py-4 border-b border-slate-700/60">
            <Search className="w-5 h-5 text-indigo-400 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search projects, tasks, views... (Esc to close)"
              className="w-full bg-transparent text-slate-100 placeholder-slate-400 focus:outline-none text-base font-medium"
              autoFocus
            />
            <button onClick={() => onClose(false)} className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Command List & Results */}
          <div className="max-h-96 overflow-y-auto p-3 space-y-4">
            {/* Quick Navigation Commands */}
            <div>
              <div className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-400/80">Navigation & Views</div>
              <div className="mt-1 space-y-1">
                <button onClick={() => handleSelect('/app/dashboard')} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-indigo-600/20 text-slate-200 hover:text-white text-sm group transition-colors">
                  <span className="flex items-center gap-3"><LayoutDashboard className="w-4 h-4 text-indigo-400" /> Executive Dashboard</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400" />
                </button>

                <button onClick={() => handleSelect('/app/tasks')} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-indigo-600/20 text-slate-200 hover:text-white text-sm group transition-colors">
                  <span className="flex items-center gap-3"><CheckSquare className="w-4 h-4 text-purple-400" /> Kanban Task Board</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
                </button>

                <button onClick={() => handleSelect('/app/analytics')} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-indigo-600/20 text-slate-200 hover:text-white text-sm group transition-colors">
                  <span className="flex items-center gap-3"><BarChart3 className="w-4 h-4 text-cyan-400" /> Velocity & Analytics</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                </button>

                <button onClick={() => handleSelect('/app/productivity')} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-indigo-600/20 text-slate-200 hover:text-white text-sm group transition-colors">
                  <span className="flex items-center gap-3"><Clock className="w-4 h-4 text-emerald-400" /> Pomodoro & Productivity</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400" />
                </button>
              </div>
            </div>

            {/* Filtered Projects */}
            {filteredProjects.length > 0 && (
              <div>
                <div className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-400/80">Matching Projects</div>
                <div className="mt-1 space-y-1">
                  {filteredProjects.map(p => (
                    <button key={p.id} onClick={() => handleSelect('/app/tasks', p.id)} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-purple-600/20 text-slate-200 hover:text-white text-sm group transition-colors">
                      <span className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.themeColor }} />
                        {p.title}
                      </span>
                      <span className="text-xs text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded-md">{p.category}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Filtered Tasks */}
            {filteredTasks.length > 0 && (
              <div>
                <div className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-400/80">Matching Tasks</div>
                <div className="mt-1 space-y-1">
                  {filteredTasks.map(t => (
                    <button key={t.id} onClick={() => handleSelect('/app/tasks')} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-600/20 text-slate-200 hover:text-white text-sm group transition-colors">
                      <span className="flex items-center gap-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                          t.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-300' : 'bg-indigo-500/20 text-indigo-300'
                        }`}>{t.priority}</span>
                        {t.title}
                      </span>
                      <span className="text-xs text-slate-400">{t.status}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-2.5 bg-slate-900/80 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
            <span>Press <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 font-mono text-slate-200">↑</kbd> <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 font-mono text-slate-200">↓</kbd> to navigate</span>
            <span>Press <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 font-mono text-slate-200">Esc</kbd> to dismiss</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
