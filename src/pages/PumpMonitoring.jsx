import React, { useState } from 'react';
import { mockPumpMetrics } from '../data/mockData';
import { useTranslation } from 'react-i18next';
import { Activity, Droplets, Clock, Power, Play, Calendar, ChevronRight } from 'lucide-react';

const PumpMonitoring = () => {
  const { t } = useTranslation();
  const [pumpStatus, setPumpStatus] = useState(mockPumpMetrics.status);
  const [scheduled, setScheduled] = useState(false);

  const togglePump = () => {
    setPumpStatus(prev => prev === "ON" ? "OFF" : "ON");
  };

  return (
    <div className="pb-10 font-sans">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{t('pump_monitor')}</h1>
        <p className="text-slate-500 font-medium italic">Source pressure monitoring and irrigation logic control</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Pump Status & Control */}
        <div className="lg:col-span-1 bg-white rounded-[48px] p-10 shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-2xl transition-all duration-500">
          <div className="mb-8">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">{t('main_irrigation_pump')}</h3>
            <span className={`inline-flex items-center gap-3 px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] shadow-sm ${pumpStatus === 'ON' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
              <span className={`w-3 h-3 rounded-full ${pumpStatus === 'ON' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></span>
              {t(pumpStatus === 'ON' ? 'status_on' : 'status_off')}
            </span>
          </div>
          
          <div className="flex-1 flex items-center justify-center py-10 w-full">
            <button 
              onClick={togglePump}
              className={`w-52 h-52 rounded-[60px] flex flex-col items-center justify-center gap-4 transition-all duration-500 active:scale-90 border-8 ${
                pumpStatus === 'ON' 
                  ? 'bg-red-600 border-red-50 text-white shadow-2xl shadow-red-500/40 hover:rotate-6' 
                  : 'bg-emerald-600 border-emerald-50 text-white shadow-2xl shadow-emerald-500/40 hover:-rotate-6'
              }`}
            >
              <Power size={56} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">{t(pumpStatus === 'ON' ? 'stop_pump' : 'start_pump')}</span>
            </button>
          </div>
        </div>

        {/* Pump Metrics */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
            <div className="flex items-center gap-4 mb-6 text-blue-600">
              <div className="p-3 bg-blue-50 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                <Activity size={28} />
              </div>
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">{t('flow_rate')}</h3>
            </div>
            <div className="text-5xl font-black text-slate-800 mb-2 tracking-tighter">{mockPumpMetrics.flow_rate}</div>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">{t('liters_per_minute')}</p>
          </div>

          <div className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
            <div className="flex items-center gap-4 mb-6 text-blue-400">
              <div className="p-3 bg-blue-50 rounded-2xl group-hover:bg-blue-400 group-hover:text-white transition-all shadow-inner">
                <Droplets size={28} />
              </div>
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">{t('water_status')}</h3>
            </div>
            <div className={`text-2xl font-black mb-2 uppercase tracking-tight ${mockPumpMetrics.water_detected ? 'text-emerald-600' : 'text-red-500'}`}>
              {t(mockPumpMetrics.water_detected ? 'water_detected' : 'air_dry_run')}
            </div>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">{t('source_verification')}</p>
          </div>

          <div className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
            <div className="flex items-center gap-4 mb-6 text-slate-600">
              <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-slate-800 group-hover:text-white transition-all shadow-inner">
                <Play size={28} />
              </div>
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">{t('running_duration')}</h3>
            </div>
            <div className="text-4xl font-black text-slate-800 mb-2 tracking-tighter">{mockPumpMetrics.running_duration}</div>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">{t('current_cycle_runtime')}</p>
          </div>

          <div className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
            <div className="flex items-center gap-4 mb-6 text-slate-600">
              <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-slate-800 group-hover:text-white transition-all shadow-inner">
                <Clock size={28} />
              </div>
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">{t('loop_duration')}</h3>
            </div>
            <div className="text-4xl font-black text-slate-800 mb-2 tracking-tighter">{mockPumpMetrics.loop_duration}</div>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">{t('total_targeted_runtime')}</p>
          </div>
        </div>
      </div>

      {/* Scheduler Section */}
      <div className="mt-10 bg-white rounded-[48px] p-10 shadow-sm border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-50 relative z-10">
          <div className="p-4 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-500/20">
            <Calendar size={28} />
          </div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">{t('irrigation_scheduler')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <div className="flex flex-col gap-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">{t('start_date')}</label>
            <input type="date" className="p-5 bg-slate-50 border border-slate-100 rounded-3xl font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all shadow-inner" />
          </div>
          <div className="flex flex-col gap-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">{t('start_time')}</label>
            <input type="time" className="p-5 bg-slate-50 border border-slate-100 rounded-3xl font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all shadow-inner" />
          </div>
          <div className="flex flex-col gap-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">{t('duration_hours')}</label>
            <div className="relative">
              <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-3xl font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all shadow-inner appearance-none">
                <option>1 {t('hour')}</option>
                <option>2 {t('hours')}</option>
                <option>4 {t('hours')}</option>
                <option>8 {t('hours')}</option>
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronRight size={18} className="rotate-90" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-50 flex justify-end relative z-10">
          <button 
            onClick={() => setScheduled(true)}
            className="px-10 py-5 bg-slate-900 border-b-4 border-slate-700 hover:bg-black text-white font-black uppercase tracking-[0.2em] text-xs rounded-3xl transition-all shadow-xl active:translate-y-1 active:border-b-0"
          >
            {scheduled ? t('schedule_applied') + ' ✔' : t('set_irrigation_schedule')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PumpMonitoring;
