import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, Disc } from 'lucide-react';
import { tracks, Track } from '../constants/tracks';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setProgress(0);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setProgress(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full max-w-md bg-black/40 backdrop-blur-xl rounded-[2rem] border border-pink-500/30 overflow-hidden shadow-[0_0_50px_rgba(255,0,255,0.05)]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="p-8">
        <div className="relative aspect-square mb-8 group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotate: 10 }}
              transition={{ type: 'spring', damping: 20 }}
              className="w-full h-full rounded-2xl overflow-hidden shadow-2xl relative"
            >
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Animated Disc in background */}
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className={`absolute -right-4 -top-4 w-32 h-32 opacity-20 pointer-events-none ${isPlaying ? 'block' : 'hidden'}`}
          >
            <Disc size={128} className="text-pink-500" />
          </motion.div>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-end mb-2">
            <div>
              <motion.h3 
                key={currentTrack.title}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-2xl font-bold text-white tracking-tight"
              >
                {currentTrack.title}
              </motion.h3>
              <motion.p
                key={currentTrack.artist}
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-pink-500 font-mono text-sm uppercase tracking-widest"
              >
                {currentTrack.artist}
              </motion.p>
            </div>
          </div>

          <div className="relative h-1.5 w-full bg-white/10 rounded-full overflow-hidden mt-4">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-pink-500 to-fuchsia-500 shadow-[0_0_10px_rgba(255,0,255,0.8)]"
              style={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button 
            onClick={skipBack}
            className="p-3 text-white/60 hover:text-white transition-colors"
          >
            <SkipBack size={24} fill="currentColor" />
          </button>
          
          <button
            onClick={togglePlay}
            className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:scale-105 active:scale-95 transition-all shadow-xl relative group"
          >
             {/* Pulse effect */}
            {isPlaying && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0.5 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute inset-0 rounded-full bg-pink-500/20"
              />
            )}
            {isPlaying ? (
              <Pause size={32} fill="currentColor" />
            ) : (
              <Play size={32} fill="currentColor" className="ml-1" />
            )}
          </button>

          <button 
            onClick={skipForward}
            className="p-3 text-white/60 hover:text-white transition-colors"
          >
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>
      </div>

      <div className="px-8 py-4 bg-white/5 flex items-center gap-4">
        <Volume2 size={16} className="text-white/40" />
        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="w-2/3 h-full bg-white/40 rounded-full" />
        </div>
        <Music size={16} className="text-pink-500 animate-pulse" />
      </div>
    </div>
  );
};
