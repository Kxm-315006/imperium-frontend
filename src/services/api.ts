import axios from 'axios';

const API_BASE_URL = 'https://imperium-backend-production-321.up.railway.app';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock data generator for fallback
const getMockGridData = () => ({
  stability: `${(98 + Math.random() * 1.5).toFixed(1)}%`,
  activeDevices: Math.floor(1200 + Math.random() * 100),
  currentLoad: `${(800 + Math.random() * 100).toFixed(1)} MW`,
  voltage: `${(228 + Math.random() * 5).toFixed(1)} V`,
  frequency: `${(49.9 + Math.random() * 0.2).toFixed(2)} Hz`,
  renewableMix: `${Math.floor(35 + Math.random() * 10)}%`,
  distribution: [35, 45, 15, 5],
  loadHistory: Array.from({ length: 7 }, () => Math.floor(400 + Math.random() * 500))
});

const getMockDevices = () => [
  { id: 'DEV-8291', location: 'Substation A', status: 'Online', usage: '12.4 kW', temp: '42°C' },
  { id: 'DEV-8292', location: 'Substation B', status: 'Online', usage: '8.2 kW', temp: '38°C' },
  { id: 'DEV-8293', location: 'Substation A', status: 'Warning', usage: '24.1 kW', temp: '65°C' },
  { id: 'DEV-8294', location: 'Substation C', status: 'Online', usage: '15.7 kW', temp: '40°C' },
  { id: 'DEV-8295', location: 'Substation D', status: 'Offline', usage: '0.0 kW', temp: '22°C' },
];

export const getGridData = async () => {
  try {
    const response = await api.get('/grid-data');
    return response.data;
  } catch (error) {
    console.warn('API unavailable, using simulated grid data');
    return getMockGridData();
  }
};

export const getDeviceStatus = async () => {
  try {
    const response = await api.get('/device-status');
    return response.data;
  } catch (error) {
    console.warn('API unavailable, using simulated device data');
    return getMockDevices();
  }
};

export const simulateAttack = async () => {
  try {
    const response = await api.get('/simulate-attack');
    return response.data;
  } catch (error) {
    console.warn('API unavailable, simulating local attack detection');
    return {
      detected: true,
      type: 'DDoS Simulation (Local)',
      severity: 'High',
      source: '192.168.1.50',
      mitigation: 'Local firewall rules applied'
    };
  }
};

export default api;
