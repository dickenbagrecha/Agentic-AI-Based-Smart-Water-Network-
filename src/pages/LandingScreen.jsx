import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Droplets, 
  ArrowRight, 
  Activity, 
  Leaf 
} from 'lucide-react';

const LandingScreen = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden font-sans">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900 via-slate-950 to-slate-950 opacity-90 z-0"></div>
      
      {/* Subtle Animated Circles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Centered Content Container */}
      <div className="relative z-10 w-full max-w-5xl px-6 py-12 flex flex-col items-center text-center space-y-12">
        
        {/* Logo Section */}
        <div className="flex items-center gap-3 animate-fade-in">
          <div className="bg-teal-600 p-2.5 rounded-xl shadow-lg">
            <Droplets size={28} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase italic">E-Actuell</span>
        </div>

        {/* Hero Text */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-2xl md:text-3xl font-semibold text-white leading-tight uppercase tracking-tight">
            {t('smart_water')} <span className="text-teal-400">{t('management')}</span> {t('modern_farms_hero')}
          </h1>
          <p className="text-base text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto italic">
            {t('monitor_vital_nodes_desc')}
          </p>
        </div>

        {/* CTA Button */}
        <div>
          <button 
            onClick={() => navigate('/login')}
            className="group flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all shadow-lg active:scale-95 uppercase tracking-widest"
          >
            {t('get_started')}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-all">
            <div className="bg-teal-600/20 p-4 rounded-xl text-teal-400 mb-6 group-hover:rotate-6 transition-transform">
              <Activity size={32} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2 uppercase tracking-tight">{t('real_time_telemetry')}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{t('track_valve_status_desc')}</p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-all">
            <div className="bg-teal-600/20 p-4 rounded-xl text-teal-400 mb-6 group-hover:-rotate-6 transition-transform">
              <Leaf size={32} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2 uppercase tracking-tight">{t('precision_irrigation')}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{t('optimize_crop_yield_desc')}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-8 text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em]">
          &copy; {new Date().getFullYear()} {t('copyright_desc')}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </div>
  );
};

export default LandingScreen;
