import React from 'react';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  subtitle?: string;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children, subtitle }) => {
  return (
    <div className="neural-glass hud-border p-10 flex flex-col h-full rounded-2xl border border-white/5 bg-black/40 relative overflow-hidden group">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="w-full h-full grid grid-cols-12 grid-rows-8">
          {Array.from({ length: 96 }).map((_, i) => (
            <div key={i} className="border border-white/20" />
          ))}
        </div>
      </div>

      <div className="mb-10 relative z-10 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-3 h-3 bg-cyber-accent rounded-sm animate-pulse shadow-[0_0_10px_#06b6d4]" />
            <h3 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">{title}</h3>
          </div>
          {subtitle && <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.5em] mt-3">{subtitle}</p>}
        </div>
        <div className="flex gap-2">
          <div className="w-8 h-1 bg-white/10 rounded-full" />
          <div className="w-4 h-1 bg-cyber-accent rounded-full shadow-[0_0_5px_#06b6d4]" />
        </div>
      </div>
      <div className="flex-1 min-h-[300px] relative z-10 bg-white/2 rounded-xl border border-white/5 p-6 group-hover:bg-white/5 transition-all duration-700">
        {children}
      </div>
      <div className="mt-6 flex items-center justify-between text-[8px] font-black text-white/20 uppercase tracking-[0.4em] relative z-10">
        <span>SYSTEM_READY</span>
        <span>ENCRYPTION_ACTIVE</span>
        <span>LATENCY: 12MS</span>
      </div>
    </div>
  );
};

export default ChartCard;
