import React, { useEffect, useState } from 'react';
import { 
  Activity, 
  Cpu, 
  ShieldAlert, 
  HeartPulse, 
  AlertTriangle, 
  CheckCircle2,
  Clock
} from 'lucide-react';
import StatusCard from '../components/StatusCard';
import ChartCard from '../components/ChartCard';
import { getGridData } from '../services/api';
import { clsx } from 'clsx';
import { motion } from 'motion/react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const [gridData, setGridData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getGridData();
        setGridData(data);
      } catch (error) {
        console.error('Failed to fetch grid data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const chartData = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
    datasets: [
      {
        label: 'Grid Load (MW)',
        data: gridData?.loadHistory || [450, 420, 680, 850, 790, 920, 510],
        borderColor: '#06b6d4',
        backgroundColor: 'rgba(6, 182, 212, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#05070a',
        titleColor: '#06b6d4',
        bodyColor: '#f0f9ff',
        borderColor: 'rgba(6, 182, 212, 0.2)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        titleFont: { size: 10, weight: 'bold' },
        bodyFont: { size: 10 },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: 'rgba(255, 255, 255, 0.1)', font: { size: 9, weight: 'bold' } },
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.02)' },
        ticks: { color: 'rgba(255, 255, 255, 0.1)', font: { size: 9, weight: 'bold' } },
      },
    },
  };

  const alerts = [
    { id: 1, type: 'critical', msg: 'Voltage surge detected at Substation 7', time: '2 mins ago' },
    { id: 2, type: 'warning', msg: 'Unusual traffic pattern on Node 14', time: '15 mins ago' },
    { id: 3, type: 'info', msg: 'Scheduled maintenance completed for Sector B', time: '1 hour ago' },
    { id: 4, type: 'warning', msg: 'Device ID #829 reporting high temperature', time: '3 hours ago' },
  ];

  return (
    <div className="space-y-12 pb-12">
      <div className="flex items-end justify-between">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <h2 className="text-6xl font-black tracking-tighter text-white">CORE_CONSOLE</h2>
          <p className="text-cyber-accent text-[10px] font-black uppercase tracking-[0.5em] mt-3">Grid Intelligence v4.0 // SYNC_ACTIVE</p>
        </motion.div>
        <div className="flex items-center gap-4 text-[9px] font-black text-white/40 tracking-[0.3em]">
          <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
            <div className="w-1 h-1 bg-cyber-accent rounded-full animate-pulse shadow-[0_0_8px_#06b6d4]" />
            LIVE_TELEMETRY
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
            <Clock className="w-3 h-3 text-cyber-accent" />
            {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatusCard 
          title="GRID_STABILITY" 
          value={gridData?.stability || "98.4%"} 
          icon={Activity} 
          trend="+0.2%" 
          trendUp={true} 
        />
        <StatusCard 
          title="ACTIVE_NODES" 
          value={gridData?.activeDevices || "1,248"} 
          icon={Cpu} 
          trend="+12" 
          trendUp={true} 
        />
        <StatusCard 
          title="THREAT_VECTOR" 
          value="LOW" 
          icon={ShieldAlert} 
          color="accent"
        />
        <StatusCard 
          title="NEURAL_HEALTH" 
          value="OPTIMAL" 
          icon={HeartPulse} 
          color="accent"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ChartCard title="LOAD_DISTRIBUTION" subtitle="Real-time power consumption across all sectors (MW)">
            <Line data={chartData} options={chartOptions as any} />
          </ChartCard>
        </div>

        <div className="neural-glass hud-border flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-black/40">
          <div className="p-8 border-b border-white/10 flex items-center justify-between bg-white/5">
            <h3 className="text-[10px] font-black tracking-[0.3em] text-white/80 uppercase">SECURITY_FEED</h3>
            <span className="text-[8px] font-black px-2 py-1 bg-cyber-alert/10 text-cyber-alert border border-cyber-alert/30 rounded-md uppercase">CRITICAL_ONLY</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar max-h-[400px]">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex gap-4 p-4 rounded-xl hover:bg-white/10 transition-all group border border-transparent hover:border-white/10">
                <div className={clsx(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all",
                  alert.type === 'critical' ? "bg-cyber-alert/10 text-cyber-alert border-cyber-alert/30" :
                  alert.type === 'warning' ? "bg-indigo-500/10 text-indigo-500 border-indigo-500/30" :
                  "bg-cyber-accent/10 text-cyber-accent border-cyber-accent/30"
                )}>
                  {alert.type === 'critical' ? <AlertTriangle className="w-4 h-4" /> :
                   alert.type === 'warning' ? <AlertTriangle className="w-4 h-4" /> :
                   <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-black text-white/80 leading-tight group-hover:text-white transition-colors">{alert.msg}</p>
                  <p className="text-[8px] text-white/40 font-black uppercase mt-2 tracking-[0.2em]">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => window.location.href = '/ledger'}
            className="p-6 text-[9px] font-black text-cyber-accent hover:text-white hover:bg-cyber-accent/10 transition-all uppercase tracking-[0.4em] border-t border-white/10"
          >
            ACCESS_FULL_LEDGER
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
