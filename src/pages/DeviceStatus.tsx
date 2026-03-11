import React, { useState } from 'react';
import { Cpu, MapPin, Zap, Search, Filter, MoreVertical, RefreshCw, Plus, Trash2, Power, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';
import { useDevices, Device } from '../context/DeviceContext';
import { useLogs } from '../context/LogContext';

const DeviceStatus = () => {
  const { devices, loading, refreshDevices, addDevice, removeDevice, updateDevice } = useDevices();
  const { addLog } = useLogs();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [activeActionMenu, setActiveActionMenu] = useState<string | null>(null);

  // New Device Form State
  const [newDeviceId, setNewDeviceId] = useState('');
  const [newDeviceLocation, setNewDeviceLocation] = useState('');

  const handleRegister = () => {
    if (!newDeviceId || !newDeviceLocation) return;

    const newDevice: Device = {
      id: newDeviceId,
      location: newDeviceLocation,
      status: 'Online',
      usage: '0.0 kW',
      temp: '25°C'
    };

    addDevice(newDevice);
    addLog(`New device registered: ${newDeviceId} at ${newDeviceLocation}`, 'SUCCESS');
    
    // Reset form
    setNewDeviceId('');
    setNewDeviceLocation('');
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    removeDevice(id);
    addLog(`Device decommissioned: ${id}`, 'WARNING');
    setActiveActionMenu(null);
  };

  const handleToggleStatus = (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'Online' ? 'Offline' : 'Online';
    updateDevice(id, { status: nextStatus as any });
    addLog(`Device ${id} status changed to ${nextStatus}`, nextStatus === 'Online' ? 'INFO' : 'WARNING');
    setActiveActionMenu(null);
  };

  const filteredDevices = devices.filter(d => 
    d.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-end justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <h2 className="text-5xl font-black tracking-tighter text-white uppercase leading-none">DEVICE_STATUS</h2>
          <p className="text-cyber-accent text-[10px] font-black uppercase tracking-[0.5em] mt-3">Edge Device Health & Telemetry</p>
        </motion.div>
        <button 
          onClick={() => {
            refreshDevices();
            addLog('Manual device synchronization initiated', 'INFO');
          }}
          className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-cyber-accent hover:border-cyber-accent/50 hover:bg-white/10 transition-all duration-500 shadow-lg"
        >
          <RefreshCw className={clsx("w-4 h-4", loading && "animate-spin")} />
          Sync Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Cpu, label: 'TOTAL_DEVICES', value: devices.length, color: 'text-cyber-accent' },
          { icon: Zap, label: 'AVG_POWER_USAGE', value: '14.2 kW', color: 'text-indigo-400' },
          { icon: MapPin, label: 'ACTIVE_LOCATIONS', value: Array.from(new Set(devices.map(d => d.location))).length, color: 'text-cyber-alert' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="neural-glass hud-border p-8 flex items-center gap-6 rounded-2xl border border-white/10 group hover:bg-white/10 transition-all duration-700"
          >
            <div className={clsx("w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all duration-500", stat.color)}>
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[9px] font-black text-white/60 uppercase tracking-[0.3em] mb-2">{stat.label}</p>
              <h3 className="text-3xl font-black tracking-tighter text-white">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="neural-glass hud-border rounded-2xl overflow-hidden border border-white/10 bg-black/40">
        <div className="p-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/5">
          <div className="relative w-full md:w-[450px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
            <input 
              type="text" 
              placeholder="SEARCH_BY_ID_OR_LOCATION..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-[11px] font-black tracking-widest text-white placeholder:text-white/40 focus:outline-none focus:border-cyber-accent/50 focus:bg-white/10 transition-all duration-500 uppercase"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-white hover:bg-white/10 transition-all duration-500">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button 
              onClick={() => setShowModal(true)}
              className="px-8 py-4 bg-cyber-accent text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-white transition-all duration-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] active:scale-95 flex items-center gap-2"
            >
              <Plus size={14} />
              Register Device
            </button>
          </div>
        </div>

        <div className="overflow-x-auto overflow-y-auto max-h-[600px] custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5">
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">DEVICE_ID</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">LOCATION_COORDS</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">STATUS_STATE</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">POWER_USAGE</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">THERMAL_RT</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredDevices.map((device, i) => (
                <tr key={device.id} className="hover:bg-white/10 transition-all group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 group-hover:text-cyber-accent transition-colors duration-500 border border-white/10">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-black text-white group-hover:text-cyber-accent transition-colors">{device.id}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-[10px] font-black text-white/70 tracking-widest uppercase">{device.location}</td>
                  <td className="px-8 py-5">
                    <span className={clsx(
                      "inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[9px] font-black uppercase border",
                      device.status === 'Online' ? "bg-cyber-accent/10 text-cyber-accent border-cyber-accent/30" :
                      device.status === 'Warning' ? "bg-indigo-500/10 text-indigo-500 border-indigo-500/30" :
                      "bg-cyber-alert/10 text-cyber-alert border-cyber-alert/30"
                    )}>
                      <div className={clsx(
                        "w-1 h-1 rounded-full",
                        device.status === 'Online' ? "bg-cyber-accent animate-pulse shadow-[0_0_5px_#06b6d4]" :
                        device.status === 'Warning' ? "bg-indigo-500 animate-pulse shadow-[0_0_5px_#6366f1]" :
                        "bg-cyber-alert shadow-[0_0_5px_#ef4444]"
                      )}></div>
                      {device.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-[11px] font-black text-white font-mono">{device.usage}</td>
                  <td className="px-8 py-5 text-[11px] font-black text-white font-mono">{device.temp}</td>
                  <td className="px-8 py-5 relative">
                    <button 
                      onClick={() => setActiveActionMenu(activeActionMenu === device.id ? null : device.id)}
                      className="p-2 text-white/40 hover:text-cyber-accent hover:bg-white/10 rounded-lg transition-all duration-500"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>
                    
                    {activeActionMenu === device.id && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setActiveActionMenu(null)}
                        />
                        <div className="absolute right-8 top-12 w-48 neural-glass border border-white/10 rounded-xl p-2 z-20 shadow-2xl animate-in fade-in zoom-in duration-200">
                          <button 
                            onClick={() => handleToggleStatus(device.id, device.status)}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-[9px] font-black uppercase tracking-widest text-white/70 hover:text-cyber-accent hover:bg-white/5 rounded-lg transition-all"
                          >
                            <Power className="w-3.5 h-3.5" />
                            {device.status === 'Online' ? 'DEACTIVATE' : 'ACTIVATE'}
                          </button>
                          <button 
                            onClick={() => {
                              updateDevice(device.id, { status: 'Warning' });
                              addLog(`Manual alert triggered for ${device.id}`, 'WARNING');
                              setActiveActionMenu(null);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-[9px] font-black uppercase tracking-widest text-white/70 hover:text-indigo-500 hover:bg-white/5 rounded-lg transition-all"
                          >
                            <AlertTriangle className="w-3.5 h-3.5" />
                            TRIGGER_ALERT
                          </button>
                          <div className="h-px bg-white/10 my-1" />
                          <button 
                            onClick={() => handleDelete(device.id)}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-[9px] font-black uppercase tracking-widest text-cyber-alert hover:bg-cyber-alert/10 rounded-lg transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            DELETE_NODE
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {filteredDevices.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center text-[10px] font-black text-white/40 uppercase tracking-[0.5em]">
                    NO_DEVICES_MATCH_SEARCH_CRITERIA
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Register Device Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg neural-glass hud-border p-10 rounded-3xl border border-white/10 bg-cyber-bg shadow-2xl"
            >
              <h3 className="text-3xl font-black tracking-tighter text-white uppercase mb-2">REGISTER_NEW_DEVICE</h3>
              <p className="text-[10px] font-black text-cyber-accent uppercase tracking-[0.3em] mb-8">Initialize Edge Node Protocol</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[9px] font-black text-white/60 uppercase tracking-[0.2em] mb-3">DEVICE_ID_ASSIGNMENT</label>
                  <input 
                    type="text" 
                    placeholder="e.g. DEV-XXXX" 
                    value={newDeviceId}
                    onChange={(e) => setNewDeviceId(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-5 text-[11px] font-black text-white placeholder:text-white/20 focus:outline-none focus:border-cyber-accent/50 transition-all" 
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-white/60 uppercase tracking-[0.2em] mb-3">GEOSPATIAL_LOCATION</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Substation E" 
                    value={newDeviceLocation}
                    onChange={(e) => setNewDeviceLocation(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-5 text-[11px] font-black text-white placeholder:text-white/20 focus:outline-none focus:border-cyber-accent/50 transition-all" 
                  />
                </div>
                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-white/60 uppercase tracking-[0.2em] hover:bg-white/10 transition-all"
                  >
                    CANCEL_INIT
                  </button>
                  <button 
                    onClick={handleRegister}
                    disabled={!newDeviceId || !newDeviceLocation}
                    className="flex-1 py-4 bg-cyber-accent text-black rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    CONFIRM_REGISTRATION
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DeviceStatus;
