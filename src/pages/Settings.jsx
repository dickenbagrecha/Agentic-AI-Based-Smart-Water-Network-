import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  User, 
  Settings, 
  Shield, 
  Bell, 
  Globe, 
  Moon, 
  Sun, 
  Save, 
  Camera,
  Mail,
  Phone,
  Building,
  Briefcase,
  Lock,
  Clock,
  Layout,
  ChevronRight
} from 'lucide-react';

const SettingsPage = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('Profile');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const sidebarItems = [
    { id: 'Profile', icon: User, label: t('profile') },
    { id: 'Account', icon: Lock, label: t('account_security') },
    { id: 'Notifications', icon: Bell, label: t('notifications') },
    { id: 'System', icon: Settings, label: t('system_preferences') },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Profile':
        return (
          <div className="space-y-10 animate-fade-in">
            <div className="flex flex-col md:flex-row items-center gap-10 bg-slate-50/50 p-10 rounded-[40px] border border-dashed border-slate-200 shadow-inner">
              <div className="relative group">
                <div className="w-40 h-40 rounded-[50px] bg-white shadow-2xl flex items-center justify-center text-slate-200 overflow-hidden border-8 border-white group-hover:rotate-3 transition-transform duration-500">
                  <User size={80} />
                </div>
                <button className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-4 rounded-2xl shadow-xl shadow-blue-500/40 hover:bg-blue-700 transition-all active:scale-90 border-4 border-white">
                  <Camera size={24} />
                </button>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">{t('profile_photo')}</h3>
                <p className="text-slate-400 text-sm font-medium mt-2">{t('photo_resolution')}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-4">{t('full_name')}</label>
                <input type="text" defaultValue="John Doe" className="w-full bg-white border border-slate-100 p-5 rounded-[24px] font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 shadow-sm transition-all" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-4">{t('email_address')}</label>
                <div className="relative">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                  <input type="email" defaultValue="john.doe@e-actuell.com" className="w-full bg-white border border-slate-100 pl-16 pr-8 py-5 rounded-[24px] font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 shadow-sm transition-all" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-4">{t('phone_number_label')}</label>
                <div className="relative">
                  <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                  <input type="tel" defaultValue="+1 (555) 000-1122" className="w-full bg-white border border-slate-100 pl-16 pr-8 py-5 rounded-[24px] font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 shadow-sm transition-all" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-4">{t('company_name')}</label>
                <div className="relative">
                  <Building className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                  <input type="text" defaultValue="Green Valley Agricultural Co." className="w-full bg-white border border-slate-100 pl-16 pr-8 py-5 rounded-[24px] font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 shadow-sm transition-all" />
                </div>
              </div>
            </div>
          </div>
        );
      case 'Account':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-slate-50/50 p-10 rounded-[48px] border border-slate-100 shadow-inner">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-[0.2em] mb-8 ml-2">{t('security_settings')}</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-8 bg-white rounded-[32px] border border-slate-100 group hover:border-blue-200 hover:shadow-xl transition-all">
                  <div className="flex items-center gap-6">
                    <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                      <Lock size={24} />
                    </div>
                    <div>
                      <p className="font-black text-slate-800 uppercase text-xs tracking-widest">{t('change_password')}</p>
                      <p className="text-xs text-slate-400 font-medium mt-1">{t('update_password_desc')}</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                </div>

                <div className="flex items-center justify-between p-8 bg-white rounded-[32px] border border-slate-100 group hover:border-emerald-200 hover:shadow-xl transition-all">
                  <div className="flex items-center gap-6">
                    <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-inner">
                      <Shield size={24} />
                    </div>
                    <div>
                      <p className="font-black text-slate-800 uppercase text-xs tracking-widest">{t('two_factor_auth')}</p>
                      <p className="text-xs text-slate-400 font-medium mt-1">{t('extra_layer_security')}</p>
                    </div>
                  </div>
                  <button className="w-14 h-8 bg-blue-600 rounded-full relative p-1 shadow-lg shadow-blue-500/20">
                    <div className="w-6 h-6 bg-white rounded-full ml-auto shadow-md"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Notifications':
        return (
          <div className="space-y-8 animate-fade-in">
             <div className="bg-slate-900 p-10 rounded-[48px] text-white shadow-2xl shadow-slate-900/40 mb-12 overflow-hidden relative group">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] group-hover:scale-110 transition-transform duration-1000"></div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-3 relative z-10">{t('push_notifications')}</h3>
              <p className="text-slate-400 text-base font-medium mb-10 relative z-10 max-w-md">{t('stay_updated_desc')}</p>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`px-12 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all relative z-10 shadow-2xl ${
                  notifications ? 'bg-blue-600 text-white shadow-blue-600/40 active:scale-95' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {notifications ? t('enabled') : t('disabled')}
              </button>
            </div>

            <div className="space-y-4">
              {[
                { label: t('system_alerts_critical'), desc: t('leaks_failures_desc') },
                { label: t('firmware_updates_notify'), desc: t('new_patches_desc') },
                { label: t('daily_reports'), desc: t('usage_energy_desc') },
                { label: t('voice_assistant_activity'), desc: t('voice_history_desc') }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-8 bg-white rounded-[32px] border border-slate-50 hover:border-slate-100 hover:shadow-lg transition-all">
                  <div>
                    <p className="font-black text-slate-800 uppercase text-xs tracking-widest">{item.label}</p>
                    <p className="text-xs text-slate-400 font-medium mt-1">{item.desc}</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-8 h-8 rounded-xl accent-blue-600 transition-all cursor-pointer" />
                </div>
              ))}
            </div>
          </div>
        );
      case 'System':
        return (
          <div className="space-y-10 animate-fade-in">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="bg-slate-50/50 p-10 rounded-[48px] border border-slate-100 shadow-inner">
                  <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3 mb-10 ml-2">
                    <Globe size={18} className="text-blue-500" />
                    {t('localization')}
                  </h3>
                  <div className="space-y-8">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block ml-4">{t('app_language')}</label>
                      <select 
                        value={i18n.language}
                        onChange={changeLanguage}
                        className="w-full bg-white border border-slate-100 p-5 rounded-[24px] font-bold text-slate-700 shadow-sm focus:ring-4 focus:ring-blue-500/10 outline-none"
                      >
                        {languages.map(lang => (
                          <option key={lang.code} value={lang.code}>{lang.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block ml-4">{t('timezone')}</label>
                      <div className="relative">
                        <Clock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                        <select className="w-full bg-white border border-slate-100 pl-16 pr-8 py-5 rounded-[24px] font-bold text-slate-700 shadow-sm focus:ring-4 focus:ring-blue-500/10 outline-none">
                          <option>(GMT+05:30) India Standard Time</option>
                          <option>(UTC+00:00) London</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50/50 p-10 rounded-[48px] border border-slate-100 shadow-inner">
                  <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3 mb-10 ml-2">
                    <Layout size={18} className="text-blue-500" />
                    {t('appearance')}
                  </h3>
                  <div className="space-y-8">
                    <div className="flex items-center justify-between p-6 bg-white rounded-[28px] border border-slate-50 shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl ${isDarkMode ? 'bg-slate-800 text-white' : 'bg-amber-50 text-amber-500'}`}>
                          {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
                        </div>
                        <span className="font-black text-slate-700 uppercase text-xs tracking-widest">{t('dark_mode')}</span>
                      </div>
                      <button 
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className={`w-14 h-8 rounded-full relative p-1 transition-all shadow-md ${isDarkMode ? 'bg-blue-600' : 'bg-slate-200'}`}
                      >
                        <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-all ${isDarkMode ? 'ml-auto' : 'ml-0'}`}></div>
                      </button>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block ml-4">{t('data_refresh_interval')}</label>
                      <select className="w-full bg-white border border-slate-100 p-5 rounded-[24px] font-bold text-slate-700 shadow-sm focus:ring-4 focus:ring-blue-500/10 outline-none">
                        <option>{t('every_30_seconds')}</option>
                        <option>{t('every_2_minutes')}</option>
                        <option>{t('every_5_minutes')}</option>
                      </select>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pb-10 font-sans">
      <div className="mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">{t('system_settings_title')}</h1>
          <p className="text-slate-500 font-medium italic">{t('platform_preferences_desc')}</p>
        </div>
        <button className="flex items-center gap-3 bg-slate-900 border-b-4 border-slate-700 hover:bg-black text-white px-10 py-5 rounded-[30px] font-black uppercase tracking-[0.2em] text-xs transition-all shadow-2xl active:translate-y-1 active:border-b-0">
          <Save size={20} />
          {t('save_changes')}
        </button>
      </div>

      <div className="flex flex-col xl:flex-row gap-10">
        {/* Sidebar Tabs */}
        <div className="xl:w-80 bg-white rounded-[40px] border border-slate-100 shadow-sm p-6 h-fit shrink-0">
          <div className="space-y-4">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-8 py-5 rounded-[28px] transition-all duration-300 font-black text-[10px] uppercase tracking-widest ${
                  activeTab === item.id 
                    ? 'bg-slate-900 text-white shadow-2xl shadow-slate-900/30 -translate-y-1' 
                    : 'text-slate-400 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <div className="flex items-center gap-4">
                  <item.icon size={20} />
                  {item.label}
                </div>
                {activeTab === item.id && <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="flex-1 bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm min-h-[700px] border-b-[12px] border-slate-50">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
