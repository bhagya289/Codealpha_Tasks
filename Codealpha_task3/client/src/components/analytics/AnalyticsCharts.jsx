import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Doughnut, Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const AnalyticsCharts = () => {
  // Chart 1: Status Doughnut
  const statusData = {
    labels: ['Todo', 'In Progress', 'Review', 'Testing', 'Completed'],
    datasets: [
      {
        data: [12, 18, 8, 5, 24],
        backgroundColor: [
          '#64748B',
          '#4F46E5',
          '#7C3AED',
          '#06B6D4',
          '#22C55E'
        ],
        borderWidth: 0
      }
    ]
  };

  // Chart 2: Weekly Velocity Line
  const velocityData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        fill: true,
        label: 'Tasks Completed',
        data: [4, 8, 12, 7, 15, 10, 18],
        borderColor: '#4F46E5',
        backgroundColor: 'rgba(79, 70, 229, 0.25)',
        tension: 0.4
      },
      {
        fill: true,
        label: 'Velocity Target',
        data: [5, 7, 10, 10, 12, 12, 15],
        borderColor: '#06B6D4',
        backgroundColor: 'rgba(6, 182, 212, 0.15)',
        borderDash: [5, 5],
        tension: 0.4
      }
    ]
  };

  // Chart 3: Team Member Performance Bar
  const teamData = {
    labels: ['Alex Morgan', 'Sarah Chen', 'Marcus Vance', 'Elena Rostova'],
    datasets: [
      {
        label: 'Completed Tasks',
        data: [28, 22, 19, 15],
        backgroundColor: '#7C3AED',
        borderRadius: 8
      },
      {
        label: 'In Review',
        data: [5, 7, 4, 3],
        backgroundColor: '#06B6D4',
        borderRadius: 8
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#94A3B8',
          font: { family: 'Plus Jakarta Sans', size: 11 }
        }
      }
    },
    scales: {
      x: {
        ticks: { color: '#64748B' },
        grid: { display: false }
      },
      y: {
        ticks: { color: '#64748B' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' }
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Chart 1: Weekly Velocity */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 h-80 flex flex-col">
        <h3 className="font-extrabold text-sm text-slate-100 mb-4">Sprint Weekly Velocity Trend</h3>
        <div className="flex-1 relative">
          <Line data={velocityData} options={chartOptions} />
        </div>
      </div>

      {/* Chart 2: Task Status Doughnut */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 h-80 flex flex-col">
        <h3 className="font-extrabold text-sm text-slate-100 mb-4">Task Status Distribution</h3>
        <div className="flex-1 relative flex items-center justify-center">
          <Doughnut data={statusData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>

      {/* Chart 3: Team Velocity Bar */}
      <div className="lg:col-span-2 glass-panel rounded-3xl p-6 border border-slate-800 h-80 flex flex-col">
        <h3 className="font-extrabold text-sm text-slate-100 mb-4">Team Member Output & Review Velocity</h3>
        <div className="flex-1 relative">
          <Bar data={teamData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};
