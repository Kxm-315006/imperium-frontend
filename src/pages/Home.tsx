import React from 'react';
import { Shield, Zap, Lock, ArrowRight, Globe, Cpu, Network, Database } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const Home = () => {
  return (
    <div className="min-h-screen bg-cyber-bg relative font-sans selection:bg-cyber-accent selection:text-black">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-cyber-accent/8 blur-[150px] rounded-full opacity-50"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] bg-cyber-accent/8 blur-[150px] rounded-full opacity-30"></div>
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#06b6d4 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }}></div>
        
        {/* Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-50 pointer-events-none bg-[length:100%_2px,3px_100%]"></div>
      </div>

      <nav className="relative z-10 max-w-7xl mx-auto px-12 h-32 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-cyber-accent/5 border border-cyber-accent/20 flex items-center justify-center text-cyber-accent shadow-[0_0_20px_rgba(6,182,212,0.1)] group-hover:scale-110 transition-transform duration-500">
            <Shield className="w-6 h-6" />
          </div>
          <span className="text-3xl font-black tracking-tighter text-white/90 uppercase">IMPERIUM</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-12"
        >
          <Link to="/login" className="text-[10px] font-black text-white/60 hover:text-cyber-accent uppercase tracking-[0.4em] transition-all duration-500">LOGIN_PORTAL</Link>
          <Link to="/login" className="bg-cyber-accent text-black px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-white transition-all duration-500 shadow-[0_0_30px_rgba(6,182,212,0.2)] active:scale-95">
            ENTER_CONTROL_CENTER
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-12 pt-24 pb-48">
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "circOut" }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-cyber-accent/5 border border-cyber-accent/20 text-cyber-accent text-[9px] font-black uppercase tracking-[0.4em] mb-10 shadow-[0_0_15px_rgba(6,182,212,0.05)]">
              <Lock className="w-3 h-3" />
              NEXT-GEN_GRID_SECURITY_PROTOCOL
            </div>
            <h1 className="text-[100px] font-black tracking-tighter leading-[0.85] mb-12 text-white/90 uppercase">
              SECURE_THE <br />
              <span className="text-cyber-accent">FUTURE_GRID.</span>
            </h1>
            <div className="neural-glass hud-border p-8 rounded-2xl border border-white/10 bg-white/5 mb-12 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <h3 className="text-[11px] font-black text-cyber-accent uppercase tracking-[0.4em] mb-4">MISSION_OBJECTIVE</h3>
              <p className="text-sm text-white/70 leading-relaxed font-medium tracking-wide uppercase">
                Build IMPERIUM, an enterprise-grade Cyber-Physical Security Information and Event Management (SIEM) system for Smart Grids. 
                The system acts as a live Digital Twin, utilizing a Behavioral Anomaly Engine to detect physical behavioral anomalies, 
                a Zero-Trust PKI architecture to block unauthorized payloads, and an immutable Blockchain ledger for forensic logging.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-10">
              <Link to="/login" className="bg-white/5 border border-white/10 px-12 py-6 rounded-2xl text-[13px] font-black uppercase tracking-[0.3em] text-white flex items-center gap-4 group hover:bg-cyber-accent hover:text-black hover:border-cyber-accent transition-all duration-700 shadow-2xl active:scale-95">
                INITIALIZE_SYSTEM
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
              </Link>
              <div className="text-[9px] font-black text-white/40 uppercase tracking-[0.3em] leading-loose">
                SYSTEM_STATUS: <span className="text-cyber-accent">OPERATIONAL</span> <br />
                ENCRYPTION: <span className="text-white/80">RSA-2048_ACTIVE</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "circOut" }}
            className="relative"
          >
            <div className="relative z-10 neural-glass hud-border p-12 aspect-square flex items-center justify-center overflow-hidden group rounded-[40px] border border-white/5 bg-black/40 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              <Zap className="w-64 h-64 text-cyber-accent animate-pulse opacity-80" />
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-12 left-12 neural-glass hud-border p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl"
              >
                <div className="text-[9px] font-black text-cyber-accent uppercase tracking-[0.3em] mb-2">STABILITY_INDEX</div>
                <div className="text-3xl font-black text-white/90 tracking-tighter">99.9%</div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-16 right-12 neural-glass hud-border p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl"
              >
                <div className="text-[9px] font-black text-red-500 uppercase tracking-[0.3em] mb-2">ACTIVE_THREATS</div>
                <div className="text-3xl font-black text-white/90 tracking-tighter">00_CLEAN</div>
              </motion.div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full animate-[spin_20s_linear_infinite]"></div>
          </motion.div>
        </div>

        {/* New Data Sections */}
        <div className="grid md:grid-cols-3 gap-12 mb-32">
          {[
            { 
              title: "ZERO_TRUST_PKI", 
              desc: "Every command requires RSA-2048 cryptographic verification at the hardware level.",
              stats: "100%_VERIFIED",
              icon: Shield 
            },
            { 
              title: "BEHAVIORAL_ENGINE", 
              desc: "Advanced engines monitor physical physics (Voltage, Frequency) to detect spoofed commands.",
              stats: "0.02ms_LATENCY",
              icon: Cpu 
            },
            { 
              title: "BLOCKCHAIN_LEDGER", 
              desc: "Immutable SHA-256 forensic logging for every system state change and user action.",
              stats: "14.8k_BLOCKS",
              icon: Database 
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="neural-glass hud-border p-10 rounded-3xl border border-white/5 bg-white/2 hover:bg-white/5 transition-all duration-500"
            >
              <feature.icon className="w-10 h-10 text-cyber-accent mb-8" />
              <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tighter">{feature.title}</h3>
              <p className="text-[11px] text-white/50 uppercase tracking-widest leading-relaxed mb-8">{feature.desc}</p>
              <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em]">STATUS_METRIC</span>
                <span className="text-[10px] font-black text-cyber-accent uppercase tracking-widest">{feature.stats}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* System Architecture / Live Feed Mockup */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="neural-glass hud-border rounded-[40px] border border-white/5 bg-black/40 overflow-hidden"
        >
          <div className="p-12 border-b border-white/5 flex justify-between items-center bg-white/2">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter">TACTICAL_GRID_OVERVIEW</h3>
              <p className="text-[10px] font-black text-cyber-accent uppercase tracking-[0.4em] mt-2">Live Topology & Neural Sync</p>
            </div>
            <div className="flex gap-8">
              <div className="text-right">
                <div className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">NETWORK_LOAD</div>
                <div className="text-xl font-black text-white">842.5 MW</div>
              </div>
              <div className="text-right">
                <div className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">NODES_ACTIVE</div>
                <div className="text-xl font-black text-white">1,248</div>
              </div>
            </div>
          </div>
          <div className="p-12 grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <p className="text-sm text-white/60 leading-relaxed uppercase tracking-wide">
                The IMPERIUM SIEM architecture utilizes a tiered security model. Edge nodes process local telemetry via anomaly detection engines, 
                while the central gateway enforces Zero-Trust PKI verification. All verified state transitions are committed to the 
                blockchain ledger for absolute forensic accountability.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <div className="text-[9px] font-black text-cyber-accent uppercase tracking-widest mb-2">ENGINE_LOSS</div>
                  <div className="text-2xl font-black text-white">0.042</div>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <div className="text-[9px] font-black text-cyber-accent uppercase tracking-widest mb-2">PKI_AUTH_RT</div>
                  <div className="text-2xl font-black text-white">12ms</div>
                </div>
              </div>
            </div>
            <div className="relative aspect-video rounded-3xl bg-black/40 border border-white/5 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#06b6d4 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
              <Network className="w-32 h-32 text-cyber-accent/20 animate-pulse" />
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div className="space-y-2">
                  <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div animate={{ x: [-128, 128] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-full h-full bg-cyber-accent" />
                  </div>
                  <div className="text-[8px] font-black text-white/40 uppercase tracking-widest">TOPOLOGY_SCAN_IN_PROGRESS</div>
                </div>
                <div className="text-[10px] font-black text-cyber-accent uppercase tracking-widest">SECURE_LINK_ESTABLISHED</div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-20 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-[9px] font-black text-white/40 uppercase tracking-[0.5em]">
            © 2026 IMPERIUM_CYBERSECURITY_SYSTEMS // ALL_RIGHTS_RESERVED
          </div>
          <div className="flex gap-12">
            {['PRIVACY_POLICY', 'TERMS_OF_SERVICE', 'CONTACT_SUPPORT'].map(link => (
              <a key={link} href="#" className="text-[9px] font-black text-white/40 hover:text-cyber-accent uppercase tracking-[0.3em] transition-all duration-500">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
