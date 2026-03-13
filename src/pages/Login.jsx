import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { Droplets, Network, Activity } from 'lucide-react';

const Login = () => {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username || password) {
      login();
      navigate('/dashboard');
    } else {
      alert(t('enter_credentials_to_login'));
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 bg-slate-950 font-sans overflow-hidden">
      
      {/* Full-screen Background Motion Graphics */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-[#0a192f] to-teal-900/20 opacity-90"></div>
        
        {/* SVG Flowing Water Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="waterFlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#0d9488" stopOpacity="0.6" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          {[...Array(6)].map((_, i) => (
            <path
              key={i}
              d={`M -400 ${200 + i * 150} Q ${600 + i * 100} ${100 + i * 50}, 1400 ${200 + i * 100} T 3000 ${300 + i * 50}`}
              fill="none"
              stroke="url(#waterFlow)"
              strokeWidth="2"
              className="animate-pulse"
              style={{ 
                animationDuration: `${6 + i}s`,
                strokeDasharray: '600 1200',
                strokeDashoffset: i * 200
              }}
            />
          ))}
        </svg>

        {/* Network Nodes */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1.5 h-1.5 bg-teal-400 rounded-full animate-ping opacity-20"
              style={{
                top: `${10 + Math.random() * 80}%`,
                left: `${10 + Math.random() * 80}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: '5s'
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Balanced Login Card */}
      <div className="relative z-10 bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row w-full max-w-6xl min-h-[580px] border border-white/10">
        
        {/* LEFT SECTION: Branding & Illustration */}
        <div className="md:w-1/2 bg-slate-50 flex flex-col items-center justify-center p-12 relative overflow-hidden border-r border-slate-100">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-blue-50 opacity-60"></div>
          
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Monitor Illustration */}
            <div className="relative mb-8 drop-shadow-xl scale-90">
              <div className="w-56 h-40 bg-slate-900 rounded-[24px] p-3 shadow-2xl border-4 border-white">
                <div className="w-full h-full bg-slate-800 rounded-xl flex items-center justify-center overflow-hidden relative border border-slate-700">
                  <div className="absolute inset-0 bg-teal-500/5 animate-pulse"></div>
                  <h1 className="text-xl font-bold text-teal-500 tracking-[0.2em] animate-pulse uppercase px-2 text-center">
                    {t('welcome_caps')}
                  </h1>
                </div>
              </div>
              <div className="w-12 h-6 bg-slate-200 mx-auto rounded-b-xl shadow-md"></div>
              
              {/* Floating Icons */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-orange-500 shadow-lg border border-slate-100 animate-bounce">
                <Droplets size={24} />
              </div>
              <div className="absolute -bottom-2 -left-6 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-teal-600 shadow-lg border border-slate-100 animate-pulse">
                <Activity size={24} />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-teal-600 font-bold text-[10px] uppercase tracking-[0.4em] mb-2">{t('welcome')}</p>
              <h2 className="text-slate-900 font-bold text-xl tracking-tight uppercase leading-none">
                E-Actuell <br/> <span className="text-teal-600 text-base font-medium">{t('platform_title')}</span>
              </h2>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION: Form */}
        <div className="md:w-1/2 bg-white p-8 md:p-16 flex flex-col justify-center">
          <div className="w-full max-w-[340px] mx-auto space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">{t('user_login')}</h2>
              <div className="h-1 w-12 bg-teal-600 rounded-full"></div>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">{t('username')}</label>
                <input 
                  type="text"
                  placeholder={t('username')}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:bg-white rounded-xl px-4 text-sm font-medium transition-all outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('password')}</label>
                  <button type="button" className="text-[10px] font-bold text-teal-600 uppercase tracking-widest hover:text-teal-700 transition-colors">
                    {t('forgot_password')}
                  </button>
                </div>
                <input 
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:bg-white rounded-xl px-4 text-sm font-medium transition-all outline-none"
                />
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-black text-white font-bold h-12 rounded-xl transition-all shadow-lg active:scale-95 tracking-widest uppercase text-xs"
                >
                  {t('login')}
                </button>
              </div>

              <div className="pt-6 flex justify-center border-t border-slate-50">
                <button type="button" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-teal-600 transition-colors">
                  {t('create_account')}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
