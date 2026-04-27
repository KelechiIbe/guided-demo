import React from 'react';
import { useData } from '../context/DataContext';
import { ArrowUpRight, ArrowDownRight, TrendingUp, Calendar, Download, Plus } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { data } = useData();
  const { stats } = data;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  const kpis = [
    { label: 'Total Revenue', value: formatCurrency(stats.revenue), delta: stats.revenueDelta, trend: 'up' },
    { label: 'Total Withholding Tax', value: formatCurrency(stats.wht), delta: stats.whtDelta, trend: 'down' },
    { label: 'Total VAT Payable', value: formatCurrency(stats.vatPayable), delta: stats.vatDelta, trend: 'up' },
    { label: 'Total Refunds', value: formatCurrency(stats.refunds), delta: 0, trend: 'neutral' },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, here's what's happening with your finances today.</p>
        </div>

        <div className="flex gap-3">
          <div className="bg-white border border-gray-200 rounded-lg p-1 flex items-center shadow-sm">
            {['7D', '30D', '60D', '90D', '1Y', 'All'].map(range => (
              <button
                key={range}
                className={`px-3 py-1 text-sm font-medium rounded-md ${range === '30D' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {range}
              </button>
            ))}
            <div className="w-px h-4 bg-gray-200 mx-2"></div>
            <button className="flex items-center gap-2 px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-900">
              <Calendar size={14} /> Custom
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      <div id="dashboard-kpis" className="grid grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-500 mb-2">{kpi.label}</p>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{kpi.value}</h3>

            <div className="flex items-center gap-2">
              <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${kpi.trend === 'up' ? 'bg-emerald-50 text-emerald-700' :
                  kpi.trend === 'down' ? 'bg-red-50 text-red-700' :
                    'bg-gray-100 text-gray-700'
                }`}>
                {kpi.trend === 'up' && <ArrowUpRight size={12} />}
                {kpi.trend === 'down' && <ArrowDownRight size={12} />}
                {Math.abs(kpi.delta)}%
              </span>
              <span className="text-xs text-gray-500">vs last period</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Cash Flow & Tax Summary</h3>
            <button className="text-sm font-medium text-brand-600 hover:text-brand-700">View detailed report</button>
          </div>
          <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-lg border border-dashed border-gray-200 text-gray-400">
            {/* Placeholder for complex chart */}
            <div className="flex flex-col items-center">
              <TrendingUp size={32} className="mb-2 text-brand-300" />
              <p>Interactive graph rendering here</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Upcoming Deadlines</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-lg border border-brand-100 bg-brand-50 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center flex-shrink-0">
                <Calendar size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-900">April, 2026 VAT</h4>
                <p className="text-xs text-brand-700 mt-1">Due May 21, 2026</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs font-semibold px-2 py-1 bg-white text-brand-600 rounded">Action required</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-gray-200 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center flex-shrink-0">
                <Calendar size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">April, 2026 WHT</h4>
                <p className="text-xs text-gray-500 mt-1">Due May 21, 2026</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-600 rounded">Pending invoices</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
