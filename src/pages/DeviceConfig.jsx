import React, { useState } from 'react';
import { mockTelemetry } from '../data/mockData';
import { useTranslation } from 'react-i18next';
import { 
  Cpu, 
  Battery, 
  Wifi, 
  Thermometer, 
  Zap, 
  RefreshCw, 
  PowerOff, 
  Edit3,
  Search
} from 'lucide-react';

const DeviceConfig = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  
  const devices = mockTelemetry.filter(d => 
    d.device_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-emerald-100 text-emerald-700';
      case 'warning': return 'bg-amber-100 text-amber-700';
      case 'critical': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-500';
    }
  };

  const getTranslatedStatus = (status) => {
    return t(status) || status;
  };

  return (
    <div className="pb-10 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{t('device_config')}</h1>
          <p className="text-slate-500 font-medium">{t('keep_hardware_secure')}</p>
        </div>

        <div className="relative">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder={t('search_devices')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-14 pr-8 py-4 bg-white border border-slate-200 rounded-[20px] w-full md:w-80 focus:outline-none focus:ring-4 focus:ring-blue-500/10 shadow-sm font-bold text-slate-700 transition-all"
          />
        </div>
      </div>

      <div className="bg-white rounded-[40px] shadow-xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100">
                <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('device_id')}</th>
                <th className="px-6 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('status')}</th>
                <th className="px-6 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('power')}</th>
                <th className="px-6 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('current')}</th>
                <th className="px-6 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('temp')}</th>
                <th className="px-6 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('signal')}</th>
                <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 text-center">{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {devices.map((device) => (
                <tr key={device.device_id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-10 py-7">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                        <Cpu size={20} />
                      </div>
                      <span className="font-black text-slate-800 tracking-tight">{device.device_id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-7">
                    <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${getStatusColor(device.status)}`}>
                      {getTranslatedStatus(device.status)}
                    </span>
                  </td>
                  <td className="px-6 py-7">
                    <div className="flex items-center gap-2 font-black text-slate-700 text-sm">
                      <Battery size={18} className={device.battery_voltage < 11 ? 'text-red-500' : 'text-emerald-500'} />
                      <span>{device.battery_voltage || '0'}V</span>
                    </div>
                  </td>
                  <td className="px-6 py-7">
                    <div className="flex items-center gap-2 font-black text-slate-700 text-sm">
                      <Zap size={18} className="text-blue-500" />
                      <span>{device.motor_current || '0'}A</span>
                    </div>
                  </td>
                  <td className="px-6 py-7">
                    <div className="flex items-center gap-2 font-black text-slate-700 text-sm">
                      <Thermometer size={18} className="text-amber-500" />
                      <span>{device.temperature || '0'}°C</span>
                    </div>
                  </td>
                  <td className="px-6 py-7">
                    <div className="flex items-center gap-2 font-black text-slate-700 text-sm">
                      <Wifi size={18} className={device.signal_strength < -85 ? 'text-amber-500' : 'text-blue-500'} />
                      <span>{device.signal_strength || '0'} dBm</span>
                    </div>
                  </td>
                  <td className="px-10 py-7">
                    <div className="flex items-center justify-center gap-3">
                      <button className="p-3 text-slate-400 hover:text-blue-600 hover:bg-white rounded-[14px] transition-all shadow-sm hover:shadow-xl border border-transparent hover:border-slate-100" title="Edit">
                        <Edit3 size={18} />
                      </button>
                      <button className="p-3 text-slate-400 hover:text-emerald-600 hover:bg-white rounded-[14px] transition-all shadow-sm hover:shadow-xl border border-transparent hover:border-slate-100" title="Restart">
                        <RefreshCw size={18} />
                      </button>
                      <button className="p-3 text-slate-400 hover:text-red-600 hover:bg-white rounded-[14px] transition-all shadow-sm hover:shadow-xl border border-transparent hover:border-slate-100" title="Disable">
                        <PowerOff size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DeviceConfig;
