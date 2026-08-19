import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, CheckSquare, BarChart3, Clock, PenTool, Calendar, Settings, Plus, Flame, Sparkles, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { useProjects } from '../../context/ProjectContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = ({ onOpenCreateProject, onOpenAIGenerator }) => {
  const { projects, activeProjectId, setActiveProjectId } = useProjects();
  const { sidebarCollapsed, toggleSidebar } = useTheme();
  const { user } = useAuth();

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/app/dashboard' },
    { label: 'Kanban Board', icon: CheckSquare, path: '/app/tasks' },
    { label: 'Analytics', icon: BarChart3, path: '/app/analytics' },
    { label: 'Productivity', icon: Clock, path: '/app/productivity' },
    { label: 'Whiteboard', icon: PenTool, path: '/app/whiteboard' },
    { label: 'Calendar', icon: Calendar, path: '/app/calendar' },
    { label: 'Settings', icon: Settings, path: '/app/settings' },
  ];

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 80 : 260 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex flex-col h-screen glass-panel border-r border-slate-800/80 z-20 shrink-0 select-none"
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-800/60">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          {!sidebarCollapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                ZenSprint
              </h1>
              <span className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase">Enterprise AI v2.0</span>
            </motion.div>
          )}
        </div>
        <button onClick={toggleSidebar} className="p-1.5 rounded-lg hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors">
          {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/90 to-purple-600/80 text-white shadow-md shadow-indigo-500/20 font-semibold'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                }`
              }
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </div>

        {/* AI Generator Action Button */}
        {!sidebarCollapsed && (
          <button
            onClick={onOpenAIGenerator}
            className="w-full relative group p-3 rounded-2xl bg-gradient-to-r from-purple-900/40 via-indigo-900/40 to-cyan-900/40 border border-purple-500/30 hover:border-purple-400/60 transition-all shadow-lg hover:shadow-purple-500/20 text-left overflow-hidden"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-purple-300 mb-1">
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              AI Copilot Assistant
            </div>
            <p className="text-[11px] text-slate-300 leading-tight">Generate smart tasks, checklist & effort estimates</p>
          </button>
        )}

        {/* Workspace Projects Section */}
        <div className="pt-2">
          {!sidebarCollapsed && (
            <div className="flex items-center justify-between px-3 mb-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Projects ({projects.length})</span>
              <button onClick={onOpenCreateProject} className="p-1 hover:bg-indigo-600/20 rounded-md text-indigo-400 hover:text-indigo-300">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
          <div className="space-y-1">
            {projects.map((proj) => (
              <button
                key={proj.id}
                onClick={() => setActiveProjectId(proj.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  activeProjectId === proj.id
                    ? 'bg-slate-800/80 text-white font-semibold border-l-2 border-indigo-500'
                    : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: proj.themeColor }} />
                  {!sidebarCollapsed && <span className="truncate">{proj.title}</span>}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* User Productivity XP & Streak Footer */}
      {!sidebarCollapsed && user && (
        <div className="p-3 m-3 rounded-2xl glass-card border border-indigo-500/20">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-bold text-slate-200 flex items-center gap-1">
              <Flame className="w-4 h-4 text-amber-400 animate-bounce" /> {user.streak || 12} Day Streak
            </span>
            <span className="text-indigo-400 font-bold">{user.xp || 2450} XP</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-400 via-indigo-500 to-purple-500 rounded-full w-3/4" />
          </div>
        </div>
      )}
    </motion.aside>
  );
};
