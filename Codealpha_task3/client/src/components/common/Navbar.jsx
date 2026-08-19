import React, { useState, useEffect } from 'react';
import { Search, Bell, Sun, Moon, Sparkles, Clock, CloudSun, User, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useSocket } from '../../context/SocketContext';
import { useNavigate } from 'react-router-dom';

export const Navbar = ({ onOpenCommandPalette, onOpenAIGenerator }) => {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { liveNotifications } = useSocket();
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const formattedDate = time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <header className="h-16 px-6 glass-panel border-b border-slate-800/80 flex items-center justify-between z-10 sticky top-0">
      {/* Search Input Trigger */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <button
          onClick={onOpenCommandPalette}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 text-slate-400 hover:text-slate-200 text-sm transition-all shadow-inner"
        >
          <Search className="w-4 h-4 text-indigo-400" />
          <span>Search tasks, projects, commands...</span>
          <kbd className="ml-auto px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-900 border border-slate-700 text-slate-300 rounded-md">
            Ctrl + K
          </kbd>
        </button>
      </div>

      {/* Right Controls: Live Clock, Weather, AI trigger, Theme toggle, Profile */}
      <div className="flex items-center gap-4">
        {/* Live Clock & Weather Widget */}
        <div className="hidden lg:flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-800/40 border border-slate-700/50 text-xs">
          <div className="flex items-center gap-1.5 text-indigo-300 font-mono font-semibold">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            {formattedTime}
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1.5 text-slate-300 font-medium">
            <CloudSun className="w-3.5 h-3.5 text-amber-400" />
            72°F Sunny
          </div>
        </div>

        {/* AI Copilot Quick Trigger */}
        <button
          onClick={onOpenAIGenerator}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium text-xs shadow-md shadow-indigo-500/20 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyan-300" />
          <span>AI Task Assistant</span>
        </button>

        {/* Dark/Light Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50 transition-colors"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(prev => !prev)}
            className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50 transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            {liveNotifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 glass-panel rounded-2xl p-4 shadow-2xl border border-slate-700 z-50">
              <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 mb-3">
                <h3 className="font-bold text-sm text-slate-100">Live Notifications</h3>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold">
                  {liveNotifications.length} New
                </span>
              </div>
              <div className="space-y-2.5 max-h-60 overflow-y-auto">
                {liveNotifications.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">No new notifications. Everything is on track! ✨</p>
                ) : (
                  liveNotifications.map(n => (
                    <div key={n.id} className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/40 text-xs">
                      <p className="text-slate-200 font-medium">{n.text}</p>
                      <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar & Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(prev => !prev)}
            className="flex items-center gap-3 p-1 rounded-full hover:bg-slate-800/50 transition-colors"
          >
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt={user?.name || 'User'}
              className="w-9 h-9 rounded-full object-cover border-2 border-indigo-500/60 shadow-md"
            />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 glass-panel rounded-2xl p-2 shadow-2xl border border-slate-700 z-50">
              <div className="p-3 border-b border-slate-700/60 mb-1">
                <p className="font-bold text-sm text-white">{user?.name || 'Alex Morgan'}</p>
                <p className="text-xs text-slate-400 truncate">{user?.email || 'alex@zensprint.io'}</p>
                <span className="inline-block mt-1 text-[10px] px-2 py-0.5 bg-indigo-500/20 text-indigo-300 font-bold rounded-md">
                  {user?.role || 'Admin'}
                </span>
              </div>
              <button
                onClick={() => { navigate('/app/settings'); setShowUserMenu(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-xl transition-colors"
              >
                <SettingsIcon className="w-4 h-4 text-indigo-400" /> Account Settings
              </button>
              <button
                onClick={() => { logout(); navigate('/auth'); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4 text-rose-400" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
