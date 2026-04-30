import { useState } from 'react';
import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal, Users, Search, Settings, LayoutGrid } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreUpdate = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="h-screen w-full bg-[#050505] text-slate-100 flex flex-col overflow-hidden font-sans">
      {/* Header */}
      <header className="h-16 shrink-0 border-b border-white/10 flex items-center justify-between px-8 bg-[#0a0a0a] z-50">
        <div className="flex items-center gap-4">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 bg-cyan-500/20 blur-sm rounded-sm" />
            <div className="relative w-6 h-6 bg-cyan-500 rounded-sm shadow-[0_0_15px_rgba(34,211,238,0.5)] rotate-45 flex items-center justify-center">
              <Terminal size={14} className="text-black -rotate-45" />
            </div>
          </div>
          <h1 className="text-xl font-bold tracking-[0.2em] text-cyan-400 font-mono">SYNTH-STRIDE</h1>
        </div>
        
        <nav className="flex gap-10 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">
          <button className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
            <LayoutGrid size={14} /> ARCADE
          </button>
          <button className="flex items-center gap-2 hover:text-slate-300 transition-colors">
            <Search size={14} /> COLLECTION
          </button>
          <button className="flex items-center gap-2 hover:text-slate-300 transition-colors">
            <Users size={14} /> SOCIAL
          </button>
          <button className="flex items-center gap-2 hover:text-slate-300 transition-colors">
            <Settings size={14} /> CONFIG
          </button>
        </nav>
      </header>

      <main className="flex-1 flex min-h-0 bg-[#050505]">
        {/* Left Sidebar - Playlist Info */}
        <aside className="w-72 border-r border-white/5 bg-[#080808] p-6 flex flex-col shrink-0">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6 font-bold">Protocol: Neon Waves</h2>
          
          <div className="space-y-2">
            {[
              { id: 1, title: "Midnight Pulse", ver: "AI GEN v2.4", active: true },
              { id: 2, title: "Cyber Rain", ver: "AI GEN v1.0", active: false },
              { id: 3, title: "Glass Protocol", ver: "LEGACY CORE", active: false }
            ].map(track => (
              <div 
                key={track.id}
                className={`p-3 rounded-lg flex items-center gap-3 transition-all ${
                  track.active ? 'bg-cyan-500/10 border border-cyan-500/20' : 'hover:bg-white/5 opacity-50'
                }`}
              >
                <div className={`w-10 h-10 rounded flex items-center justify-center ${track.active ? 'bg-slate-900 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]' : 'bg-slate-800 text-slate-500'}`}>
                  <div className={`w-2 h-2 rounded-full ${track.active ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'}`} />
                </div>
                <div>
                  <div className={`text-sm font-bold ${track.active ? 'text-white' : 'text-slate-300'}`}>{track.title}</div>
                  <div className="text-[9px] text-slate-500 font-mono tracking-wider">{track.ver}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto p-4 rounded-xl border border-white/10 bg-gradient-to-br from-cyan-950/20 to-fuchsia-950/10 overflow-hidden relative group">
            <div className="text-[9px] uppercase tracking-widest text-slate-500 mb-3 font-mono">Neural Visualizer</div>
            <div className="flex items-end gap-1 h-12">
              {[0.4, 0.7, 0.5, 0.9, 0.3, 0.8, 0.6, 0.4, 0.7].map((h, i) => (
                <motion.div 
                  key={i}
                  className="flex-1 bg-cyan-500/60 rounded-t-sm"
                  animate={{ height: [`${h*100}%`, `${Math.random()*100}%`, `${h*100}%`] }}
                  transition={{ repeat: Infinity, duration: 1 + Math.random(), ease: "easeInOut" }}
                />
              ))}
            </div>
            <div className="absolute inset-0 bg-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        </aside>

        {/* Center - Game Window */}
        <section className="flex-1 relative flex flex-col items-center justify-center overflow-hidden p-12">
          {/* Background Atmosphere */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" 
            style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #22d3ee20 0%, transparent 70%)' }} 
          />
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
          />

          <div className="relative z-10">
            {/* Score HUD */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 flex gap-16 w-full justify-center">
              <div className="text-center">
                <div className="text-[10px] uppercase text-slate-500 tracking-[0.3em] font-bold mb-1">Session Output</div>
                <div className="text-5xl font-black text-white tracking-tighter tabular-nums drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                  {score.toLocaleString('en-US', { minimumIntegerDigits: 4 })}
                </div>
              </div>
              <div className="text-center border-l border-white/5 pl-16">
                <div className="text-[10px] uppercase text-slate-500 tracking-[0.3em] font-bold mb-1">Peak Record</div>
                <div className="text-5xl font-black text-cyan-500 tracking-tighter tabular-nums drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                  {highScore.toLocaleString('en-US', { minimumIntegerDigits: 4 })}
                </div>
              </div>
            </div>

            <SnakeGame onScoreUpdate={handleScoreUpdate} />
            
            <div className="mt-12 text-slate-500 text-[10px] uppercase tracking-[0.4em] font-bold">
              ENGAGE <span className="text-white border border-white/20 px-2 py-0.5 rounded bg-white/5 mx-1">WASD</span> TO NAVIGATE SYSTEM
            </div>
          </div>
        </section>

        {/* Right Sidebar - Stats */}
        <aside className="w-64 border-l border-white/5 bg-[#080808] p-6 flex flex-col shrink-0">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-6 font-bold">Active Grid Nodes</h3>
          <div className="space-y-4">
            {[
              { name: "vortex_99", score: "2,400", self: false },
              { name: "neon_queen", score: "1,820", self: false },
              { name: "YOU", score: score.toLocaleString(), self: true }
            ].map((entry, i) => (
              <div key={entry.name} className={`flex justify-between items-center text-xs ${entry.self ? 'text-cyan-400 font-bold' : 'text-slate-400 opacity-60'}`}>
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${entry.self ? 'bg-cyan-400' : 'bg-slate-600'}`} />
                  <span className="tracking-widest">{entry.name}</span>
                </div>
                <span className={`font-mono ${entry.self ? 'text-cyan-400' : 'text-fuchsia-500'}`}>{entry.score}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 p-5 border border-fuchsia-500/20 rounded-xl bg-gradient-to-b from-fuchsia-500/[0.03] to-transparent">
            <div className="text-[10px] text-fuchsia-400 font-black uppercase tracking-widest mb-2 flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-fuchsia-500 shadow-[0_0_8px_#d946ef]" />
               Alert: Intensity Elevated
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed font-medium uppercase tracking-[0.1em]">
              Node velocity increased by 15.4%. Spatial harmonics at critical levels.
            </p>
          </div>
        </aside>
      </main>

      {/* Footer Player Bar */}
      <footer className="h-24 shrink-0 bg-[#0a0a0a]/90 backdrop-blur-xl border-t border-white/10 z-50">
        <MusicPlayer />
      </footer>
    </div>
  );
}
