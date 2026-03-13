import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import LoadingScreen from './pages/LoadingScreen';
import LandingScreen from './pages/LandingScreen';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Assistant from './pages/Assistant';
import ValveMap from './pages/ValveMap';
import ValveControl from './pages/ValveControl';
import PumpMonitoring from './pages/PumpMonitoring';
import Alerts from './pages/Alerts';
import DeviceHealth from './pages/DeviceHealth';
import Reports from './pages/Reports';
import DeviceConfig from './pages/DeviceConfig';
import FirmwareUpdates from './pages/FirmwareUpdates';
import Settings from './pages/Settings';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Intro Flow */}
        <Route path="/" element={<LoadingScreen />} />
        <Route path="/welcome" element={<LandingScreen />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Dashboard Routes using Layout */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="assistant" element={<Assistant />} />
          <Route path="map" element={<ValveMap />} />
          <Route path="valves" element={<ValveControl />} />
          <Route path="pump" element={<PumpMonitoring />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="health" element={<DeviceHealth />} />
          <Route path="reports" element={<Reports />} />
          <Route path="device-config" element={<DeviceConfig />} />
          <Route path="firmware-updates" element={<FirmwareUpdates />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Catch all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
