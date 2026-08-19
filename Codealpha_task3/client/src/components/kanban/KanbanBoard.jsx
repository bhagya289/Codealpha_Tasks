import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Filter, Search, Download, Sparkles, Layers } from 'lucide-react';
import { TaskCard } from './TaskCard';
import { TaskDetailModal } from './TaskDetailModal';
import { useProjects } from '../../context/ProjectContext';

export const KanbanBoard = ({ onOpenCreateTask, onOpenAIGenerator }) => {
  const {
    tasks,
    activeProject,
    updateTaskStatus,
    searchQuery,
    setSearchQuery,
    filterPriority,
    setFilterPriority
  } = useProjects();

  const [selectedTask, setSelectedTask] = useState(null);
  const [draggedTaskId, setDraggedTaskId] = useState(null);

  const columns = [
    { id: 'Todo', title: 'To Do', color: 'border-slate-600/60 bg-slate-800/20' },
    { id: 'In Progress', title: 'In Progress', color: 'border-indigo-500/60 bg-indigo-950/20' },
    { id: 'Review', title: 'Review', color: 'border-purple-500/60 bg-purple-950/20' },
    { id: 'Testing', title: 'Testing', color: 'border-cyan-500/60 bg-cyan-950/20' },
    { id: 'Completed', title: 'Completed', color: 'border-emerald-500/60 bg-emerald-950/20' }
  ];

  // Drag-and-drop handlers
  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (taskId) {
      updateTaskStatus(taskId, targetStatus);
      setDraggedTaskId(null);
    }
  };

  // Filter tasks for active project
  const projectTasks = tasks.filter(t => t.projectId === activeProject?.id || !t.projectId);

  const filteredTasks = projectTasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = filterPriority === 'All' || t.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Board Top Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 glass-panel rounded-2xl border border-slate-800/80">
        <div className="flex items-center gap-3">
          <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: activeProject?.themeColor || '#4F46E5' }} />
          <div>
            <h2 className="font-extrabold text-base text-slate-100">{activeProject?.title || 'Project Board'}</h2>
            <p className="text-xs text-slate-400">{activeProject?.description || 'Active sprint tracking'}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter tasks..."
              className="pl-9 pr-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 w-44"
            />
          </div>

          {/* Priority Filter Dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-700/60 text-xs text-slate-300">
            <Filter className="w-3.5 h-3.5 text-indigo-400" />
            <span>Priority:</span>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="bg-transparent font-semibold focus:outline-none text-indigo-300"
            >
              <option value="All">All</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* AI Task Generator Trigger */}
          <button
            onClick={onOpenAIGenerator}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 text-xs font-bold transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>AI Generate Task</span>
          </button>

          {/* Create Task Button */}
          <button
            onClick={onOpenCreateTask}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Task
          </button>
        </div>
      </div>

      {/* Multi-Column Drag & Drop Kanban Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 flex-1 overflow-x-auto pb-4">
        {columns.map(col => {
          const colTasks = filteredTasks.filter(t => t.status === col.id);

          return (
            <div
              key={col.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
              className={`flex flex-col rounded-3xl p-3 border ${col.color} backdrop-blur-md min-h-[500px] transition-all`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3 px-2 py-1">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-xs tracking-wide text-slate-200">{col.title}</span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                    {colTasks.length}
                  </span>
                </div>
                <button
                  onClick={onOpenCreateTask}
                  className="p-1 hover:bg-slate-700/50 rounded-lg text-slate-400 hover:text-slate-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Column Task List */}
              <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                {colTasks.length === 0 ? (
                  <div className="h-32 border-2 border-dashed border-slate-800/80 rounded-2xl flex flex-col items-center justify-center text-slate-600 text-xs">
                    <span>Drop task here</span>
                  </div>
                ) : (
                  colTasks.map(t => (
                    <TaskCard
                      key={t.id}
                      task={t}
                      onClick={setSelectedTask}
                      onDragStart={handleDragStart}
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Task Details Modal */}
      {selectedTask && (
        <TaskDetailModal task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </div>
  );
};
