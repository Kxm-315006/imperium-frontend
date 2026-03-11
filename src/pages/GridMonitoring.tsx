import React, { useEffect, useState } from 'react';
import { Activity, Zap, Wind, Sun, Factory, ArrowUpRight, ArrowDownRight, RefreshCw, Download } from 'lucide-react';
import ChartCard from '../components/ChartCard';
import { getGridData } from '../services/api';
import { clsx } from 'clsx';
import { motion } from 'motion/react';
import { useDevices } from '../context/DeviceContext';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement,
} from 'chart.js';
import { Doughnut, Radar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, RadialLinearScale, PointElement, LineElement);

const GridMonitoring = () => {
  const { devices } = useDevices();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getGridData();
      setData(result);
    } catch (error) {
      console.error(error);
    } finally {
      setTimeout(() => setLoading(false), 600);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const doughnutData = {
    labels: ['Residential', 'Industrial', 'Commercial', 'Public'],
    datasets: [
      {
        data: data?.distribution || [35, 45, 15, 5],
        backgroundColor: [
          '#06b6d4',
          '#22d3ee',
          '#0891b2',
          '#0e7490',
        ],
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  };

  const radarData = {
    labels: ['Voltage', 'Frequency', 'Load', 'Stability', 'Efficiency', 'Capacity'],
    datasets: [
      {
        label: 'Current Status',
        data: [85, 92, 78, 95, 88, 70],
        backgroundColor: 'rgba(6, 182, 212, 0.15)',
        borderColor: '#06b6d4',
        pointBackgroundColor: '#06b6d4',
        borderWidth: 2,
      },
    ],
  };

  const stats = [
    { label: 'Current Load', value: data?.currentLoad || '842.5 MW', icon: Activity, trend: '+2.4%', up: true },
    { label: 'Voltage', value: data?.voltage || '230.4 V', icon: Zap, trend: '-0.1%', up: false },
    { label: 'Frequency', value: data?.frequency || '50.02 Hz', icon: Wind, trend: 'Stable', up: true },
    { label: 'Renewable Mix', value: data?.renewableMix || '42%', icon: Sun, trend: '+5.2%', up: true },
  ];

  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-end justify-between">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <h2 className="text-5xl font-black tracking-tighter text-white uppercase leading-none">GRID_MONITORING</h2>
          <p className="text-cyber-accent text-[10px] font-black uppercase tracking-[0.5em] mt-3">Live Power Distribution & Neural Metrics</p>
        </motion.div>
        <div className="flex gap-4">
          <button 
            onClick={fetchData}
            className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-cyber-accent hover:border-cyber-accent/50 hover:bg-white/10 transition-all duration-500 shadow-lg"
          >
            <RefreshCw className={clsx("w-4 h-4", loading && "animate-spin")} />
            Refresh
          </button>
          <button className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-white hover:bg-white/10 transition-all duration-500">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="neural-glass hud-border p-6 rounded-2xl group hover:bg-white/10 transition-all duration-700 border border-white/10 bg-black/20"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-cyber-accent group-hover:border-cyber-accent/50 transition-all duration-500">
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={clsx(
                "flex items-center gap-1.5 text-[9px] font-black px-2.5 py-1 rounded-md border",
                stat.up ? "bg-cyber-accent/10 text-cyber-accent border-cyber-accent/30" : "bg-cyber-alert/10 text-cyber-alert border-cyber-alert/30"
              )}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <p className="text-[9px] font-black text-white/60 uppercase tracking-[0.3em] mb-2">{stat.label}</p>
            <h3 className="text-3xl font-black tracking-tighter text-white">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ChartCard title="POWER_DISTRIBUTION" subtitle="Consumption breakdown by sector (%)">
          <div className="h-full flex items-center justify-center py-8">
            <div className="w-64 h-64">
              <Doughnut 
                data={doughnutData} 
                options={{ 
                  cutout: '75%', 
                  plugins: { 
                    legend: { 
                      position: 'bottom', 
                      labels: { 
                        color: 'rgba(255, 255, 255, 0.6)', 
                        font: { size: 9, weight: 'bold' }, 
                        padding: 25,
                        usePointStyle: true,
                        pointStyle: 'rectRounded'
                      } 
                    } 
                  } 
                }} 
              />
            </div>
          </div>
        </ChartCard>

        <ChartCard title="SYSTEM_PERFORMANCE_RADAR" subtitle="Multi-dimensional grid health assessment">
          <div className="h-full flex items-center justify-center py-8">
            <Radar 
              data={radarData} 
              options={{
                scales: {
                  r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: { color: 'rgba(255, 255, 255, 0.6)', font: { size: 9, weight: 'bold' } },
                    ticks: { display: false }
                  }
                },
                plugins: { legend: { display: false } }
              }}
            />
          </div>
        </ChartCard>
      </div>

      <div className="neural-glass hud-border rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl">
        <div className="p-8 border-b border-white/10 bg-white/5 flex justify-between items-center">
          <h3 className="text-[10px] font-black tracking-[0.3em] text-white uppercase">ACTIVE_SUBSTATIONS_LOG</h3>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-cyber-accent animate-pulse" />
            <span className="text-[9px] font-black text-cyber-accent uppercase tracking-widest">LIVE_FEED</span>
          </div>
        </div>
        <div className="overflow-x-auto overflow-y-auto max-h-[500px] custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5">
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">SUBSTATION_ID</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">LOCATION_COORDS</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">LOAD_MW</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">EFFICIENCY_RT</th>
                <th className="px-8 py-5 text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">STATUS_STATE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {devices.map((device) => (
                <tr key={device.id} className="hover:bg-white/10 transition-all group">
                  <td className="px-8 py-5 text-[11px] font-black text-white group-hover:text-cyber-accent transition-colors">{device.id}</td>
                  <td className="px-8 py-5 text-[10px] font-black text-white/70 tracking-widest uppercase">{device.location}</td>
                  <td className="px-8 py-5 text-[11px] font-black text-white font-mono">{device.usage}</td>
                  <td className="px-8 py-5 text-[11px] font-black text-white font-mono">{(Math.random() * 10 + 90).toFixed(1)}%</td>
                  <td className="px-8 py-5">
                    <span className={clsx(
                      "inline-flex items-center gap-2 px-3 py-1 rounded-md text-[9px] font-black uppercase border shadow-[0_0_10px_rgba(6,182,212,0.1)]",
                      device.status === 'Online' ? "bg-cyber-accent/10 text-cyber-accent border-cyber-accent/30" :
                      device.status === 'Warning' ? "bg-indigo-500/10 text-indigo-500 border-indigo-500/30" :
                      "bg-cyber-alert/10 text-cyber-alert border-cyber-alert/30"
                    )}>
                      <div className={clsx(
                        "w-1 h-1 rounded-full animate-pulse",
                        device.status === 'Online' ? "bg-cyber-accent shadow-[0_0_5px_#06b6d4]" :
                        device.status === 'Warning' ? "bg-indigo-500 shadow-[0_0_5px_#6366f1]" :
                        "bg-cyber-alert shadow-[0_0_5px_#ef4444]"
                      )}></div>
                      {device.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GridMonitoring;
