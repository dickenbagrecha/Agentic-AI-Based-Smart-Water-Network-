import React from 'react';
import { mockAlerts } from '../data/mockData';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, AlertCircle, Info, Clock, CheckCircle2 } from 'lucide-react';

const Alerts = () => {
  const { t } = useTranslation();

  const typeStyles = {
    critical: {
      bg: 'bg-red-50/50',
      border: 'border-red-100',
      iconText: 'text-red-600',
      iconBg: 'bg-red-100',
      Icon: AlertCircle,
      label: t('critical')
    },
    warning: {
      bg: 'bg-amber-50/50',
      border: 'border-amber-100',
      iconText: 'text-amber-600',
      iconBg: 'bg-amber-100',
      Icon: AlertTriangle,
      label: t('warning')
    },
    info: {
      bg: 'bg-blue-50/50',
      border: 'border-blue-100',
      iconText: 'text-blue-600',
      iconBg: 'bg-blue-100',
      Icon: Info,
      label: t('information')
    }
  };

  return (
    <div className="pb-10 max-w-4xl mx-auto font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{t('system_alerts')}</h1>
          <p className="text-slate-500 font-medium">{t('track_valve_status_desc')}</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-4 rounded-2xl text-blue-600 font-black text-[10px] uppercase tracking-widest hover:bg-blue-50 transition-all shadow-sm">
          <CheckCircle2 size={16} />
          {t('mark_all_read')}
        </button>
      </div>

      <div className="space-y-6">
        {mockAlerts.map(alert => {
          const style = typeStyles[alert.type];
          return (
            <div key={alert.id} className={`${style.bg} ${style.border} border rounded-[32px] p-8 flex items-start gap-6 transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer group`}>
              <div className={`${style.iconBg} ${style.iconText} w-16 h-16 rounded-[22px] flex items-center justify-center flex-shrink-0 shadow-inner group-hover:scale-110 transition-transform`}>
                <style.Icon size={32} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-3">
                  <h3 className="text-lg font-bold text-slate-800 leading-tight">{alert.message}</h3>
                  <span className={`text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-sm self-start ${style.iconBg} ${style.iconText}`}>
                    {style.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-wider mt-4">
                  <Clock size={16} />
                  <span>{alert.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Alerts;
