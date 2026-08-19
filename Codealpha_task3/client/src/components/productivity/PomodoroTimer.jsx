import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Flame, Trophy, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../../context/AuthContext';

export const PomodoroTimer = () => {
  const { user, updateUser } = useAuth();
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('work'); // work, break
  const [completedSessions, setCompletedSessions] = useState(3);

  const [habits, setHabits] = useState([
    { id: 'h1', name: 'Morning Code Review', streak: 12, done: true },
    { id: 'h2', name: 'Deep Focus Sprint (2 Hrs)', streak: 8, done: true },
    { id: 'h3', name: 'Architecture Audit', streak: 4, done: false }
  ]);

  useEffect(() => {
    let timer = null;
    if (isActive && secondsLeft > 0) {
      timer = setInterval(() => setSecondsLeft(prev => prev - 1), 1000);
    } else if (secondsLeft === 0) {
      clearInterval(timer);
      setIsActive(false);
      confetti({ particleCount: 120, spread: 80 });
      if (mode === 'work') {
        setCompletedSessions(prev => prev + 1);
        updateUser({ xp: (user?.xp || 2450) + 150 });
        setMode('break');
        setSecondsLeft(5 * 60);
      } else {
        setMode('work');
        setSecondsLeft(25 * 60);
      }
    }
    return () => clearInterval(timer);
  }, [isActive, secondsLeft, mode]);

  const toggleTimer = () => setIsActive(prev => !prev);
  const resetTimer = () => {
    setIsActive(false);
    setSecondsLeft(mode === 'work' ? 25 * 60 : 5 * 60);
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const toggleHabit = (id) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        const nextDone = !h.done;
        if (nextDone) confetti({ particleCount: 50, spread: 50 });
        return { ...h, done: nextDone, streak: nextDone ? h.streak + 1 : h.streak - 1 };
      }
      return h;
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Pomodoro Focus Card */}
      <div className="lg:col-span-2 glass-panel rounded-3xl p-8 border border-indigo-500/30 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden">
        {/* Glowing Background Ring */}
        <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-indigo-600/20 to-purple-600/20 blur-3xl -z-10" />

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 font-bold text-xs mb-6">
          <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
          <span>{mode === 'work' ? 'Deep Work Focus Sprint' : 'Rest & Refresh Break'}</span>
        </div>

        {/* Large Timer Display */}
        <div className="text-7xl font-extrabold font-mono tracking-tighter text-white drop-shadow-lg mb-8">
          {formattedTime}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={toggleTimer}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-xl transition-all ${
              isActive ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-600/30' : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30'
            }`}
          >
            {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>
          <button
            onClick={resetTimer}
            className="w-12 h-12 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center border border-slate-700 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Session Stats */}
        <div className="flex items-center gap-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
          <div>
            <span className="block font-bold text-slate-200 text-base">{completedSessions}</span>
            <span>Completed Sprints</span>
          </div>
          <div className="w-px h-8 bg-slate-800" />
          <div>
            <span className="block font-bold text-amber-400 text-base">+{completedSessions * 150} XP</span>
            <span>Focus Reward</span>
          </div>
        </div>
      </div>

      {/* Habit Tracker & XP Badges Panel */}
      <div className="space-y-6">
        {/* Habit Tracker */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-extrabold text-sm text-slate-100 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" /> Daily Habits Tracker
            </h3>
            <span className="text-xs font-bold text-indigo-400">{user?.streak || 12} Days</span>
          </div>

          <div className="space-y-2.5">
            {habits.map(h => (
              <button
                key={h.id}
                onClick={() => toggleHabit(h.id)}
                className={`w-full flex items-center justify-between p-3 rounded-2xl border text-xs font-medium transition-all ${
                  h.done
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className={`w-4 h-4 ${h.done ? 'text-emerald-400' : 'text-slate-600'}`} />
                  <span>{h.name}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-amber-400">
                  🔥 {h.streak}d
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Badges Gallery */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800">
          <h3 className="font-extrabold text-sm text-slate-100 mb-4 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-purple-400" /> Achievement Badges
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {user?.badges?.map((badge, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border border-purple-500/20 text-center">
                <Award className="w-6 h-6 text-purple-400 mx-auto mb-1" />
                <span className="text-xs font-bold text-slate-200 block">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
