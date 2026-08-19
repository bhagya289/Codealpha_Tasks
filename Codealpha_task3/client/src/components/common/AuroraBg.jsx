import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export const AuroraBg = () => {
  const { bgTheme = 'sapphire' } = useTheme() || {};

  const themeGradients = {
    aurora: {
      bg: "bg-slate-950",
      blob1: "from-indigo-600/35 via-purple-600/30 to-cyan-500/20",
      blob2: "from-purple-700/30 via-pink-600/20 to-indigo-600/25",
      blob3: "from-cyan-600/25 via-indigo-700/30 to-emerald-500/15"
    },
    sapphire: {
      bg: "bg-slate-950",
      blob1: "from-blue-600/40 via-indigo-600/35 to-sky-400/25",
      blob2: "from-cyan-600/35 via-blue-700/30 to-indigo-800/30",
      blob3: "from-sky-500/30 via-indigo-600/30 to-teal-500/20"
    },
    emerald: {
      bg: "bg-zinc-950",
      blob1: "from-emerald-600/40 via-teal-600/35 to-cyan-400/25",
      blob2: "from-teal-700/35 via-emerald-800/30 to-blue-700/25",
      blob3: "from-green-500/30 via-emerald-600/30 to-cyan-600/20"
    },
    cyberpunk: {
      bg: "bg-neutral-950",
      blob1: "from-fuchsia-600/40 via-pink-600/35 to-purple-500/30",
      blob2: "from-violet-700/35 via-pink-600/30 to-rose-600/25",
      blob3: "from-purple-600/30 via-fuchsia-600/30 to-cyan-500/20"
    },
    midnight: {
      bg: "bg-black",
      blob1: "from-slate-700/20 via-zinc-800/20 to-slate-900/30",
      blob2: "from-zinc-800/20 via-slate-800/20 to-neutral-900/30",
      blob3: "from-slate-800/20 via-zinc-900/20 to-slate-950/40"
    }
  };

  const current = themeGradients[bgTheme] || themeGradients.sapphire;

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${current.bg} transition-colors duration-700`}>
      {/* Dynamic Animated Ambient Mesh Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 80, 0],
          y: [0, -50, 0],
          opacity: [0.4, 0.65, 0.4]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-gradient-to-tr ${current.blob1} blur-[120px]`}
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -100, 0],
          y: [0, 80, 0],
          opacity: [0.35, 0.6, 0.35]
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute top-1/3 -right-32 w-[550px] h-[550px] rounded-full bg-gradient-to-br ${current.blob2} blur-[130px]`}
      />

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 60, 0],
          y: [0, 60, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -bottom-32 left-1/4 w-[650px] h-[650px] rounded-full bg-gradient-to-tl ${current.blob3} blur-[140px]`}
      />
    </div>
  );
};
