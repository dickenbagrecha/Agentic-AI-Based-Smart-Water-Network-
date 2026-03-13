import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Download, 
  ShieldCheck, 
  RefreshCw, 
  Clock, 
  Cpu,
  ChevronRight
} from 'lucide-react';

const FirmwareUpdates = () => {
  const { t } = useTranslation();
  const [updating, setUpdating] = useState(false);
  const [progress, setProgress] = useState(0);

  const startUpdate = () => {
    setUpdating(true);
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 10;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setUpdating(false);
          setProgress(0);
        }, 800);
      }
      setProgress(current);
    }, 400);
  };

  const versions = [
    { id: 1, device: "Valve Nodes (v8.x)", current: "v8.2.1", target: "v8.3.0", status: "Update Available", critical: true },
    { id: 2, device: "Gateway Pro", current: "v2.0.4", target: "v2.0.4", status: "Up to date", critical: false },
    { id: 3, device: "Soil Sensors", current: "v1.1.0", target: "v1.1.2", status: "Update Available", critical: false },
  ];

  return (
    <div className="pb-10 max-w-5xl font-sans">
      <div className="mb-10">
        <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">{t('firmware_management')}</h1>
        <p className="text-slate-500 font-medium italic">{t('keep_hardware_secure')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        {/* Status Card */}
        <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm flex items-center gap-8 group hover:shadow-xl transition-all">
          <div className="bg-emerald-50 p-6 rounded-[30px] text-emerald-600 transition-transform group-hover:rotate-6 shadow-inner">
            <ShieldCheck size={48} />
          </div>
          <div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{t('system_security')}</h3>
            <p className="text-3xl font-black text-slate-800 uppercase tracking-tighter">{t('secure')}</p>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">{t('last_scan')}: 2 {t('hours_ago')}</p>
          </div>
        </div>

        {/* Update Card */}
        <div className="bg-slate-900 p-10 rounded-[48px] shadow-2xl shadow-slate-900/40 text-white flex items-center justify-between overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
          <div className="flex items-center gap-6 relative z-10">
            <div className="bg-blue-600 p-5 rounded-[24px] text-white shadow-lg shadow-blue-500/30 group-hover:-translate-y-1 transition-transform">
              <Download size={36} />
            </div>
            <div>
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('new_updates')}</h3>
              <p className="text-3xl font-black uppercase tracking-tighter">2 {t('active')}</p>
            </div>
          </div>
          <button 
            onClick={startUpdate}
            disabled={updating}
            className={`bg-white text-slate-900 font-black px-8 py-5 rounded-[24px] transition-all shadow-xl uppercase tracking-widest text-[10px] active:scale-90 relative z-10 ${updating ? 'opacity-50 cursor-not-allowed translate-y-1' : 'hover:bg-blue-600 hover:text-white hover:shadow-blue-500/40'}`}
          >
            {updating ? t('updating_status') : t('update_all')}
          </button>
        </div>
      </div>

      {updating && (
        <div className="mb-12 animate-fade-in">
          <div className="bg-white p-10 rounded-[48px] border-4 border-blue-50 shadow-2xl shadow-blue-500/10">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-4">
                <RefreshCw size={24} className="text-blue-600 animate-spin" />
                <span className="font-black text-slate-800 uppercase text-xs tracking-[0.2em]">{t('installing_updates')}</span>
              </div>
              <span className="text-blue-600 font-black text-2xl tracking-tighter">{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-6 bg-slate-50 rounded-full overflow-hidden shadow-inner p-1">
              <div 
                className="h-full bg-blue-600 rounded-full transition-all duration-300 shadow-lg shadow-blue-500/50"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-slate-400 text-[10px] mt-6 font-black uppercase tracking-widest italic flex items-center gap-2">
              <Clock size={14} className="animate-pulse" />
              {t('do_not_power_off_desc')}
            </p>
          </div>
        </div>
      )}

      <div className="space-y-6">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 ml-4">{t('device_version_history')}</h3>
        {versions.map((v) => (
          <div key={v.id} className="bg-white p-8 rounded-[36px] border border-slate-50 hover:border-slate-100 hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row md:items-center justify-between gap-8 group">
            <div className="flex items-center gap-6">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-inner group-hover:scale-110 ${v.critical ? 'bg-red-50 text-red-500 group-hover:bg-red-600 group-hover:text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white'}`}>
                <Cpu size={32} />
              </div>
              <div>
                <h4 className="text-xl font-black text-slate-800 uppercase tracking-tight">{v.device}</h4>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Current: {v.current}</span>
                  <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                  <span className={`text-[10px] font-black uppercase ${v.critical ? 'text-blue-600' : 'text-slate-400'}`}>Target: {v.target}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full shadow-sm ${
                v.status === 'Up to date' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
              }`}>
                {v.status === 'Up to date' ? t('active') : v.status}
              </span>
              {v.status !== 'Up to date' && (
                <button 
                  onClick={startUpdate}
                  disabled={updating}
                  className="bg-slate-900 border-b-4 border-slate-700 hover:bg-black text-white font-black px-8 py-4 rounded-2xl transition-all shadow-xl text-[10px] uppercase tracking-widest active:translate-y-1 active:border-b-0"
                >
                  {t('install_update')}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FirmwareUpdates;
