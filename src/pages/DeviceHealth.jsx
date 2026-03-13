import React, { useState } from 'react';
import { mockTelemetry } from '../data/mockData';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, BatteryWarning, ZapOff, ThermometerSun } from 'lucide-react';
import { Line } from 'react-chartjs-2';

const DeviceHealth = () => {
  const { t } = useTranslation();
  const badBatteries = mockTelemetry.filter(node => node.battery_voltage < 11.5 && node.battery_voltage > 0);
  const overheating = mockTelemetry.filter(node => node.temperature > 40);
  
  const motorLoadData = {
    labels: ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
    datasets: [
      {
        label: t('average_motor_current'),
        data: [2.1, 2.5, 3.8, 5.2, 3.1, 2.2],
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        tension: 0.4,
        fill: true,
      }
    ]
  };

  return (
    <div className="pb-10 font-sans">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-emerald-600 text-white p-4 rounded-[22px] shadow-lg shadow-emerald-500/20">
          <ShieldCheck size={32} />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">{t('device_health')}</h1>
          <p className="text-slate-500 font-medium italic">Advanced hardware diagnostics and lifecycle tracking</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center gap-6 group hover:shadow-xl transition-all">
          <div className="bg-red-50 text-red-500 p-5 rounded-3xl group-hover:bg-red-500 group-hover:text-white transition-all shadow-inner">
            <BatteryWarning size={40} />
          </div>
          <div>
            <h3 className="text-4xl font-black text-slate-800 tracking-tighter">{badBatteries.length}</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t('low_battery_devices')}</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center gap-6 group hover:shadow-xl transition-all">
          <div className="bg-amber-50 text-amber-500 p-5 rounded-3xl group-hover:bg-amber-500 group-hover:text-white transition-all shadow-inner">
            <ThermometerSun size={40} />
          </div>
          <div>
            <h3 className="text-4xl font-black text-slate-800 tracking-tighter">{overheating.length}</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t('overheating_devices')}</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center gap-6 group hover:shadow-xl transition-all">
          <div className="bg-slate-100 text-slate-400 p-5 rounded-3xl group-hover:bg-slate-800 group-hover:text-white transition-all shadow-inner">
            <ZapOff size={40} />
          </div>
          <div>
            <h3 className="text-4xl font-black text-slate-800 tracking-tighter">1</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t('offline_devices')}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-10 rounded-[48px] shadow-sm border border-slate-100">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-10 flex items-center gap-3">
          <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
          {t('network_motor_load_trend')}
        </h3>
        <div className="h-[400px]">
          <Line 
            data={motorLoadData} 
            options={{ 
              maintainAspectRatio: false, 
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { grid: { color: '#f8fafc' } }, x: { grid: { display: false } } }
            }} 
          />
        </div>
      </div>
    </div>
  );
};

export default DeviceHealth;
