import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useTour } from '../context/TourContext';
import { Search, Filter, Flag, ArrowDownRight, ArrowUpRight, CheckCircle2, AlertCircle, FileText, UploadCloud, FileSpreadsheet } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Transactions: React.FC = () => {
  const { data } = useData();
  const { currentStep } = useTour();

  const [selectedTx, setSelectedTx] = useState<any>(null);
  const [showDuplicates, setShowDuplicates] = useState(false);
  const [showConfirmDuplicates, setShowConfirmDuplicates] = useState(false);

  // Auto-open panels based on tour steps
  useEffect(() => {
    if (currentStep.route === '/transactions') {
      if (currentStep.id === 10) setSelectedTx(data.transactions[0]); // VAT-EXEMPT
      else if (currentStep.id === 11) setSelectedTx(data.transactions[1]); // ZERO-RATED
      else setSelectedTx(null);

      if (currentStep.id === 12) setShowDuplicates(true);
      else if (currentStep.id === 13) { setShowDuplicates(true); setShowConfirmDuplicates(true); }
      else { setShowDuplicates(false); setShowConfirmDuplicates(false); }
    }
  }, [currentStep, data.transactions]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  const getVatStyle = (status: string) => {
    if (status.includes('EXEMPT')) return 'bg-gray-100 text-gray-700';
    if (status.includes('ZERO')) return 'bg-blue-50 text-blue-700';
    return 'bg-brand-50 text-brand-700';
  };

  const hasDuplicates = data.transactions.some(t => t.isDuplicate);

  return (
    <div className="p-8 relative min-h-[calc(100vh-64px)] overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>

        <div className="flex gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Filter size={16} /> Filter
          </button>
        </div>
      </div>

      {hasDuplicates && (
        <div id="duplicates-alert" className="mb-6 p-4 rounded-xl border border-red-200 bg-red-50 flex items-center justify-between">
          <div className="flex items-center gap-3 text-red-800">
            <AlertCircle size={20} />
            <div>
              <p className="font-bold text-sm">2 Suspected Duplicates Found</p>
              <p className="text-xs mt-0.5">Please review and resolve these to ensure accurate accounting.</p>
            </div>
          </div>
          <button
            onClick={() => setShowDuplicates(true)}
            className="px-4 py-2 bg-white text-red-700 border border-red-200 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
          >
            Review Duplicates
          </button>
        </div>
      )}

      <div className="grid grid-cols-4 gap-6 flex-1 min-h-0">
        <div className="col-span-3 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
          <div className="overflow-x-auto flex-1">
            <table id="ledger-table" className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase font-semibold text-gray-500 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Description</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">AI Tax Treatment</th>
                  <th className="px-6 py-4 text-center">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.transactions.map((tx: any, idx: number) => (
                  <tr
                    key={tx.id}
                    id={`ledger-row-${idx + 1}`}
                    onClick={() => setSelectedTx(tx)}
                    className="hover:bg-gray-50 cursor-pointer transition-colors group"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{tx.date}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-900">{tx.description}</p>
                      <p className="text-xs text-gray-500">{tx.source}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center ${tx.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                          {tx.type === 'income' ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
                        </span>
                        <span className={`text-sm font-bold ${tx.type === 'income' ? 'text-emerald-700' : 'text-gray-900'}`}>
                          {tx.type === 'income' ? '+' : ''}{formatCurrency(tx.amount)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <span className={`px-2.5 py-1 rounded text-xs font-semibold ${getVatStyle(tx.vatStatus)}`}>{tx.vatStatus}</span>
                        <span className={`px-2.5 py-1 rounded text-xs font-semibold ${getVatStyle(tx.whtStatus)}`}>{tx.whtStatus}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        <span className="text-sm font-medium text-gray-700">{tx.confidence}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-1 space-y-6">
          <div id="manual-upload-area" className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-2">Upload manual statement</h3>
            <p className="text-xs text-gray-500 mb-4">Use for un-integrated banks.</p>

            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer mb-4">
              <UploadCloud size={24} className="text-brand-600 mb-2" />
              <p className="text-xs font-medium text-gray-700">Choose a file or drag & drop</p>
            </div>

            <button className="w-full flex items-center justify-center gap-2 text-xs font-medium text-brand-600 hover:text-brand-700 py-2 border border-brand-200 rounded-lg bg-brand-50 transition-colors">
              <FileSpreadsheet size={14} /> Download XLSX Template
            </button>
          </div>
        </div>
      </div>

      {/* Tax Treatment Side Panel */}
      <AnimatePresence>
        {selectedTx && !showDuplicates && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-gray-900/10 z-20" onClick={() => setSelectedTx(null)} />
            <motion.div
              id={selectedTx.vatStatus === 'VAT-EXEMPT' ? 'tax-explanation-panel' : 'tax-explanation-panel-2'}
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-[450px] bg-white shadow-2xl z-30 flex flex-col border-l border-gray-200"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="text-lg font-bold">Transaction Details</h2>
                <button onClick={() => setSelectedTx(null)} className="text-gray-400 hover:text-gray-600">×</button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Source & ID</p>
                  <p className="text-sm font-medium text-gray-900 font-mono bg-gray-100 p-2 rounded">{selectedTx.source} • {selectedTx.id.toUpperCase()}-9807A08A</p>
                </div>

                <div className="bg-brand-50 border border-brand-100 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedTx.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                      {selectedTx.type === 'income' ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{selectedTx.description}</p>
                      <p className="text-xs text-gray-500">{selectedTx.date}</p>
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">{formatCurrency(selectedTx.amount)}</h3>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-gray-900">AI Tax Treatment</h4>
                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                      <CheckCircle2 size={12} /> {selectedTx.confidence}% Confidence
                    </span>
                  </div>

                  <div className="flex gap-2 mb-4">
                    <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${getVatStyle(selectedTx.vatStatus)} border-transparent`}>{selectedTx.vatStatus}</span>
                    <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${getVatStyle(selectedTx.whtStatus)} border-transparent`}>{selectedTx.whtStatus}</span>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {selectedTx.vatStatus.includes('EXEMPT')
                        ? "The classification of VAT-Exempt and WHT-Exempt is based on the nature of the transaction as a financial transfer. Such movements do not constitute a supply of goods or services subject to VAT nor do they fall under the specific income categories subject to Withholding Tax according to the Nigeria Tax Act 2025."
                        : "Classified as Zero-Rated based on the supply of zero-rated educational/medical materials. The WHT rate of 5% is applied on the supply of goods by a non-manufacturer. The tax authority for WHT is the Federal Inland Revenue Service (FIRS)."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-white">
                <button className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2">
                  <CheckCircle2 size={18} /> Confirm Classification
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Duplicates Side Panel & Modal */}
      <AnimatePresence>
        {showDuplicates && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-gray-900/30 z-40 backdrop-blur-sm" />
            <motion.div
              id="duplicates-panel"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-[500px] bg-white shadow-2xl z-50 flex flex-col border-l border-gray-200"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertCircle size={20} />
                  <h2 className="text-lg font-bold">Resolve Duplicates</h2>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <p className="text-sm text-gray-600 mb-6">We identified identical transactions. Review them below to ensure they are true duplicates.</p>

                <div className="relative border-l-2 border-dashed border-gray-200 ml-4 pl-6 space-y-6">
                  {/* Original */}
                  <div className="relative bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <div className="absolute -left-[35px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-gray-300"></div>
                    <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-600 rounded">Original</span>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-900">Office Supplies</p>
                        <p className="text-xs text-gray-500">GTBank • Apr 21, 2026</p>
                      </div>
                      <p className="font-bold text-gray-900">₦30,000</p>
                    </div>
                  </div>

                  {/* Duplicate */}
                  <div className="relative bg-red-50 border border-red-200 rounded-xl p-5 shadow-sm">
                    <div className="absolute -left-[35px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-red-50 border-2 border-red-400"></div>
                    <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-1 bg-red-100 text-red-700 rounded">Suspected Duplicate</span>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-900">Office Supplies</p>
                        <p className="text-xs text-gray-500">GTBank • Apr 21, 2026</p>
                      </div>
                      <p className="font-bold text-gray-900">₦30,000</p>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500" />
                      <span className="text-sm text-gray-700">Not a duplicate</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-white">
                <button
                  onClick={() => setShowConfirmDuplicates(true)}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  Confirm all as duplicates
                </button>
              </div>
            </motion.div>

            {showConfirmDuplicates && (
              <div id="duplicates-confirm-modal" className="fixed inset-0 z-[60] flex items-center justify-center">
                <div className="absolute inset-0 bg-gray-900/40" />
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full text-center"
                >
                  <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Confirm Duplicates?</h3>
                  <p className="text-sm text-gray-500 mb-6">This will delete all flagged duplicates and keep just one. This action cannot be undone.</p>
                  <div className="flex gap-3">
                    <button className="flex-1 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200">Cancel</button>
                    <button className="flex-1 py-2.5 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700">Yes, keep one</button>
                  </div>
                </motion.div>
              </div>
            )}
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Transactions;
