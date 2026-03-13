import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplets } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LoadingScreen = () => {
  const { t } = useTranslation();
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const duration = 2500; // 2.5 seconds total loading time
    const intervalTime = 50; 
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        // Add a tiny delay at 100% before navigating
        setTimeout(() => {
          navigate('/welcome');
        }, 300);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [navigate]);

  // Calculate SVG circle properties for the animated ring
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="fixed inset-0 bg-slate-900 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated OrbiPulse Logo / Icon */}
        <div className="relative mb-8 flex items-center justify-center">
          {/* SVG Progress Ring */}
          <svg className="w-40 h-40 transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              className="text-slate-800"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="text-blue-500 transition-all duration-75 ease-linear"
              strokeLinecap="round"
            />
          </svg>
          
          {/* Inner Icon */}
          <div className="absolute flex flex-col items-center justify-center text-blue-400">
            <Droplets size={40} className="animate-bounce" />
          </div>
        </div>

        {/* Text Area */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-wide">
          E-Actuell
        </h1>
        <p className="text-blue-200 text-lg md:text-xl font-medium tracking-wide mb-8 opacity-80">
          {t('platform_title')}
        </p>

        {/* Percentage Numeric */}
        <div className="text-blue-400 font-bold text-2xl font-mono">
          {progress}%
        </div>
        <p className="text-slate-400 text-sm mt-2 animate-pulse">{t('init_system')}</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
