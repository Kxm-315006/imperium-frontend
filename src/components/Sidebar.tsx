import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  ShieldAlert, 
  Database, 
  Terminal, 
  Cpu,
  LogOut
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'motion/react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'CORE', path: '/dashboard' },
    { icon: Activity, label: 'GRID', path: '/grid-monitoring' },
    { icon: Cpu, label: 'NODES', path: '/device-status' },
    { icon: ShieldAlert, label: 'THREATS', path: '/cyber-detection' },
    { icon: Database, label: 'LEDGER', path: '/security-ledger' },
    { icon: Terminal, label: 'LOGS', path: '/system-logs' },
  ];

  return (
    <aside className="w-20 hover:w-64 h-[calc(100vh-2rem)] m-4 neural-glass rounded-2xl flex flex-col fixed left-0 top-0 z-50 transition-all duration-500 group overflow-hidden">
      <div className="p-6 flex flex-col items-center group-hover:items-start transition-all">
        <div className="w-8 h-8 bg-cyber-accent rounded-sm flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)]">
          <ShieldAlert className="w-5 h-5 text-cyber-bg" />
        </div>
        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          <h1 className="text-lg font-black text-white tracking-tighter">IMPERIUM</h1>
          <p className="text-[7px] text-cyber-accent uppercase tracking-[0.3em] font-black">Neural Grid Control</p>
        </div>
      </div>
      
      <nav className="flex-1 px-3 py-6 space-y-4 overflow-y-auto custom-scrollbar overflow-x-hidden">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-4 px-3 py-3 rounded-xl transition-all relative overflow-hidden",
              isActive 
                ? "text-cyber-accent bg-cyber-accent/10" 
                : "text-white/60 hover:text-white hover:bg-white/10"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon className="w-6 h-6 shrink-0" />
                <span className="font-black text-[10px] tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.label}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute left-0 w-1 h-6 bg-cyber-accent rounded-r-full shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-white/5">
        <NavLink
          to="/"
          className="flex items-center gap-4 px-3 py-3 rounded-xl text-cyber-alert hover:bg-cyber-alert/10 transition-all"
        >
          <LogOut className="w-6 h-6 shrink-0" />
          <span className="font-bold text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            TERMINATE
          </span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
