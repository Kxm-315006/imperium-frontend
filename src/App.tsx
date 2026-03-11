import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import { ThreatProvider } from './context/ThreatContext';
import { LogProvider } from './context/LogContext';
import { DeviceProvider } from './context/DeviceContext';
import { ThreatAlertSystem } from './components/ThreatAlertSystem';
import CustomCursor from './components/CustomCursor';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import GridMonitoring from './pages/GridMonitoring';
import DeviceStatus from './pages/DeviceStatus';
import CyberDetection from './pages/CyberDetection';
import SecurityLedger from './pages/SecurityLedger';
import SystemLogs from './pages/SystemLogs';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/' || location.pathname === '/login';

  if (isAuthPage) {
    return (
      <>
        <CustomCursor />
        {children}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-cyber-bg flex selection:bg-cyber-accent selection:text-black">
      <CustomCursor />
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Navbar />
        <main className="flex-1 p-8 ml-24">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
      <ThreatAlertSystem />
    </div>
  );
};

export default function App() {
  return (
    <LogProvider>
      <DeviceProvider>
        <ThreatProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/grid-monitoring" element={<GridMonitoring />} />
                <Route path="/device-status" element={<DeviceStatus />} />
                <Route path="/cyber-detection" element={<CyberDetection />} />
                <Route path="/security-ledger" element={<SecurityLedger />} />
                <Route path="/system-logs" element={<SystemLogs />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </Router>
        </ThreatProvider>
      </DeviceProvider>
    </LogProvider>
  );
}
