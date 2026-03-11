import React, { useState, useEffect, useRef } from 'react';
import { ShieldAlert, Zap, AlertTriangle, ShieldCheck, Terminal, Play, Loader2, Activity, Globe, Lock, Cpu, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';
import { useThreats } from '../context/ThreatContext';

const CyberDetection = () => {
  const { addThreat, updateThreatStatus, activeThreats, threatHistory } = useThreats();
  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState<{ msg: string; type: 'info' | 'warn' | 'error' | 'success' }[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [activeScenario, setActiveScenario] = useState<any>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  const scenarios = [
    {
      type: 'DDoS Attack',
      severity: 'High' as const,
      source: '103.42.19.2',
      target: 'Substation B (Node-7)',
      steps: [
        { msg: "Initializing Deep Packet Inspection (DPI) engine...", type: 'info' as const },
        { msg: "Scanning network ingress points for anomalies...", type: 'info' as const },
        { msg: "ALERT: Unusual traffic spike detected on Node-7 (Substation B)", type: 'warn' as const },
        { msg: "Analyzing packet headers for signature match...", type: 'info' as const },
        { msg: "THREAT IDENTIFIED: Distributed Denial of Service (DDoS) - SYN Flood", type: 'error' as const },
        { msg: "Origin IP: 103.42.19.2 (Spoofed via Proxy Layer 4)", type: 'error' as const },
        { msg: "Executing Automated Response Protocol (ARP-9)...", type: 'info' as const },
        { msg: "Isolating affected node from primary grid backbone...", type: 'warn' as const },
        { msg: "Applying dynamic firewall rules to edge routers...", type: 'info' as const },
        { msg: "Traffic rerouted via redundant path Node-12.", type: 'success' as const },
        { msg: "Threat successfully neutralized. System returning to standby.", type: 'success' as const },
      ]
    },
    {
      type: 'SQL Injection',
      severity: 'Critical' as const,
      source: '182.16.4.92',
      target: 'Central Database Node',
      steps: [
        { msg: "Monitoring database query patterns...", type: 'info' as const },
        { msg: "ALERT: Suspicious character sequence detected in SQL buffer", type: 'warn' as const },
        { msg: "Pattern match: 'OR 1=1' tautology detected", type: 'error' as const },
        { msg: "THREAT IDENTIFIED: Blind SQL Injection Attempt", type: 'error' as const },
        { msg: "Origin IP: 182.16.4.92 (Tor Exit Node)", type: 'error' as const },
        { msg: "Triggering WAF (Web Application Firewall) lockdown...", type: 'info' as const },
        { msg: "Sanitizing input streams and resetting session tokens...", type: 'info' as const },
        { msg: "IP 182.16.4.92 blacklisted globally.", type: 'success' as const },
        { msg: "Database integrity check: 100% Secure.", type: 'success' as const },
        { msg: "Threat neutralized. Audit logs updated.", type: 'success' as const },
      ]
    },
    {
      type: 'Brute Force',
      severity: 'Medium' as const,
      source: '45.12.89.10',
      target: 'Admin Auth Gateway',
      steps: [
        { msg: "Monitoring authentication attempts...", type: 'info' as const },
        { msg: "ALERT: 50+ failed login attempts within 10 seconds", type: 'warn' as const },
        { msg: "Target account: 'admin_grid_master'", type: 'warn' as const },
        { msg: "THREAT IDENTIFIED: Dictionary-based Brute Force Attack", type: 'error' as const },
        { msg: "Origin IP: 45.12.89.10 (Botnet Cluster)", type: 'error' as const },
        { msg: "Enabling adaptive multi-factor authentication (MFA)...", type: 'info' as const },
        { msg: "Implementing exponential backoff on login attempts...", type: 'info' as const },
        { msg: "Account 'admin_grid_master' temporarily locked.", type: 'success' as const },
        { msg: "IP 45.12.89.10 blocked for 24 hours.", type: 'success' as const },
        { msg: "Threat mitigated. Admin notified via secure channel.", type: 'success' as const },
      ]
    },
    {
      type: 'Ransomware Attempt',
      severity: 'Critical' as const,
      source: '91.23.44.11',
      target: 'Control Logic Server',
      steps: [
        { msg: "Scanning file system for unauthorized encryption...", type: 'info' as const },
        { msg: "ALERT: Rapid file extension modification detected (.locked)", type: 'error' as const },
        { msg: "THREAT IDENTIFIED: Crypto-Locker Ransomware Variant", type: 'error' as const },
        { msg: "Origin: Malicious payload in Substation-C update package", type: 'error' as const },
        { msg: "IMMEDIATE ACTION: Killing all non-essential system processes...", type: 'warn' as const },
        { msg: "Disconnecting Control Logic Server from internal network...", type: 'warn' as const },
        { msg: "Rolling back system state to last verified snapshot (T-minus 10m)...", type: 'info' as const },
        { msg: "Snapshot restoration complete. Malware purged.", type: 'success' as const },
        { msg: "System integrity verified. Reconnecting to grid.", type: 'success' as const },
        { msg: "Threat neutralized. Patching update vulnerability.", type: 'success' as const },
      ]
    },
    {
      type: 'Man-in-the-Middle',
      severity: 'High' as const,
      source: '10.0.4.55',
      target: 'Node-to-Node Comms',
      steps: [
        { msg: "Verifying certificate chains for inter-node traffic...", type: 'info' as const },
        { msg: "ALERT: Invalid SSL certificate presented by Node-4", type: 'warn' as const },
        { msg: "THREAT IDENTIFIED: ARP Spoofing / MitM Attempt", type: 'error' as const },
        { msg: "Origin: Internal IP 10.0.4.55 (Compromised IoT Sensor)", type: 'error' as const },
        { msg: "Enforcing strict TLS 1.3 mutual authentication...", type: 'info' as const },
        { msg: "Flushing ARP tables and re-assigning static routes...", type: 'info' as const },
        { msg: "Isolating compromised sensor 10.0.4.55.", type: 'success' as const },
        { msg: "Communication channel re-encrypted and verified.", type: 'success' as const },
        { msg: "Threat neutralized. Internal security scan initiated.", type: 'success' as const },
      ]
    }
  ];

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const runSimulation = async () => {
    if (isSimulating) return;
    
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    setActiveScenario(scenario);
    setIsSimulating(true);
    setLogs([]);
    setCurrentStep(0);

    const threatId = addThreat({
      type: scenario.type,
      severity: scenario.severity,
      source: scenario.source,
      target: scenario.target,
      details: ['Initial anomaly detected', 'Analyzing threat signature...']
    });

    for (let i = 0; i < scenario.steps.length; i++) {
      setCurrentStep(i);
      setLogs(prev => [...prev, scenario.steps[i]]);
      
      if (i === 4) {
        updateThreatStatus(threatId, 'Analyzing', 'Deep packet inspection in progress...');
      }
      if (i === 7) {
        updateThreatStatus(threatId, 'Mitigating', 'Automated response protocol active...');
      }
      
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));
    }

    updateThreatStatus(threatId, 'Neutralized', 'Threat successfully purged from system.');
    setIsSimulating(false);
  };

  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-end justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <h2 className="text-5xl font-black tracking-tighter text-white uppercase leading-none">THREAT_DETECTION</h2>
          <p className="text-cyber-accent text-[10px] font-black uppercase tracking-[0.5em] mt-3">Real-time Grid Security Monitoring</p>
        </motion.div>
        <div className="flex gap-4">
          <button 
            onClick={() => setLogs([])}
            className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-white/80 hover:text-white hover:bg-white/10 transition-all duration-500 shadow-lg"
          >
            <RotateCcw className="w-4 h-4" />
            Clear Console
          </button>
          <button 
            onClick={runSimulation}
            disabled={isSimulating}
            className={clsx(
              "flex items-center gap-3 px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 shadow-[0_0_20px_rgba(6,182,212,0.2)]",
              isSimulating 
                ? "bg-white/10 text-white/40 cursor-not-allowed border border-white/10" 
                : "bg-cyber-accent text-black hover:bg-white hover:scale-105 active:scale-95"
            )}
          >
            {isSimulating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
            {isSimulating ? 'SIMULATION_ACTIVE' : 'START_ATTACK_SIMULATION'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Visual Status */}
        <div className="lg:col-span-8 space-y-8">
          <div className="neural-glass hud-border p-10 min-h-[450px] flex flex-col rounded-2xl border border-white/10 relative overflow-hidden bg-black/40 shadow-2xl">
            <div className="flex items-center justify-between mb-10 relative z-10">
              <div className="flex items-center gap-4">
                <div className={clsx(
                  "w-2.5 h-2.5 rounded-full shadow-[0_0_10px_currentColor]",
                  isSimulating ? "text-red-500 bg-red-500 animate-pulse" : "text-cyber-accent bg-cyber-accent"
                )} />
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">SECURITY_STATUS: <span className={isSimulating ? "text-red-500" : "text-cyber-accent"}>{isSimulating ? 'THREAT_ACTIVE' : 'OPTIMAL'}</span></h3>
              </div>
              <div className="flex gap-6">
                <div className="flex items-center gap-2.5 text-[9px] font-black text-white/80 uppercase tracking-widest">
                  <Globe size={14} className="text-cyber-accent" /> GLOBAL_NODES: 12/12
                </div>
                <div className="flex items-center gap-2.5 text-[9px] font-black text-white/80 uppercase tracking-widest">
                  <Lock size={14} className="text-cyber-accent" /> ENCRYPTION: AES-256
                </div>
              </div>
            </div>

            <div className="flex-1 relative flex items-center justify-center">
              {/* Visual Grid Simulation */}
              <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
                <div className="w-full h-full border border-cyber-accent grid grid-cols-8 grid-rows-6">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <div key={i} className="border border-cyber-accent/20" />
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <AnimatePresence mode="wait">
                  {isSimulating ? (
                    <motion.div 
                      key="active"
                      initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                      transition={{ duration: 0.5 }}
                      className="flex flex-col items-center"
                    >
                      <div className="relative">
                        <motion.div 
                          animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.4, 0.1] }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                          className="absolute inset-0 bg-red-500 rounded-full blur-[60px]"
                        />
                        <div className="w-40 h-40 rounded-full border-2 border-red-500/30 flex items-center justify-center bg-red-500/5 relative z-10 backdrop-blur-sm">
                          <div className="w-32 h-32 rounded-full border border-red-500/50 flex items-center justify-center bg-red-500/10">
                            <ShieldAlert size={80} className="text-red-500 animate-pulse" />
                          </div>
                        </div>
                      </div>
                      <h4 className="mt-10 text-4xl font-black text-red-500 uppercase tracking-tighter">
                        {activeScenario?.type || 'THREAT_DETECTED'}
                      </h4>
                      <div className="mt-4 flex items-center gap-3 px-4 py-1.5 rounded-md bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-[10px] uppercase tracking-widest shadow-lg">
                        <Activity size={14} />
                        <span>TARGET: {activeScenario?.target || 'ANALYZING...'}</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="idle"
                      initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                      transition={{ duration: 0.5 }}
                      className="flex flex-col items-center"
                    >
                      <div className="relative">
                        <motion.div 
                          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.2, 0.05] }}
                          transition={{ repeat: Infinity, duration: 4 }}
                          className="absolute inset-0 bg-cyber-accent rounded-full blur-[60px]"
                        />
                        <div className="w-40 h-40 rounded-full border-2 border-cyber-accent/20 flex items-center justify-center bg-cyber-accent/5 relative z-10 backdrop-blur-sm">
                          <div className="w-32 h-32 rounded-full border border-cyber-accent/30 flex items-center justify-center bg-cyber-accent/10">
                            <ShieldCheck size={80} className="text-cyber-accent" />
                          </div>
                        </div>
                      </div>
                      <h4 className="mt-10 text-4xl font-black text-cyber-accent uppercase tracking-tighter">GRID_SECURE</h4>
                      <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.4em] mt-3">All protocols operational</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Decorative Lines */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            </div>

            {/* Step Progress */}
            {isSimulating && (
              <div className="mt-10 grid grid-cols-11 gap-2">
                {activeScenario?.steps.map((_, i) => (
                  <div 
                    key={i} 
                    className={clsx(
                      "h-1.5 rounded-full transition-all duration-700",
                      i <= currentStep ? "bg-cyber-accent shadow-[0_0_15px_rgba(6,182,212,0.5)]" : "bg-white/10"
                    )}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Terminal Output */}
          <div className="neural-glass hud-border bg-black/60 rounded-2xl overflow-hidden flex flex-col h-80 border border-white/10 shadow-2xl">
            <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Terminal size={14} className="text-cyber-accent" />
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/80">SYSTEM_SECURITY_CONSOLE</span>
              </div>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500/40 border border-red-500/60" />
                <div className="w-2 h-2 rounded-full bg-indigo-500/40 border border-indigo-500/60" />
                <div className="w-2 h-2 rounded-full bg-cyber-accent/40 border border-cyber-accent/60" />
              </div>
            </div>
            <div className="flex-1 p-6 font-mono text-[11px] overflow-y-auto space-y-2 custom-scrollbar bg-black/40">
              {logs.length === 0 && (
                <p className="text-white/40 italic tracking-widest">Waiting for neural system input...</p>
              )}
              {logs.map((log, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={clsx(
                    "flex gap-4 items-start",
                    log.type === 'info' && "text-white/80",
                    log.type === 'warn' && "text-indigo-400",
                    log.type === 'error' && "text-red-500 font-bold",
                    log.type === 'success' && "text-cyber-accent font-bold"
                  )}
                >
                  <span className="opacity-60 shrink-0">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                  <span className="opacity-60 shrink-0 tracking-tighter">SEC_LOG:</span>
                  <span className="tracking-wide leading-relaxed">{log.msg}</span>
                </motion.div>
              ))}
              <div ref={logEndRef} />
            </div>
          </div>
        </div>

        {/* Right Column: Stats & History */}
        <div className="lg:col-span-4 space-y-8">
          <div className="neural-glass hud-border p-8 rounded-2xl border border-white/10 bg-black/40 shadow-xl">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 flex items-center gap-3 text-white">
              <Cpu size={18} className="text-cyber-accent" /> HARDWARE_HEALTH
            </h3>
            <div className="space-y-6">
              {[
                { label: 'FIREWALL_CPU_LOAD', val: 24 },
                { label: 'IDS_MEMORY_USAGE', val: 42 },
                { label: 'WAF_TRAFFIC_LOAD', val: 12 },
              ].map((stat, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                    <span className="text-white/80">{stat.label}</span>
                    <span className="text-white">{isSimulating && i === 0 ? '88%' : `${stat.val}%`}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden border border-white/10">
                    <motion.div 
                      animate={{ width: isSimulating && i === 0 ? '88%' : `${stat.val}%` }}
                      transition={{ duration: 1, ease: "circOut" }}
                      className={clsx(
                        "h-full rounded-full transition-colors duration-500",
                        isSimulating && i === 0 ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]" : "bg-cyber-accent shadow-[0_0_10px_rgba(6,182,212,0.6)]"
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="neural-glass hud-border flex flex-col h-[550px] rounded-2xl border border-white/10 overflow-hidden bg-black/40 shadow-2xl">
            <div className="p-8 border-b border-white/10 bg-white/5">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">SIMULATION_HISTORY</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {threatHistory.length > 0 ? threatHistory.map((item) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={item.id} 
                  className="p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyber-accent/30 transition-all duration-500 group cursor-pointer shadow-lg"
                >
                  <div className="flex justify-between items-start mb-3">
                    <p className="text-[11px] font-black tracking-tight uppercase text-white group-hover:text-cyber-accent transition-colors">{item.type}</p>
                    <span className="text-[8px] font-black px-2 py-1 rounded-md uppercase bg-cyber-accent/10 text-cyber-accent border border-cyber-accent/30">
                      NEUTRALIZED
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[9px] text-white/60 font-black uppercase tracking-widest">
                    <span>{item.timestamp.toLocaleTimeString()}</span>
                    <span className="text-cyber-accent">LVL: {item.severity}</span>
                  </div>
                </motion.div>
              )) : (
                <div className="h-full flex flex-col items-center justify-center opacity-40 text-center">
                  <Activity size={64} className="mb-6 text-cyber-accent" />
                  <p className="text-[10px] font-black uppercase tracking-[0.4em]">No neural records</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CyberDetection;
