import React, { useState, useMemo } from 'react';
import { Database, ShieldCheck, Hash, User, Clock, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';

const SecurityLedger = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const ledgerData = [
    { index: 1, timestamp: '2026-03-11 14:20:01', command: 'SET_VOLTAGE_LIMIT', sender: 'Admin_Krish', hash: '0x8f2a...9c1e' },
    { index: 2, timestamp: '2026-03-11 14:22:15', command: 'ISOLATE_NODE_14', sender: 'System_Auto', hash: '0x4d1b...2a3f' },
    { index: 3, timestamp: '2026-03-11 14:25:30', command: 'RESET_SUBSTATION_7', sender: 'Admin_Krish', hash: '0x1e9c...8b4d' },
    { index: 4, timestamp: '2026-03-11 14:30:12', command: 'UPDATE_FIREWALL', sender: 'Sec_Bot_01', hash: '0x7a2d...5f6e' },
    { index: 5, timestamp: '2026-03-11 14:35:45', command: 'ENABLE_BACKUP_GEN', sender: 'Admin_Sarah', hash: '0x3c8e...1a2b' },
    { index: 6, timestamp: '2026-03-11 14:40:00', command: 'SYNC_BLOCKCHAIN', sender: 'System_Core', hash: '0x9b4f...7c8d' },
    { index: 7, timestamp: '2026-03-11 14:45:12', command: 'REBOOT_ROUTER_09', sender: 'Admin_Krish', hash: '0x2d3e...4f5g' },
    { index: 8, timestamp: '2026-03-11 14:50:05', command: 'FLUSH_CACHE', sender: 'System_Auto', hash: '0x5h6i...7j8k' },
    { index: 9, timestamp: '2026-03-11 14:55:30', command: 'SCAN_NETWORK', sender: 'Sec_Bot_01', hash: '0x8l9m...0n1o' },
    { index: 10, timestamp: '2026-03-11 15:00:15', command: 'UPDATE_FIRMWARE', sender: 'Admin_Sarah', hash: '0x1p2q...3r4s' },
  ];

  const filteredData = useMemo(() => {
    return ledgerData
      .filter(item => 
        item.command.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.hash.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, visibleCount);
  }, [searchTerm, visibleCount]);

  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-end justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <h2 className="text-5xl font-black tracking-tighter text-white uppercase leading-none">SECURITY_LEDGER</h2>
          <p className="text-cyber-accent text-[10px] font-black uppercase tracking-[0.5em] mt-3">Blockchain-Verified Command History</p>
        </motion.div>
        <div className="flex items-center gap-3 px-6 py-3 bg-cyber-accent/10 border border-cyber-accent/40 rounded-xl text-cyber-accent text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          <ShieldCheck className="w-4 h-4" />
          Ledger Integrity Verified
        </div>
      </div>

      <div className="neural-glass hud-border p-8 rounded-2xl border border-white/10 bg-white/5">
        <h3 className="text-[11px] font-black text-cyber-accent uppercase tracking-[0.4em] mb-4">CRYPTOGRAPHIC_INTEGRITY_PROTOCOL</h3>
        <p className="text-sm text-white/70 leading-relaxed font-medium tracking-wide uppercase">
          IMPERIUM utilizes SHA-256 cryptographic hashing to create an immutable blockchain ledger. 
          Each command is hashed with the previous block's signature, ensuring that any unauthorized modification of historical data 
          instantly invalidates the entire chain. This Zero-Trust architecture guarantees forensic non-repudiation and 
          absolute data integrity for all smart grid operations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Database, label: 'TOTAL_BLOCKS', value: '14,829' },
          { icon: Hash, label: 'CURRENT_HASH', value: '0x9b4f...7c8d', mono: true },
          { icon: Clock, label: 'LAST_UPDATE', value: '10s ago' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="neural-glass hud-border p-8 flex items-center gap-6 rounded-2xl border border-white/10 group hover:bg-white/10 transition-all duration-700"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-cyber-accent/50 transition-all duration-500 text-cyber-accent">
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[9px] font-black text-white/60 uppercase tracking-[0.3em] mb-2">{stat.label}</p>
              <h3 className={clsx("text-3xl font-black tracking-tighter text-white", stat.mono && "font-mono text-xl")}>{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="neural-glass hud-border rounded-2xl overflow-hidden border border-white/10">
        <div className="p-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/5">
          <h3 className="text-[10px] font-black tracking-[0.3em] text-white/80 uppercase">IMMUTABLE_COMMAND_LOG</h3>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
            <input 
              type="text" 
              placeholder="SEARCH_LEDGER..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-[11px] font-black tracking-widest text-white placeholder:text-white/40 focus:outline-none focus:border-cyber-accent/50 focus:bg-white/10 transition-all duration-500 uppercase"
            />
          </div>
        </div>
        <div className="overflow-x-auto overflow-y-auto max-h-[600px] custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5">
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">INDEX</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">TIMESTAMP</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">COMMAND_EXECUTED</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">SENDER_ID</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">BLOCK_HASH_SIGNATURE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredData.map((item) => (
                <tr key={item.index} className="hover:bg-white/10 transition-all group">
                  <td className="px-8 py-5 text-[11px] font-black text-cyber-accent font-mono tracking-widest">#{item.index.toString().padStart(4, '0')}</td>
                  <td className="px-8 py-5 text-[10px] font-black text-white/70 tracking-widest uppercase">{item.timestamp}</td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-[10px] font-mono font-black text-white group-hover:border-cyber-accent/50 transition-all duration-500">
                      {item.command}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/60 group-hover:text-cyber-accent transition-colors duration-500 border border-white/10">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-black text-white group-hover:text-cyber-accent transition-colors uppercase tracking-widest">{item.sender}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-[11px] font-black text-white/60 font-mono tracking-tighter group-hover:text-white transition-colors">{item.hash}</td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-[10px] font-black text-white/40 uppercase tracking-[0.5em]">
                    NO_RECORDS_FOUND_IN_LEDGER
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {visibleCount < ledgerData.length && searchTerm === '' && (
          <div className="p-6 border-t border-white/10 text-center bg-white/5">
            <button 
              onClick={() => setVisibleCount(prev => prev + 4)}
              className="text-[10px] font-black text-white/60 uppercase tracking-[0.4em] hover:text-cyber-accent transition-all duration-500"
            >
              LOAD_MORE_BLOCKS
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecurityLedger;
