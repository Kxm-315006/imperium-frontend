import React from 'react';
import { LucideIcon } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StatusCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  color?: 'accent' | 'alert' | 'text';
}

const StatusCard: React.FC<StatusCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendUp,
  color = 'accent'
}) => {
  const colorClasses = {
    accent: 'text-cyber-accent',
    alert: 'text-cyber-alert',
    text: 'text-cyber-text',
  };

  return (
    <div className="neural-glass hud-border p-8 flex flex-col justify-between min-h-[160px] rounded-2xl group hover:bg-white/10 transition-all duration-700 border border-white/5 bg-black/40 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="w-full h-full grid grid-cols-6 grid-rows-4">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="border border-white/20" />
          ))}
        </div>
      </div>

      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className={cn("w-1 h-1 rounded-full animate-pulse shadow-[0_0_8px_currentColor]", colorClasses[color])} />
            <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">{title}</p>
          </div>
          <h3 className={cn("text-4xl font-black tracking-tighter leading-none", colorClasses[color])}>{value}</h3>
        </div>
        <div className={cn("p-4 rounded-2xl bg-white/2 border border-white/10 group-hover:border-cyber-accent/50 transition-all duration-500 shadow-2xl", colorClasses[color])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      <div className="mt-6 flex items-center justify-between relative z-10 border-t border-white/5 pt-4">
        {trend ? (
          <div className="flex items-center gap-3">
            <span className={cn(
              "text-[10px] font-black px-3 py-1 rounded-lg border shadow-lg",
              trendUp ? "bg-cyber-accent/10 text-cyber-accent border-cyber-accent/30" : "bg-cyber-alert/10 text-cyber-alert border-cyber-alert/30"
            )}>
              {trend}
            </span>
            <span className="text-[9px] text-white/20 uppercase font-black tracking-[0.3em]">TELEMETRY_SYNC</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-cyber-accent/40" />
            <span className="text-[9px] text-white/20 uppercase font-black tracking-[0.3em]">STABLE_LINK</span>
          </div>
        )}
        <div className="flex gap-1">
          <div className="w-1 h-3 bg-white/10 rounded-full" />
          <div className="w-1 h-3 bg-white/20 rounded-full" />
          <div className="w-1 h-3 bg-cyber-accent rounded-full shadow-[0_0_5px_#06b6d4]" />
        </div>
      </div>
    </div>
  );
};

export default StatusCard;
