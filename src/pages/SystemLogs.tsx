import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Terminal, Search, Trash2, Download, Filter, ChevronRight, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'motion/react';

const SystemLogs = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [filter, setFilter] = useState('');
  const logEndRef = useRef<HTMLDivElement>(null);

  const logTypes = [
    { label: 'INFO', color: 'text-cyber-accent', bg: 'bg-cyber-accent/10' },
    { label: 'WARNING', color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { label: 'CRITICAL', color: 'text-red-500', bg: 'bg-red-500/10' },
  ];

  const generateLog = () => {
    const type = logTypes[Math.floor(Math.random() * logTypes.length)];
    const messages = {
      INFO: [
        'User admin logged in from 192.168.1.104',
        'Grid synchronization complete for Sector A',
        'Database backup successful',
        'Heartbeat signal received from Node 42',
        'System optimization routine finished',
      ],
      WARNING: [
        'High latency detected on Substation B link',
        'Unauthorized access attempt blocked at Firewall 2',
        'Voltage fluctuation detected in Sector C',
        'Memory usage exceeding 85% on Core Server',
        'Device #104 reporting intermittent connection',
      ],
      CRITICAL: [
        'CORE_SYSTEM_FAILURE: Substation 7 offline',
        'SECURITY_BREACH: Brute force attack detected',
        'GRID_OVERLOAD: Immediate load shedding required',
        'HARDWARE_ERROR: Disk failure on Storage Node 3',
        'ENCRYPTION_ERROR: SSL certificate expired',
      ]
    };

    return {
      id: Date.now() + Math.random(),
      timestamp: new Date().toLocaleTimeString([], { hour12: false }),
      type: type.label,
      color: type.color,
      bg: type.bg,
      message: messages[type.label as keyof typeof messages][Math.floor(Math.random() * 5)]
    };
  };

  useEffect(() => {
    setLogs(Array.from({ length: 20 }, generateLog));

    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-99), generateLog()]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (filter === '') {
      logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, filter]);

  const filteredLogs = useMemo(() => {
    return logs.filter(log => 
      log.message.toLowerCase().includes(filter.toLowerCase()) ||
      log.type.toLowerCase().includes(filter.toLowerCase())
    );
  }, [logs, filter]);

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `imperium_logs_${new Date().toISOString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-[calc(100vh-180px)] flex flex-col space-y-12 pb-12">
      <div className="flex items-end justify-between shrink-0">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <h2 className="text-5xl font-black tracking-tighter text-white uppercase leading-none">SYSTEM_LOGS</h2>
          <p className="text-cyber-accent text-[10px] font-black uppercase tracking-[0.5em] mt-3">Real-time Event Stream & Diagnostics</p>
        </motion.div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleDownload}
            className="p-3 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-cyber-accent hover:border-cyber-accent/50 transition-all duration-500 shadow-lg"
          >
            <Download className="w-5 h-5" />
          </button>
          <button 
            className="p-3 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-red-500 hover:border-red-500/50 transition-all duration-500 shadow-lg" 
            onClick={() => setLogs([])}
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="neural-glass hud-border flex-1 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/60">
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5 shrink-0">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-cyber-accent animate-pulse shadow-[0_0_10px_#06b6d4]"></div>
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/80">LIVE_STREAM_ACTIVE</span>
            </div>
            <div className="h-6 w-px bg-white/10"></div>
            <div className="flex gap-6">
              {logTypes.map(t => (
                <div key={t.label} className="flex items-center gap-2.5">
                  <div className={clsx("w-2 h-2 rounded-sm border border-white/20", t.color.replace('text', 'bg'))}></div>
                  <span className="text-[9px] font-black text-white/60 uppercase tracking-widest">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
            <input 
              type="text" 
              placeholder="FILTER_NEURAL_LOGS..." 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-[11px] font-black tracking-widest text-white placeholder:text-white/40 focus:outline-none focus:border-cyber-accent/50 focus:bg-white/10 transition-all duration-500 uppercase"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 font-mono text-[11px] space-y-2 bg-black/40 custom-scrollbar">
          {filteredLogs.map((log) => (
            <motion.div 
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              key={log.id} 
              className="flex gap-6 py-1 group hover:bg-white/5 transition-all duration-300 rounded-md px-2"
            >
              <span className="text-white/40 shrink-0 tracking-tighter">[{log.timestamp}]</span>
              <span className={clsx("font-black shrink-0 w-20 tracking-widest", log.color)}>[{log.type}]</span>
              <span className="text-white/80 group-hover:text-white transition-colors leading-relaxed">{log.message}</span>
            </motion.div>
          ))}
          {filteredLogs.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-white/20 uppercase tracking-[0.5em] py-20">
              NO_LOGS_MATCH_FILTER
            </div>
          )}
          <div ref={logEndRef} />
        </div>

        <div className="p-6 border-t border-white/10 bg-white/5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-8 text-[9px] font-black text-white/60 uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2"><Activity size={12} className="text-cyber-accent" /> SHOWING {filteredLogs.length} EVENTS</span>
            <span>BUFFER_STATE: {logs.length}/100_STABLE</span>
          </div>
          <div className="flex items-center gap-3 text-[9px] font-black text-cyber-accent uppercase tracking-[0.3em] cursor-pointer hover:text-white transition-all duration-500 group">
            <span>TERMINAL_DIAGNOSTICS</span>
            <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemLogs;
