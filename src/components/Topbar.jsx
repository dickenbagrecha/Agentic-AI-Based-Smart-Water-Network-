import React from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, Bell, User } from 'lucide-react';

const Topbar = ({ toggleSidebar }) => {
  const { i18n, t } = useTranslation();

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी (Hindi)' },
    { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
    { code: 'ta', label: 'தமிழ் (Tamil)' },
    { code: 'te', label: 'తెలుగు (Telugu)' },
    { code: 'mr', label: 'मराठी (Marathi)' },
    { code: 'gu', label: 'ગુજરાતી (Gujarati)' },
    { code: 'bn', label: 'বাংলা (Bengali)' },
    { code: 'pa', label: 'ਪੰਜਾਬੀ (Punjabi)' },
    { code: 'ml', label: 'മലയാളം (Malayalam)' },
  ];

  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center">
        <button 
          onClick={toggleSidebar} 
          className="mr-4 lg:hidden p-2 rounded-md text-gray-500 hover:bg-gray-100"
        >
          <Menu size={24} />
        </button>
      </div>

      <div className="flex items-center space-x-2 md:space-x-4">
        <div className="flex items-center bg-gray-100 rounded-md px-2 py-1">
          <select 
            onChange={changeLanguage} 
            value={i18n.language}
            className="bg-transparent text-sm font-medium text-gray-700 outline-none cursor-pointer"
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.label}</option>
            ))}
          </select>
        </div>

        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-2 cursor-pointer border-l pl-4 ml-2 border-gray-200">
          <div className="w-8 h-8 rounded-full bg-slate-300 flex justify-center items-center text-slate-600">
            <User size={18} />
          </div>
          <span className="hidden md:inline text-sm font-medium text-gray-700">{t('assistant_subtitle')}</span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
