import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  TrendingUp, 
  Droplets, 
  Zap, 
  AlertTriangle,
  Download
} from 'lucide-react';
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

const Reports = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('Weekly');

  const waterUsageData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        fill: true,
        label: t('water_flow'),
        data: [12000, 19000, 15000, 22000, 18000, 25000, 28000],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const valveActivityData = {
    labels: ['V-001', 'V-002', 'V-003', 'V-004', 'V-005', 'V-006'],
    datasets: [
      {
        label: 'Cycles',
        data: [45, 32, 58, 24, 38, 42],
        backgroundColor: '#10b981',
        borderRadius: 8,
      },
    ],
  };

  const energyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Energy (kWh)',
        data: [4.5, 6.2, 5.1, 7.8, 5.5, 8.2, 9.1],
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const faultTrendsData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Faults',
        data: [12, 19, 14, 8],
        backgroundColor: '#ef4444',
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { padding: 12, cornerRadius: 12 }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
      x: { grid: { display: false } }
    }
  };

  const timeFilters = ['Daily', 'Weekly', 'Monthly'];

  return (
    <div className="pb-10 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{t('reports')}</h1>
          <p className="text-slate-500 font-medium">{t('platform_preferences_desc')}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
            {timeFilters.map((tf) => (
              <button
                key={tf}
                onClick={() => setFilter(tf)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  filter === tf ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 group uppercase tracking-widest text-[10px] font-black">
            <Download size={18} className="group-hover:-translate-y-0.5 transition-transform" />
            <span>{t('export')}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Water Usage */}
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <Droplets size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">{t('weekly_usage')}</h3>
          </div>
          <div className="h-[300px]">
            <Line data={waterUsageData} options={chartOptions} />
          </div>
        </div>

        {/* Valve Activity */}
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
              <TrendingUp size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">{t('valve_activity')}</h3>
          </div>
          <div className="h-[300px]">
            <Bar data={valveActivityData} options={chartOptions} />
          </div>
        </div>

        {/* Energy Consumption */}
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
              <Zap size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">{t('energy_consumption')}</h3>
          </div>
          <div className="h-[300px]">
            <Line data={energyData} options={chartOptions} />
          </div>
        </div>

        {/* Fault Trends */}
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">{t('fault_trends')}</h3>
          </div>
          <div className="h-[300px]">
            <Bar data={faultTrendsData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
