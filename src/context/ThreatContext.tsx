import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export type ThreatSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Threat {
  id: string;
  type: string;
  severity: ThreatSeverity;
  source: string;
  target: string;
  timestamp: Date;
  status: 'Detected' | 'Analyzing' | 'Mitigating' | 'Neutralized';
  details: string[];
}

interface ThreatContextType {
  activeThreats: Threat[];
  threatHistory: Threat[];
  addThreat: (threat: Omit<Threat, 'id' | 'timestamp' | 'status'>) => void;
  updateThreatStatus: (id: string, status: Threat['status'], detail?: string) => void;
  clearThreat: (id: string) => void;
}

const ThreatContext = createContext<ThreatContextType | undefined>(undefined);

export const ThreatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeThreats, setActiveThreats] = useState<Threat[]>([]);
  const [threatHistory, setThreatHistory] = useState<Threat[]>([]);

  const addThreat = useCallback((threatData: Omit<Threat, 'id' | 'timestamp' | 'status'>) => {
    const id = `threat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newThreat: Threat = {
      ...threatData,
      id,
      timestamp: new Date(),
      status: 'Detected',
    };
    setActiveThreats((prev) => [newThreat, ...prev]);
    return id;
  }, []);

  const updateThreatStatus = useCallback((id: string, status: Threat['status'], detail?: string) => {
    setActiveThreats((prev) => {
      const threat = prev.find((t) => t.id === id);
      if (!threat) return prev;

      const updatedDetails = detail ? [...threat.details, detail] : threat.details;
      const updatedThreat = { ...threat, status, details: updatedDetails };

      // If it's being neutralized, we handle history separately to avoid nested state updates
      return prev.map((t) => (t.id === id ? updatedThreat : t));
    });

    // Handle history update outside of the setActiveThreats updater
    if (status === 'Neutralized') {
      setActiveThreats((prev) => {
        const threat = prev.find((t) => t.id === id);
        if (threat) {
          setThreatHistory((h) => {
            if (h.some((item) => item.id === id)) return h;
            return [threat, ...h];
          });
        }
        return prev;
      });

      setTimeout(() => {
        setActiveThreats((prev) => prev.filter((t) => t.id !== id));
      }, 5000);
    }
  }, []);

  const clearThreat = useCallback((id: string) => {
    setActiveThreats((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ThreatContext.Provider value={{ activeThreats, threatHistory, addThreat, updateThreatStatus, clearThreat }}>
      {children}
    </ThreatContext.Provider>
  );
};

export const useThreats = () => {
  const context = useContext(ThreatContext);
  if (!context) {
    throw new Error('useThreats must be used within a ThreatProvider');
  }
  return context;
};
