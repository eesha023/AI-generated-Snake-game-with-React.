import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'framer-motion';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden font-sans">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[30%] right-[20%] w-[20%] h-[20%] bg-purple-500/10 blur-[100px] rounded-full" />
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)',
            backgroundSize: '40px 40px' 
          }} 
        />
      </div>

      <header className="z-10 mb-12 text-center">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-2">
            <span className="text-cyan-500 drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]">Neon</span>
            <span className="text-pink-500 drop-shadow-[0_0_15px_rgba(255,0,255,0.5)]">Snake</span>
          </h1>
          <p className="text-white/40 font-mono text-xs md:text-sm uppercase tracking-[0.4em]">
            Retro Arcade & High-Fidelity Audio
          </p>
        </motion.div>
      </header>

      <main className="z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Stats/Info (Optional but nice for layout balance) */}
        <div className="lg:col-span-3 order-3 lg:order-1 flex flex-col gap-6">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10"
          >
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-500 mb-4">Instructions</h2>
            <ul className="space-y-4 text-sm text-white/60 font-mono">
              <li className="flex gap-3">
                <span className="text-cyan-500">01</span>
                <span>Use Arrow keys to control the snake and avoid the walls.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-cyan-500">02</span>
                <span>Collect the magenta energy orbs to grow and increase score.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-cyan-500">03</span>
                <span>Vibe to AI-generated synthwave beats while you play.</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
             initial={{ x: -30, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             transition={{ delay: 0.4 }}
             className="relative p-6 bg-gradient-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-md rounded-2xl border border-pink-500/20 overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-xs font-mono uppercase tracking-widest text-pink-500 mb-2">Total Vibes</h2>
              <div className="text-3xl font-bold">100%</div>
            </div>
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
          </motion.div>
        </div>

        {/* Center: Game */}
        <motion.div 
          className="lg:col-span-6 order-1 lg:order-2 flex justify-center"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div 
          className="lg:col-span-3 order-2 lg:order-3 flex justify-center"
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <MusicPlayer />
        </motion.div>
      </main>

      <footer className="z-10 mt-16 py-8 w-full border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/20 font-mono text-[10px] uppercase tracking-[0.2em]">
        <p>© 2026 NEON SYNTH ARCADE</p>
        <div className="flex gap-8">
          <span>SECURE.CONNECTION.STABLE</span>
          <span>SYSTEM.STATUS.READY</span>
        </div>
      </footer>
    </div>
  );
}
