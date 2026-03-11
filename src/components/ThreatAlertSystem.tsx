import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, X, Terminal, ShieldCheck, Activity } from 'lucide-react';
import { useThreats, Threat } from '../context/ThreatContext';
import { clsx } from 'clsx';

const ThreatAlertItem: React.FC<{ threat: Threat }> = ({ threat }) => {
  const { clearThreat } = useThreats();

  const severityColors = {
    Low: 'text-blue-400 border-blue-400/30 bg-blue-400/10',
    Medium: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
    High: 'text-orange-400 border-orange-400/30 bg-orange-400/10',
    Critical: 'text-red-500 border-red-500/30 bg-red-500/10',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 50, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.9 }}
      className={clsx(
        "w-96 glass-card border-l-4 p-4 shadow-2xl pointer-events-auto mb-4",
        threat.severity === 'Critical' ? "border-l-red-500" : 
        threat.severity === 'High' ? "border-l-orange-500" : "border-l-cyber-accent"
      )}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className={clsx(
            "p-1.5 rounded-lg",
            threat.status === 'Neutralized' ? "bg-cyber-accent/20 text-cyber-accent" : "bg-red-500/20 text-red-500 animate-pulse"
          )}>
            {threat.status === 'Neutralized' ? <ShieldCheck size={18} /> : <ShieldAlert size={18} />}
          </div>
          <div>
            <h4 className="text-sm font-black tracking-tight uppercase leading-none">{threat.type}</h4>
            <span className="text-[10px] font-bold text-cyber-text/40 uppercase tracking-widest">
              {threat.status} • {threat.timestamp.toLocaleTimeString()}
            </span>
          </div>
        </div>
        <button 
          onClick={() => clearThreat(threat.id)}
          className="text-cyber-text/20 hover:text-cyber-text transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex justify-between text-[10px] font-mono">
          <span className="text-cyber-text/40 uppercase">Source IP</span>
          <span className="text-cyber-text/80">{threat.source}</span>
        </div>
        <div className="flex justify-between text-[10px] font-mono">
          <span className="text-cyber-text/40 uppercase">Target Node</span>
          <span className="text-cyber-text/80">{threat.target}</span>
        </div>
      </div>

      <div className="bg-black/40 rounded p-2 font-mono text-[9px] text-cyber-text/60 max-h-20 overflow-y-auto border border-white/5">
        {threat.details.map((detail, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-cyber-accent opacity-50">[{i}]</span>
            <span>{detail}</span>
          </div>
        ))}
        {threat.status !== 'Neutralized' && (
          <div className="flex gap-2 animate-pulse">
            <span className="text-cyber-accent opacity-50">[_]</span>
            <span className="flex items-center gap-1">
              Processing... <Activity size={8} className="animate-spin" />
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const ThreatAlertSystem: React.FC = () => {
  const { activeThreats } = useThreats();

  return (
    <div className="fixed bottom-8 right-8 z-[100] pointer-events-none flex flex-col items-end">
      <AnimatePresence mode="popLayout">
        {activeThreats.map((threat) => (
          <ThreatAlertItem key={threat.id} threat={threat} />
        ))}
      </AnimatePresence>
    </div>
  );
};
