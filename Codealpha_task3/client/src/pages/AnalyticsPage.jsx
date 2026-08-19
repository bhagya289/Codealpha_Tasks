import React from 'react';
import { AnalyticsCharts } from '../components/analytics/AnalyticsCharts';
import { Download, Sparkles, TrendingUp } from 'lucide-react';

export const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-6 glass-panel rounded-3xl border border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-400" /> Velocity & Analytics Intelligence
          </h2>
          <p className="text-xs text-slate-400">Deep performance analytics and completion metrics across team sprints.</p>
        </div>

        <button
          onClick={() => alert('Exporting Analytics Executive Report PNG...')}
          className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 transition-all"
        >
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      <AnalyticsCharts />
    </div>
  );
};
