import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { getDeviceStatus } from '../services/api';

export interface Device {
  id: string;
  location: string;
  status: 'Online' | 'Warning' | 'Offline';
  usage: string;
  temp: string;
}

interface DeviceContextType {
  devices: Device[];
  addDevice: (device: Device) => void;
  updateDevice: (id: string, updates: Partial<Device>) => void;
  removeDevice: (id: string) => void;
  loading: boolean;
  refreshDevices: () => Promise<void>;
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined);

export const DeviceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [devices, setDevices] = useState<Device[]>(() => {
    const saved = localStorage.getItem('imperium_devices');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem('imperium_devices', JSON.stringify(devices));
  }, [devices]);

  const refreshDevices = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getDeviceStatus();
      if (data && data.length > 0) {
        setDevices((prev) => {
          const existingIds = new Set(prev.map((d) => d.id));
          const newFromApi = data.filter((d: Device) => !existingIds.has(d.id));
          return [...prev, ...newFromApi];
        });
      }
    } catch (error) {
      console.error(error);
      // Fallback if API fails and we have absolutely no devices
      setDevices((prev) => {
        if (prev.length > 0) return prev;
        return [
          { id: 'DEV-8291', location: 'Substation A', status: 'Online', usage: '12.4 kW', temp: '42°C' },
          { id: 'DEV-8292', location: 'Substation B', status: 'Online', usage: '8.2 kW', temp: '38°C' },
          { id: 'DEV-8293', location: 'Substation A', status: 'Warning', usage: '24.1 kW', temp: '65°C' },
          { id: 'DEV-8294', location: 'Substation C', status: 'Online', usage: '15.7 kW', temp: '40°C' },
          { id: 'DEV-8295', location: 'Substation D', status: 'Offline', usage: '0.0 kW', temp: '22°C' },
        ];
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshDevices();
  }, [refreshDevices]);

  const addDevice = useCallback((device: Device) => {
    setDevices((prev) => [device, ...prev]);
  }, []);

  const updateDevice = useCallback((id: string, updates: Partial<Device>) => {
    setDevices((prev) => prev.map((d) => (d.id === id ? { ...d, ...updates } : d)));
  }, []);

  const removeDevice = useCallback((id: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== id));
  }, []);

  return (
    <DeviceContext.Provider value={{ devices, addDevice, updateDevice, removeDevice, loading, refreshDevices }}>
      {children}
    </DeviceContext.Provider>
  );
};

export const useDevices = () => {
  const context = useContext(DeviceContext);
  if (!context) {
    throw new Error('useDevices must be used within a DeviceProvider');
  }
  return context;
};
