import React from 'react';
import { motion } from 'framer-motion';
import { Zap, CheckSquare, Clock, BarChart3, Users, Flame, AlertCircle, ArrowUpRight, Plus, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProjects } from '../context/ProjectContext';
import { useSocket } from '../context/SocketContext';
import { useNavigate } from 'react-router-dom';

export const DashboardPage = ({ onOpenCreateTask, onOpenAIGenerator }) => {
  const { user } = useAuth();
  const { projects, tasks, activeProject } = useProjects();
  const { onlineUsers } = useSocket();
  const navigate = useNavigate();

  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const pendingTasks = tasks.filter(t => t.status !== 'Completed').length;
  const urgentTasks = tasks.filter(t => t.priority === 'Urgent').length;

  const quote = "Simplicity is about subtracting the obvious and adding the meaningful. Focus on high impact sprints today.";

  return (
    <div className="space-y-6">
      {/* Executive Welcome Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-indigo-500/30 relative overflow-hidden bg-gradient-to-r from-indigo-950/60 via-slate-900/80 to-purple-950/60 shadow-2xl shadow-indigo-950/40"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt={user?.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-400/60 shadow-xl shadow-indigo-500/20"
            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-extrabold text-white">Welcome back, {user?.name || 'Alex Morgan'}! 👋</h1>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                  {user?.role || 'Admin'}
                </span>
              </div>
              <p className="text-xs text-slate-300 italic max-w-xl">"{quote}"</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAIGenerator}
              className="px-4 py-2.5 rounded-2xl bg-purple-600/30 hover:bg-purple-600/40 border border-purple-500/40 text-purple-200 text-xs font-bold flex items-center gap-2 shadow-lg shadow-purple-900/30 transition-all"
            >
              <Sparkles className="w-4 h-4 text-purple-300 animate-pulse" /> AI Assistant
            </button>
            <button
              onClick={onOpenCreateTask}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs flex items-center gap-2 shadow-xl shadow-indigo-600/30 transition-all"
            >
              <Plus className="w-4 h-4" /> New Task
            </button>
          </div>
        </div>
      </motion.div>

      {/* Live Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Stat 1 */}
        <div className="glass-panel p-5 rounded-3xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 block mb-1">Active Projects</span>
            <span className="text-2xl font-extrabold text-white">{projects.length}</span>
            <span className="text-[11px] text-emerald-400 block mt-1 font-medium">↑ 100% Sprint Health</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Zap className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 2 */}
        <div className="glass-panel p-5 rounded-3xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 block mb-1">Completed Tasks</span>
            <span className="text-2xl font-extrabold text-emerald-400">{completedTasks}</span>
            <span className="text-[11px] text-slate-400 block mt-1 font-medium">{pendingTasks} pending tasks</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckSquare className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 3 */}
        <div className="glass-panel p-5 rounded-3xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 block mb-1">Urgent Priority</span>
            <span className="text-2xl font-extrabold text-rose-400">{urgentTasks}</span>
            <span className="text-[11px] text-rose-300 block mt-1 font-medium">Attention required</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 4 */}
        <div className="glass-panel p-5 rounded-3xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 block mb-1">Productivity Score</span>
            <span className="text-2xl font-extrabold text-cyan-400">94 / 100</span>
            <span className="text-[11px] text-cyan-300 block mt-1 font-medium">Top 5% Velocity</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <BarChart3 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Active Project Overview & Team Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Project Milestones Overview */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-extrabold text-base text-slate-100 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: activeProject?.themeColor }} />
                {activeProject?.title}
              </h3>
              <button
                onClick={() => navigate('/app/tasks')}
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                View Kanban Board <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-6">{activeProject?.description}</p>

            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-300 block">Project Milestones</span>
              {activeProject?.milestones?.map(m => (
                <div key={m.id} className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/50 flex items-center justify-between text-xs">
                  <span className={`font-semibold ${m.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                    {m.title}
                  </span>
                  <span className={`font-bold px-2.5 py-1 rounded-lg ${m.completed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                    {m.completed ? 'Completed' : 'In Progress'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Online Team Members & Real-Time Presence */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-extrabold text-sm text-slate-100 flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-400" /> Active Team Presence
            </h3>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Online
            </span>
          </div>

          <div className="space-y-3">
            {[
              { name: 'Alex Morgan', role: 'Lead Architect', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', status: 'In Kanban Board' },
              { name: 'Sarah Chen', role: 'Frontend Lead', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', status: 'Testing Whiteboard' },
              { name: 'Marcus Vance', role: 'Backend Engineer', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', status: 'Editing Sockets' }
            ].map((u, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/30 border border-slate-700/40 text-xs">
                <div className="flex items-center gap-3">
                  <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover border border-indigo-400/40" />
                  <div>
                    <span className="font-bold text-slate-200 block">{u.name}</span>
                    <span className="text-[10px] text-slate-400">{u.role}</span>
                  </div>
                </div>
                <span className="text-[10px] text-indigo-300 font-semibold bg-indigo-500/10 px-2 py-0.5 rounded-md">
                  {u.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
