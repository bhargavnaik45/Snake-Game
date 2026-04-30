import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Midnight Pulse",
    artist: "NEON ARCHIVE VOL. 1",
    cover: "https://picsum.photos/seed/synth/400/400",
    color: "cyan"
  },
  {
    id: 2,
    title: "Cyber Rain",
    artist: "DIGITAL HORIZON",
    cover: "https://picsum.photos/seed/cyber/400/400",
    color: "magenta"
  },
  {
    id: 3,
    title: "Glass Protocol",
    artist: "EXPERIMENTAL CORE",
    cover: "https://picsum.photos/seed/glitch/400/400",
    color: "lime"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const track = TRACKS[currentTrackIndex];

  const nextTrack = () => setCurrentTrackIndex((i) => (i + 1) % TRACKS.length);
  const prevTrack = () => setCurrentTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);

  return (
    <div className="w-full h-full flex items-center px-8 gap-12">
      {/* Track Info */}
      <div className="flex items-center gap-4 w-72 shrink-0">
        <div className="relative group/cover">
          <AnimatePresence mode="wait">
            <motion.div
              key={track.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="w-12 h-12 bg-gradient-to-tr from-cyan-600 to-fuchsia-600 rounded-md shadow-lg overflow-hidden border border-white/10"
            >
              <img 
                src={track.cover} 
                alt={track.title} 
                className="w-full h-full object-cover grayscale group-hover/cover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
          {isPlaying && (
            <div className="absolute -inset-1 bg-cyan-400/20 blur animate-pulse rounded-md -z-10" />
          )}
        </div>
        
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={track.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
            >
              <div className="text-sm font-black truncate text-white tracking-widest uppercase">{track.title}</div>
              <div className="text-[10px] text-slate-500 truncate font-bold font-mono tracking-tighter">{track.artist}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Main Controls & Progress */}
      <div className="flex-1 flex flex-col items-center max-w-xl mx-auto">
        <div className="flex items-center gap-8 mb-3">
          <button className="text-slate-500 hover:text-white transition-colors">
            <Shuffle size={16} />
          </button>
          <button 
            onClick={prevTrack}
            className="text-slate-400 hover:text-white transition-all transform active:scale-90"
          >
            <SkipBack size={20} fill="currentColor" />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} className="ml-1" fill="currentColor" />}
          </button>

          <button 
            onClick={nextTrack}
            className="text-slate-400 hover:text-white transition-all transform active:scale-90"
          >
            <SkipForward size={20} fill="currentColor" />
          </button>
          <button className="text-slate-500 hover:text-white transition-colors">
            <Repeat size={16} />
          </button>
        </div>

        <div className="w-full flex items-center gap-4">
          <span className="text-[10px] text-slate-500 font-mono font-bold tracking-tight">01:42</span>
          <div className="flex-1 h-1 bg-white/5 rounded-full relative overflow-hidden group cursor-pointer">
            <motion.div 
              className="absolute left-0 top-0 h-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
              animate={{ width: isPlaying ? '65%' : '45%' }}
              transition={{ duration: 0.5 }}
            />
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="text-[10px] text-slate-500 font-mono font-bold tracking-tight">03:45</span>
        </div>
      </div>

      {/* Secondary Controls */}
      <div className="w-72 shrink-0 flex justify-end items-center gap-4">
        <Volume2 size={16} className="text-slate-500" />
        <div className="w-24 h-1 bg-white/5 rounded-full group cursor-pointer relative overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-3/4 bg-slate-400 group-hover:bg-cyan-400 transition-colors" />
        </div>
        <div className="ml-4 w-8 h-8 rounded border border-white/5 flex items-center justify-center hover:bg-white/5 transition-colors cursor-pointer text-slate-500 hover:text-white">
          <div className="grid grid-cols-2 gap-0.5">
            {[1,2,3,4].map(i => <div key={i} className="w-1 h-1 bg-current rounded-sm" />)}
          </div>
        </div>
      </div>
    </div>
  );
};
