import React from 'react';
import { useTranslation } from 'react-i18next';
import { Activity, Droplets, AlertTriangle, Zap, CheckCircle2 } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const StatCard = ({ title, value, unit, icon: Icon, colorClass, alert }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-start justify-between">
    <div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
        {unit && <span className="text-sm text-slate-500 font-medium">{unit}</span>}
      </div>
      {alert && <p className="text-xs text-red-500 mt-2 font-medium flex items-center gap-1"><AlertTriangle size={12}/>{alert}</p>}
    </div>
    <div className={`p-4 rounded-xl ${colorClass}`}>
      <Icon size={28} className="text-white" />
    </div>
  </div>
);

const Dashboard = () => {
  const { t } = useTranslation();

  const waterUsageData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        fill: true,
        label: t('water_flow'),
        data: [12000, 19000, 15000, 22000, 18000, 25000, 28000],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const energyUsageData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Energy (kWh)',
        data: [45, 60, 52, 68, 55, 70, 75],
        backgroundColor: 'rgb(245, 158, 11)',
        borderRadius: 4,
      },
    ],
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{t('dashboard')}</h1>
        <div className="text-sm bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold flex items-center gap-2 shadow-sm border border-green-200">
          <CheckCircle2 size={16} /> <span className="uppercase tracking-widest text-[10px]">{t('system_online')}</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t('pump_status')} 
          value={t('status_on')} 
          icon={Activity} 
          colorClass="bg-green-500" 
        />
        <StatCard 
          title={t('active_valves')} 
          value="8" 
          unit="/ 12" 
          icon={Droplets} 
          colorClass="bg-blue-500" 
        />
        <StatCard 
          title={t('water_flow')} 
          value="1,450" 
          unit={t('liters_per_minute')} 
          icon={Zap} 
          colorClass="bg-blue-400" 
        />
        <StatCard 
          title={t('alerts')} 
          value="2" 
          icon={AlertTriangle} 
          colorClass="bg-red-500 animate-pulse" 
          alert={t('resp_alerts')}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-700 mb-6">{t('reports')}</h3>
          <div className="h-[300px]">
            <Line 
              data={waterUsageData} 
              options={{ maintainAspectRatio: false, responsive: true, plugins: { legend: { display: false } } }} 
            />
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-700 mb-6 font-sans">{t('energy_consumption')}</h3>
          <div className="h-[300px]">
            <Bar 
              data={energyUsageData} 
              options={{ maintainAspectRatio: false, responsive: true, plugins: { legend: { display: false } } }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
