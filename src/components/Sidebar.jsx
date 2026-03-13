import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  LayoutDashboard, 
  Map, 
  Settings2, 
  Activity, 
  AlertTriangle, 
  ShieldCheck, 
  BarChart2, 
  Settings, 
  Cpu, 
  Download,
  Menu,
  X,
  Droplets,
  MessageSquare
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { t } = useTranslation();

  const menuItems = [
    { name: t('dashboard'), icon: LayoutDashboard, path: '/dashboard' },
    { name: t('assistant'), icon: MessageSquare, path: '/assistant' },
    { name: t('valve_map'), icon: Map, path: '/map' },
    { name: t('valve_control'), icon: Settings2, path: '/valves' },
    { name: t('pump_monitor'), icon: Activity, path: '/pump' },
    { name: t('alerts'), icon: AlertTriangle, path: '/alerts' },
    { name: t('device_health'), icon: ShieldCheck, path: '/health' },
    { name: t('reports'), icon: BarChart2, path: '/reports' },
    { name: t('device_config'), icon: Cpu, path: '/device-config' },
    { name: t('firmware_updates'), icon: Download, path: '/firmware-updates' },
    { name: t('settings'), icon: Settings, path: '/settings' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Content */}
      <aside 
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-800 text-white transition-transform duration-300 transform 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:fixed lg:inset-y-0 flex flex-col`}
      >
        <div className="flex items-center justify-between h-16 px-4 bg-slate-900 shadow">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Droplets size={24} className="text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">E-Actuell</span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-gray-300 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {menuItems.map((item, index) => (
              <li key={index} className="px-3">
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-3 rounded-lg transition-colors text-sm font-medium ${
                      isActive 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                        : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                    }`
                  }
                  onClick={() => {
                    if (window.innerWidth < 1024) toggleSidebar();
                  }}
                >
                  <item.icon size={20} className="flex-shrink-0" />
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-700 bg-slate-900/50">
          <div className="text-xs text-slate-500 font-medium tracking-widest uppercase">
            v1.0.0 (Global Edition)
          </div>
        </div>
      </aside>
      
      {/* Sidebar Spacer for Desktop */}
      <div className="hidden lg:block w-64 flex-shrink-0"></div>
    </>
  );
};

export default Sidebar;
