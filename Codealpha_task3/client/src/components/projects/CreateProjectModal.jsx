import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FolderPlus, Palette, Image as ImageIcon, Calendar } from 'lucide-react';
import { useProjects } from '../../context/ProjectContext';

export const CreateProjectModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const { addProject } = useProjects();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Product Development');
  const [priority, setPriority] = useState('High');
  const [themeColor, setThemeColor] = useState('#4F46E5');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800');
  const [deadline, setDeadline] = useState('2026-09-30');

  const colors = ['#4F46E5', '#7C3AED', '#06B6D4', '#22C55E', '#F59E0B', '#EF4444'];
  const coverImages = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addProject({ title, description, category, priority, themeColor, coverImage, deadline });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-xl glass-panel rounded-3xl p-6 border border-indigo-500/30 shadow-2xl"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <FolderPlus className="w-5 h-5 text-indigo-400" />
              <h3 className="font-extrabold text-base text-slate-100">Create New Project</h3>
            </div>
            <button onClick={onClose} className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Project Name</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. ZenSprint Mobile iOS Companion"
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                placeholder="Brief project goals and vision..."
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
                >
                  <option value="Product Development">Product Development</option>
                  <option value="AI Research">AI Research</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="Marketing & Design">Marketing & Design</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Deadline Target</label>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            {/* Theme Color Picker */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-indigo-400" /> Theme Accent Color
              </label>
              <div className="flex items-center gap-3">
                {colors.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setThemeColor(c)}
                    className={`w-7 h-7 rounded-full border-2 transition-all ${
                      themeColor === c ? 'scale-110 border-white shadow-lg' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            {/* Cover Image Preset Selector */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-purple-400" /> Cover Graphic Preset
              </label>
              <div className="grid grid-cols-4 gap-2">
                {coverImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt="Cover"
                    onClick={() => setCoverImage(img)}
                    className={`h-14 w-full rounded-xl object-cover cursor-pointer border-2 transition-all ${
                      coverImage === img ? 'border-indigo-500 scale-105' : 'border-slate-800 opacity-60'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-600/30 transition-all mt-4"
            >
              Create Project
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
