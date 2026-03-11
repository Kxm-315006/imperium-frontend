import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, User, ArrowRight, AlertCircle, Cpu, Network } from 'lucide-react';
import { motion } from 'motion/react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate login
    setTimeout(() => {
      const validUsers = [
        { u: 'admin', p: 'admin' }
      ];

      const user = validUsers.find(v => v.u === username && v.p === password);

      if (user) {
        navigate('/dashboard');
      } else {
        setError('INVALID_CREDENTIALS. ACCESS_DENIED_BY_SECURITY_PROTOCOL.');
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-accent/8 blur-[150px] rounded-full opacity-50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#06b6d4 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "circOut" }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="text-center mb-12">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-cyber-accent/5 border border-cyber-accent/20 text-cyber-accent mb-8 shadow-[0_0_30px_rgba(6,182,212,0.1)] group hover:scale-110 transition-transform duration-700"
          >
            <Shield className="w-10 h-10" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-5xl font-black tracking-tighter mb-4 text-white/90 uppercase leading-none"
          >
            ACCESS_TERMINAL
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-cyber-accent text-[10px] font-black uppercase tracking-[0.5em] opacity-60"
          >
            Imperium Secure Auth v4.0 // NEURAL_ENCRYPTED
          </motion.p>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="neural-glass hud-border p-10 rounded-3xl border border-white/5 bg-black/40 shadow-2xl"
        >
          <form onSubmit={handleLogin} className="space-y-8">
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-5 bg-red-500/5 border border-red-500/20 rounded-xl flex items-center gap-4 text-red-500 text-[11px] font-black tracking-widest uppercase"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                {error}
              </motion.div>
            )}

            <div className="space-y-3">
              <label className="text-[9px] font-black text-white/60 uppercase tracking-[0.3em] ml-1">OPERATOR_IDENTIFIER</label>
              <div className="relative group">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-cyber-accent transition-colors duration-500" />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="ENTER_ID..." 
                  className="w-full bg-white/2 border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-[12px] font-black tracking-widest text-white/90 placeholder:text-white/20 focus:outline-none focus:border-cyber-accent/30 focus:bg-white/5 transition-all duration-500 uppercase"
                  required
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[9px] font-black text-white/60 uppercase tracking-[0.3em] ml-1">SECURITY_KEY_SEQUENCE</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-cyber-accent transition-colors duration-500" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full bg-white/2 border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-[12px] font-black tracking-widest text-white/90 placeholder:text-white/20 focus:outline-none focus:border-cyber-accent/30 focus:bg-white/5 transition-all duration-500 uppercase"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-cyber-accent text-black font-black uppercase tracking-[0.3em] py-5 rounded-2xl flex items-center justify-center gap-4 text-[13px] mt-10 disabled:opacity-20 hover:bg-white transition-all duration-500 shadow-[0_0_30px_rgba(6,182,212,0.2)] active:scale-95"
            >
              {loading ? (
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                  AUTHENTICATING...
                </div>
              ) : (
                <>
                  AUTHORIZE_ACCESS
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-white/5 flex justify-between items-center text-[9px] font-black text-white/40 uppercase tracking-[0.4em]">
            <span className="flex items-center gap-2"><Network size={12} /> ENCRYPTED_SESSION_ACTIVE</span>
            <span className="flex items-center gap-2"><Cpu size={12} /> IP: 192.168.1.104</span>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-10 text-[10px] font-black text-white/40 uppercase tracking-widest"
        >
          FORGOT_CREDENTIALS? <a href="#" className="text-cyber-accent/60 hover:text-cyber-accent transition-colors">CONTACT_SYSTEM_ADMIN</a>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;
