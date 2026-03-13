import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useTranslation } from 'react-i18next';
import { mockTelemetry } from '../data/mockData';
import { X, MapPin, Battery, Thermometer, Wifi, Zap } from 'lucide-react';

// Fix marker icon issue in react-leaflet by defining custom icons safely
const createIcon = (color) => {
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
};

const icons = {
  active: createIcon('green'),     // Valve Open/Running normal
  closed: createIcon('red'),       // Valve Closed
  warning: createIcon('yellow'),
  critical: createIcon('red'),
  offline: createIcon('grey'),
  gateway: createIcon('blue')
};

const ValveMap = () => {
  const { t } = useTranslation();
  const [selectedNode, setSelectedNode] = useState(null);

  // Center on average of mock locations
  const center = [12.9722, 77.5950];

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };

  const getStatusColor = (status, pos) => {
    if (status === 'offline') return 'text-gray-500 bg-gray-100';
    if (status === 'critical') return 'text-red-600 bg-red-100';
    if (status === 'warning') return 'text-yellow-600 bg-yellow-100';
    if (pos > 0) return 'text-green-600 bg-green-100'; 
    return 'text-slate-600 bg-slate-100';
  };

  return (
    <div className="flex h-full gap-8 font-sans">
      <div className={`transition-all duration-500 ease-out z-10 ${selectedNode ? 'w-2/3' : 'w-full'} h-[calc(100vh-160px)] rounded-[40px] overflow-hidden shadow-2xl border-4 border-white`}>
        <MapContainer center={center} zoom={16} className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          {mockTelemetry.map((node) => {
            let iconType = node.type === 'gateway' ? 'gateway' : node.status;
            if (node.status === 'active' && node.valve_position === 0) iconType = 'closed';
            if (node.status === 'active' && node.valve_position > 0) iconType = 'active';

            return (
              <Marker 
                key={node.device_id}
                position={node.gps_location} 
                icon={icons[iconType]}
                eventHandlers={{
                  click: () => handleNodeClick(node),
                }}
              >
                <Popup className="premium-popup">
                  <div className="font-black text-slate-800 uppercase tracking-tight">{node.device_id}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                    {t(node.type || 'valve')} - {t(node.status)}
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {/* Side Panel for node details */}
      {selectedNode && (
        <div className="w-1/3 h-[calc(100vh-160px)] bg-white rounded-[40px] shadow-2xl border border-slate-50 p-8 overflow-y-auto animate-in slide-in-from-right duration-500 relative border-b-[12px] border-slate-50">
          <button 
            onClick={() => setSelectedNode(null)}
            className="absolute top-6 right-6 p-2 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all active:scale-90"
          >
            <X size={20} />
          </button>
          
          <div className="flex items-center gap-4 mb-10 pr-10">
            <div className="bg-blue-600 p-4 rounded-2xl text-white shadow-lg shadow-blue-500/30">
              <MapPin size={28} />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight leading-tight">{selectedNode.device_id}</h2>
              <span className={`inline-block px-4 py-1 mt-2 text-[10px] font-black uppercase tracking-widest rounded-full ${getStatusColor(selectedNode.status, selectedNode.valve_position)}`}>
                {selectedNode.status === 'active' && selectedNode.valve_position > 0 ? t('valve_open') : 
                 selectedNode.status === 'active' && selectedNode.valve_position === 0 ? t('valve_closed') : 
                 t(selectedNode.status)}
              </span>
            </div>
          </div>

          <div className="space-y-6">
            {selectedNode.type !== 'gateway' && (
              <>
                <div className="bg-slate-50 p-8 rounded-[32px] shadow-inner border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 ml-2">{t('valve_control')}</p>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-4xl font-black text-slate-800 tracking-tighter">{selectedNode.valve_position}%</span>
                    <div className="flex gap-2">
                      <button className="px-6 py-2.5 bg-white text-red-600 hover:bg-red-600 hover:text-white font-black text-[10px] uppercase tracking-widest rounded-xl transition-all shadow-sm">{t('close')}</button>
                      <button className="px-6 py-2.5 bg-emerald-600 text-white hover:bg-emerald-700 font-black text-[10px] uppercase tracking-widest rounded-xl transition-all shadow-lg">{t('open')}</button>
                    </div>
                  </div>
                  <input type="range" min="0" max="100" defaultValue={selectedNode.valve_position} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-[24px] border border-slate-50 shadow-sm flex flex-col gap-1 group hover:border-blue-100 transition-all">
                    <div className="flex items-center gap-2 text-slate-400 group-hover:text-blue-500 transition-colors">
                      <Battery size={16}/> 
                      <span className="text-[10px] font-black uppercase tracking-widest">{t('battery')}</span>
                    </div>
                    <span className="text-xl font-black text-slate-800">{selectedNode.battery_voltage}V</span>
                  </div>
                  <div className="bg-white p-6 rounded-[24px] border border-slate-50 shadow-sm flex flex-col gap-1 group hover:border-amber-100 transition-all">
                    <div className="flex items-center gap-2 text-slate-400 group-hover:text-amber-500 transition-colors">
                      <Thermometer size={16}/> 
                      <span className="text-[10px] font-black uppercase tracking-widest">{t('temp')}</span>
                    </div>
                    <span className="text-xl font-black text-slate-800">{selectedNode.temperature}°C</span>
                  </div>
                  <div className="bg-white p-6 rounded-[24px] border border-slate-50 shadow-sm flex flex-col gap-1 group hover:border-orange-100 transition-all">
                    <div className="flex items-center gap-2 text-slate-400 group-hover:text-orange-500 transition-colors">
                      <Zap size={16}/> 
                      <span className="text-[10px] font-black uppercase tracking-widest leading-none">{t('motor_current')}</span>
                    </div>
                    <span className="text-xl font-black text-slate-800">{selectedNode.motor_current}A</span>
                  </div>
                  <div className="bg-white p-6 rounded-[24px] border border-slate-50 shadow-sm flex flex-col gap-1 group hover:border-emerald-100 transition-all">
                    <div className="flex items-center gap-2 text-slate-400 group-hover:text-emerald-500 transition-colors">
                      <Wifi size={16}/> 
                      <span className="text-[10px] font-black uppercase tracking-widest">{t('signal')}</span>
                    </div>
                    <span className="text-xl font-black text-slate-800 uppercase tracking-tighter">{selectedNode.signal_strength} <span className="text-xs">dBm</span></span>
                  </div>
                </div>
              </>
            )}

            {selectedNode.type === 'gateway' && (
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-[24px] border border-slate-50 shadow-sm flex flex-col gap-1">
                   <div className="flex items-center gap-2 text-slate-400"><Battery size={16}/> <span className="text-[10px] font-black uppercase tracking-widest">{t('power')}</span></div>
                   <span className="text-xl font-black text-slate-800">{selectedNode.battery_voltage}V</span>
                </div>
                <div className="bg-white p-6 rounded-[24px] border border-slate-50 shadow-sm flex flex-col gap-1">
                   <div className="flex items-center gap-2 text-slate-400"><Wifi size={16}/> <span className="text-[10px] font-black uppercase tracking-widest">{t('network')}</span></div>
                   <span className="text-xl font-black text-emerald-600 uppercase tracking-widest">{t('stable')}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ValveMap;
