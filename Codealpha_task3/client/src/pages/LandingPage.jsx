import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Zap, Sparkles, CheckSquare, BarChart3, ShieldCheck, Cpu, ArrowRight, Star, ChevronDown, Check } from 'lucide-react';
import { AuroraBg } from '../components/common/AuroraBg';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState(null);

  const features = [
    {
      icon: Sparkles,
      title: 'AI Task Automation',
      desc: 'Auto-generate smart subtasks, estimate effort hours, and suggest priority classifications with Gemini AI.'
    },
    {
      icon: CheckSquare,
      title: '60FPS Drag & Drop Kanban',
      desc: 'Seamless multi-column Kanban boards with auto-saving status transitions and animated priority badges.'
    },
    {
      icon: Cpu,
      title: 'Real-Time Socket Sync',
      desc: 'Instant collaboration with typing status, live notification toasts, and multi-user presence indicators.'
    },
    {
      icon: BarChart3,
      title: 'Interactive Analytics',
      desc: 'Visualize team sprint velocity, task distribution, and overdue bottlenecks with Chart.js charts.'
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Security',
      desc: 'JWT Token authentication, bcrypt password hashing, role-based access control (Admin/Manager/Member).'
    },
    {
      icon: Zap,
      title: 'Productivity Suite',
      desc: 'Built-in Pomodoro focus timer, habit streak counter, XP badges, sticky notes, and collaborative whiteboard.'
    }
  ];

  const faqs = [
    { q: 'Is ZenSprint free to try?', a: 'Yes! ZenSprint is free for individuals and small teams, offering complete access to Kanban boards, AI features, and analytics out of the box.' },
    { q: 'How does the AI Copilot work?', a: 'ZenSprint leverages Google AI endpoints to parse prompt inputs and auto-generate task titles, subtask checklists, and estimated deadlines.' },
    { q: 'Can I export sprint reports?', a: 'Absolutely! You can export your tasks and analytics to PNG images or CSV files at any time with a single click.' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden select-none">
      <AuroraBg />

      {/* Landing Navbar */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
            ZenSprint
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/auth')}
            className="px-5 py-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-200 text-sm font-semibold border border-slate-700/60 transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate('/app/dashboard')}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all"
          >
            Launch Web App
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-20 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold mb-6">
            <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
            <span>Productivity Meets Simplicity • Next-Gen AI Project Management</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-none mb-6">
            Sprint Faster with <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              AI-Powered Precision
            </span>
          </h1>

          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            The enterprise SaaS project management platform inspired by Linear, Notion, and Jira. Built with Aurora UI aesthetics, real-time socket sync, and intelligent AI copilot automation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/app/dashboard')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:scale-105 text-white font-extrabold text-base shadow-2xl shadow-indigo-600/40 transition-all flex items-center justify-center gap-2"
            >
              Start Free Sprint <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/auth')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-panel hover:bg-slate-800 text-slate-200 font-bold text-base border border-slate-700 transition-all"
            >
              Explore Live Demo
            </button>
          </div>
        </motion.div>

        {/* Hero Web App Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 glass-panel rounded-3xl p-4 border border-indigo-500/30 shadow-2xl shadow-indigo-950/60"
        >
          <img
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200"
            alt="ZenSprint Mockup"
            className="w-full h-96 object-cover rounded-2xl border border-slate-800"
          />
        </motion.div>
      </section>

      {/* Features Grid Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white mb-3">Engineered for High-Velocity Teams</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">Everything you need to orchestrate complex software sprints, track velocity, and boost team output.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="glass-panel p-6 rounded-3xl border border-slate-800/80 hover:border-indigo-500/40 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-100 mb-2">{f.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-extrabold text-white text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-panel rounded-2xl p-5 border border-slate-800 cursor-pointer" onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}>
              <div className="flex items-center justify-between font-bold text-slate-200">
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${activeFaq === idx ? 'rotate-180 text-indigo-400' : ''}`} />
              </div>
              {activeFaq === idx && <p className="mt-3 text-xs text-slate-400 leading-relaxed">{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Landing Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 py-10 text-center text-xs text-slate-500">
        <p>© 2026 ZenSprint AI Inc. Designed with Aurora Aesthetics & Clean Architecture.</p>
      </footer>
    </div>
  );
};
