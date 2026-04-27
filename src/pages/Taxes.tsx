import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Download, ChevronRight, Folder, FileText, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Taxes: React.FC = () => {
  const { data } = useData();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTax, setSelectedTax] = useState<any>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  if (location.pathname === '/taxes/filed') {
    return (
      <div className="p-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate('/taxes')}>Taxes</span>
          <ChevronRight size={14} />
          <span className="font-medium text-gray-900">Filed Taxes</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-8">Filed Taxes Archive</h1>

        <div id="filed-taxes-folders" className="flex gap-6 mb-10">
          <div className="w-64 bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-all group">
            <Folder size={56} className="text-brand-300 group-hover:text-brand-500 transition-colors mb-4" fill="currentColor" />
            <span className="font-bold text-gray-900 text-lg">VAT Returns</span>
            <span className="text-sm text-gray-500 mt-1">12 filed returns</span>
          </div>
          <div className="w-64 bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-all group">
            <Folder size={56} className="text-brand-300 group-hover:text-brand-500 transition-colors mb-4" fill="currentColor" />
            <span className="font-bold text-gray-900 text-lg">WHT Returns</span>
            <span className="text-sm text-gray-500 mt-1">12 filed returns</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 relative min-h-[calc(100vh-64px)] overflow-hidden">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Taxes</h1>
          <p className="text-gray-500 mt-1">Manage and file your tax schedules directly to the NRS.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/taxes/filed')}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Folder size={16} /> View Filed Taxes
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
            <Download size={16} /> Export full Tax report
          </button>
        </div>
      </div>

      <div className="flex gap-6 mb-8">
        <div className="bg-white px-4 py-3 rounded-xl border border-gray-200 flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-sm font-medium text-gray-600">Total Unfiled Tax</span>
          <span className="font-bold text-gray-900">{data.taxes.length}</span>
        </div>
        <div className="bg-white px-4 py-3 rounded-xl border border-gray-200 flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="text-sm font-medium text-gray-600">Total Filed Tax</span>
          <span className="font-bold text-gray-900">12</span>
        </div>
      </div>

      <div id="tax-schedules-list" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold">
            <tr>
              <th className="px-6 py-4">Period</th>
              <th className="px-6 py-4">Tax Type</th>
              <th className="px-6 py-4">Amount to File</th>
              <th className="px-6 py-4">Deadline</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.taxes.map((tax: any, idx: number) => (
              <tr
                key={idx}
                onClick={() => setSelectedTax(tax)}
                className="hover:bg-brand-50 cursor-pointer transition-colors group"
              >
                <td className="px-6 py-4 font-bold text-gray-900">{tax.period}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded text-sm font-medium text-gray-700">
                    <FileText size={14} /> {tax.type}
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-gray-900">{formatCurrency(tax.amount)}</td>
                <td className="px-6 py-4">
                  <span className="text-sm text-red-600 font-semibold bg-red-50 px-2.5 py-1 rounded">
                    Due {tax.due}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tax Detail Panel */}
      <AnimatePresence>
        {selectedTax && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-gray-900/10 z-20" onClick={() => setSelectedTax(null)} />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-[450px] bg-white shadow-2xl z-30 flex flex-col border-l border-gray-200"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="text-lg font-bold text-gray-900">Value Added Tax</h2>
                <button onClick={() => setSelectedTax(null)} className="text-gray-400 hover:text-gray-600">×</button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedTax.period}</h3>
                  <p className="text-sm text-red-600 font-semibold mt-1">Filing deadline {selectedTax.due}</p>
                </div>

                <div className="bg-brand-50 border border-brand-100 rounded-xl p-5">
                  <p className="text-sm font-medium text-brand-900 mb-1">Total VAT to File</p>
                  <h3 className="text-3xl font-bold text-brand-700">{formatCurrency(selectedTax.amount)}</h3>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600 text-sm">Total Sales (Subject to VAT)</span>
                    <span className="font-bold text-gray-900">₦1,230,000.00</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600 text-sm">VAT Output</span>
                    <span className="font-bold text-gray-900">₦92,250.00</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600 text-sm">VAT Input (Deductible)</span>
                    <span className="font-bold text-emerald-600">-₦74,437.50</span>
                  </div>
                </div>

                <button className="flex items-center justify-center gap-2 w-full py-2 border border-brand-200 text-brand-700 bg-white rounded-lg text-sm font-medium mt-4 hover:bg-brand-50">
                  <Download size={16} /> Download Tax Report
                </button>

                <div className="p-4 bg-yellow-50 rounded-lg text-sm text-yellow-800">
                  <p>You can still approve or file this Tax outside TaxStreem later if you reject it now.</p>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-white flex gap-3">
                <button className="flex-1 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors">Reject</button>
                <button className="flex-[2] py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2">
                  <CheckCircle2 size={18} /> Approve and File Tax
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Taxes;
