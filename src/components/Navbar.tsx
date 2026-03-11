import React from 'react';
import { Bell, Search, User, ShieldCheck, ShieldAlert } from 'lucide-react';
import { useThreats } from '../context/ThreatContext';
import { clsx } from 'clsx';
import { motion } from 'motion/react';

const Navbar = () => {
  const { activeThreats } = useThreats();
  const hasThreats = activeThreats.length > 0;

  return (
    <header className="h-20 m-4 neural-glass rounded-2xl flex items-center justify-between px-10 sticky top-0 z-40 ml-28 border border-white/5 bg-black/60 shadow-2xl relative overflow-hidden">
      {/* Background Scanline */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent h-[1px] animate-scanline pointer-events-none" />

      <div className="flex items-center gap-6 flex-1 relative z-10">
        <div className="relative w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-cyber-accent transition-all duration-500" />
          <input 
            type="text" 
            placeholder="NEURAL_SEARCH_INIT..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-[11px] font-black tracking-[0.3em] focus:outline-none focus:border-cyber-accent/50 focus:bg-white/10 transition-all duration-500 placeholder:text-white/10 uppercase"
          />
        </div>
        <div className="hidden xl:flex items-center gap-4 text-[9px] font-black text-white/20 tracking-[0.4em] uppercase">
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-cyber-accent animate-ping" />
            UPLINK_STABLE
          </div>
          <div className="w-1 h-1 bg-white/10 rounded-full" />
          <span>LATENCY: 12MS</span>
        </div>
      </div>

      <div className="flex items-center gap-10 relative z-10">
        <div className={clsx(
          "flex items-center gap-4 px-6 py-2 rounded-xl border transition-all duration-700 shadow-lg",
          hasThreats 
            ? "text-red-500 border-red-500/30 bg-red-500/5 shadow-[0_0_20px_rgba(239,68,68,0.1)]" 
            : "text-cyber-accent border-cyber-accent/30 bg-cyber-accent/5 shadow-[0_0_20px_rgba(6,182,212,0.1)]"
        )}>
          <div className="relative flex items-center justify-center">
            {hasThreats ? (
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ShieldAlert className="w-5 h-5" />
              </motion.div>
            ) : (
              <ShieldCheck className="w-5 h-5" />
            )}
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">
            {hasThreats ? `${activeThreats.length}_ANOMALIES_DETECTED` : 'GRID_SECURE'}
          </span>
        </div>
        
        <button className="relative p-3 text-white/40 hover:text-cyber-accent transition-all duration-500 hover:scale-110">
          <Bell className="w-6 h-6" />
          {hasThreats && (
            <span className="absolute top-3 right-3 w-2 h-2 bg-cyber-alert rounded-full shadow-[0_0_15px_#ff3e3e] animate-pulse"></span>
          )}
        </button>

        <div className="flex items-center gap-6 pl-10 border-l border-white/10">
          <div className="text-right">
            <p className="text-[11px] font-black tracking-[0.2em] text-white leading-none mb-1 uppercase">K. Mithra</p>
            <p className="text-[9px] text-cyber-accent font-black tracking-[0.3em] leading-none uppercase">Operator_01</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-cyber-accent shadow-[inset_0_0_20px_rgba(6,182,212,0.1)] hover:border-cyber-accent/50 transition-all duration-500 cursor-pointer group">
            <User className="w-6 h-6 group-hover:scale-110 transition-transform duration-500" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
