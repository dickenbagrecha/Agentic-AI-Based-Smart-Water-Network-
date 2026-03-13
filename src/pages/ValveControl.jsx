import React, { useState } from 'react';
import { mockTelemetry } from '../data/mockData';
import { useTranslation } from 'react-i18next';
import { Battery, Wifi, Droplets, AlertTriangle, X } from 'lucide-react';

const SafetyModal = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-[32px] shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in duration-300">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-orange-100 rounded-full text-orange-600">
            <AlertTriangle size={48} />
          </div>
        </div>
        
        <h2 className="text-2xl font-black text-slate-800 text-center mb-4 tracking-tight">
          System Safety Warning
        </h2>
        
        <p className="text-slate-600 text-center mb-8 leading-relaxed font-medium">
          "You cannot close all valves at the same time.
          <br /><br />
          At least one valve must remain open to maintain water flow and prevent pump pressure buildup.
          <br /><br />
          Closing all valves may cause pump damage or system failure."
        </p>

        <div className="flex flex-col gap-3">
          <button 
            onClick={onClose}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 text-sm uppercase tracking-widest"
          >
            Keep Valve Open
          </button>
          <button 
            onClick={onClose}
            className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl transition-all active:scale-95 text-sm uppercase tracking-widest"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const ValveCard = ({ valve, position, onPositionChange, isLastOpen }) => {
  const { t } = useTranslation();

  const handleSliderChange = (e) => {
    onPositionChange(parseInt(e.target.value));
  };

  const handleOpen = () => onPositionChange(100);
  const handleClose = () => onPositionChange(0);

  return (
    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all group relative overflow-hidden">
      {isLastOpen && position > 0 && (
        <div className="absolute top-0 right-0 bg-amber-500 text-white px-4 py-1 rounded-bl-2xl text-[10px] font-black uppercase tracking-widest">
          Primary Flow Valve
        </div>
      )}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-xl font-black text-slate-800 tracking-tight">{valve.device_id}</h3>
          <p className={`text-xs font-black mt-2 tracking-widest uppercase ${position > 0 ? 'text-blue-600' : 'text-slate-400'}`}>
            {position > 0 ? t('water_flowing') : t('valve_closed')}
          </p>
        </div>
        <div className={`p-4 rounded-2xl transition-all ${position > 0 ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-100 text-slate-400'}`}>
          <Droplets size={24} />
        </div>
      </div>

      <div className="flex justify-between items-center mb-8 bg-slate-50 p-4 rounded-2xl shadow-inner">
        <div className="flex items-center gap-2 text-slate-600">
          <Battery size={20} className={valve.battery_voltage < 11 ? 'text-red-500' : 'text-emerald-500'} />
          <span className="font-bold">{valve.battery_voltage}V</span>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <Wifi size={20} className={valve.signal_strength < -85 ? 'text-amber-500' : 'text-blue-500'} />
          <span className="font-bold">{valve.signal_strength} dBm</span>
        </div>
      </div>

      <div className="mb-8 p-1">
        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
          <span>{t('position')}</span>
          <span className="text-blue-600">{position}%</span>
        </div>
        <div className="relative pt-1">
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={position} 
            onChange={handleSliderChange}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 shadow-inner hover:bg-slate-300 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={handleClose}
          className="py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl transition-all shadow-sm active:scale-95 text-xs uppercase tracking-widest"
        >
          {t('close')}
        </button>
        <button 
          onClick={handleOpen}
          className="py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 text-xs uppercase tracking-widest"
        >
          {t('open_fully')}
        </button>
      </div>
    </div>
  );
};

const ValveControl = () => {
  const { t } = useTranslation();
  const initialValves = mockTelemetry.filter(node => node.type !== 'gateway');
  
  const [valvePositions, setValvePositions] = useState(
    initialValves.reduce((acc, valve) => ({
      ...acc,
      [valve.device_id]: valve.valve_position
    }), {})
  );

  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const activeValvesCount = Object.values(valvePositions).filter(pos => pos > 0).length;

  const handlePositionChange = (deviceId, newPosition) => {
    // Safety Rule: At least one valve must remain open (position > 0)
    if (newPosition === 0 && activeValvesCount === 1 && valvePositions[deviceId] > 0) {
      setIsAlertOpen(true);
      return;
    }
    
    setValvePositions(prev => ({
      ...prev,
      [deviceId]: newPosition
    }));
  };

  return (
    <div className="pb-10 font-sans">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{t('valve_control')}</h1>
        <p className="text-slate-500 font-medium">{t('track_valve_status_desc')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {initialValves.map(valve => (
          <ValveCard 
            key={valve.device_id} 
            valve={valve} 
            position={valvePositions[valve.device_id]}
            onPositionChange={(pos) => handlePositionChange(valve.device_id, pos)}
            isLastOpen={activeValvesCount === 1 && valvePositions[valve.device_id] > 0}
          />
        ))}
      </div>

      <SafetyModal 
        isOpen={isAlertOpen} 
        onClose={() => setIsAlertOpen(false)} 
      />
    </div>
  );
};

export default ValveControl;
