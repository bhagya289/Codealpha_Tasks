import React, { useState } from 'react';
import { Settings as SettingsIcon, Sun, Moon, Palette, Bell, Volume2, ShieldCheck, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export const SettingsPage = () => {
  const { darkMode, toggleDarkMode, accentColor, setAccentColor, bgTheme, setBgTheme } = useTheme();
  const { user, updateUser } = useAuth();

  const [name, setName] = useState(user?.name || 'Alex Morgan');
  const [department, setDepartment] = useState(user?.department || 'Product Architecture');
  const [bio, setBio] = useState(user?.bio || 'Lead Architect at ZenSprint.');

  const colorPresets = ['#4F46E5', '#7C3AED', '#06B6D4', '#22C55E', '#F59E0B', '#EF4444'];

  const bgPresets = [
    { id: 'sapphire', name: 'Royal Sapphire', desc: 'Deep Navy & Sky Blue Glow', color: 'from-blue-600 to-indigo-900' },
    { id: 'aurora', name: 'Aurora Violet', desc: 'Purple & Indigo Glow', color: 'from-indigo-600 to-purple-900' },
    { id: 'emerald', name: 'Emerald Forest', desc: 'Teal & Emerald Glow', color: 'from-emerald-600 to-teal-900' },
    { id: 'cyberpunk', name: 'Cyberpunk Neon', desc: 'Fuchsia & Pink Glow', color: 'from-fuchsia-600 to-rose-900' },
    { id: 'midnight', name: 'Midnight Obsidian', desc: 'Pure Dark Slate', color: 'from-slate-800 to-black' }
  ];

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateUser({ name, department, bio });
    alert('Profile settings saved!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="p-6 glass-panel rounded-3xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-indigo-400" /> Account & Workspace Preferences
          </h2>
          <p className="text-xs text-slate-400">Customize theme aesthetics, accent colors, and background glow.</p>
        </div>
      </div>

      {/* Theme Customizer Card */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-6">
        <h3 className="font-extrabold text-sm text-slate-100 flex items-center gap-2">
          <Palette className="w-4 h-4 text-purple-400" /> UI Theme & Background Atmosphere Customizer
        </h3>

        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
          <div>
            <span className="font-bold text-xs text-slate-200 block">Dark / Light Mode</span>
            <span className="text-[11px] text-slate-400">Switch between dark aurora theme and light mode</span>
          </div>
          <button
            onClick={toggleDarkMode}
            className="p-3 rounded-2xl bg-slate-900 border border-slate-700 text-slate-200 flex items-center gap-2 text-xs font-bold"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            {darkMode ? 'Dark Aurora Mode' : 'Light Mode'}
          </button>
        </div>

        {/* Background Theme Selector */}
        <div>
          <span className="font-bold text-xs text-slate-200 block mb-3">Background Glow Atmosphere</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {bgPresets.map(preset => (
              <button
                key={preset.id}
                onClick={() => setBgTheme(preset.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all relative overflow-hidden bg-slate-900/60 ${
                  bgTheme === preset.id
                    ? 'border-indigo-400 ring-2 ring-indigo-500/40 shadow-lg shadow-indigo-950/50'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className={`w-full h-8 rounded-xl bg-gradient-to-r ${preset.color} mb-2`} />
                <span className="font-extrabold text-xs text-white block">{preset.name}</span>
                <span className="text-[10px] text-slate-400">{preset.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Accent Color Palette Selector */}
        <div>
          <span className="font-bold text-xs text-slate-200 block mb-2">Accent Highlight Color</span>
          <div className="flex items-center gap-4">
            {colorPresets.map(c => (
              <button
                key={c}
                onClick={() => setAccentColor(c)}
                className={`w-9 h-9 rounded-full border-2 transition-all ${accentColor === c ? 'scale-110 border-white shadow-xl' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* User Profile Form */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800">
        <h3 className="font-extrabold text-sm text-slate-100 mb-4 flex items-center gap-2">
          <User className="w-4 h-4 text-indigo-400" /> Profile Information
        </h3>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};
