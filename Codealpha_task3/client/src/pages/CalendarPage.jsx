import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

export const CalendarPage = () => {
  const { tasks } = useProjects();
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between p-6 glass-panel rounded-3xl border border-slate-800">
        <div className="flex items-center gap-3">
          <CalendarIcon className="w-5 h-5 text-indigo-400" />
          <h2 className="text-lg font-extrabold text-white">
            {currentDate.toLocaleDateString([], { month: 'long', year: 'numeric' })}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300"
          >
            Today
          </button>
          <button
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Calendar Month Grid */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800">
        <div className="grid grid-cols-7 gap-2 mb-3 text-center text-xs font-extrabold text-indigo-400 uppercase tracking-wider">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {daysArray.map(day => (
            <div key={day} className="h-28 rounded-2xl bg-slate-800/30 border border-slate-700/40 p-2 flex flex-col justify-between hover:border-indigo-500/40 transition-colors">
              <span className="font-mono font-bold text-xs text-slate-300">{day}</span>
              {day % 4 === 0 && (
                <div className="p-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-[10px] font-bold truncate">
                  📌 Sprint Release
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
