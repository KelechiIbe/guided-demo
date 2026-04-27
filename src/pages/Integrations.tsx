import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useTour } from '../context/TourContext';
import { Plus, CheckCircle2, Shield, Lock, FileSpreadsheet } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Integrations: React.FC = () => {
  const { data } = useData();
  const { currentStep } = useTour();
  const [showMonoSheet, setShowMonoSheet] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  const [showBankPicker, setShowBankPicker] = useState(false);

  // Tour sync overrides to show/hide modals if tour is active at specific steps
  React.useEffect(() => {
    if (currentStep.route === '/integrations') {
      if (currentStep.id === 4) setShowMonoSheet(true);
      if (currentStep.id === 5) { setShowMonoSheet(false); setShowConsent(true); }
      if (currentStep.id === 6) { setShowConsent(false); setShowBankPicker(true); }
    }
  }, [currentStep]);

  return (
    <div className="p-8 relative min-h-[calc(100vh-64px)] overflow-hidden">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Integrations Hub</h1>
          <p className="text-gray-500 mt-1">Connect your banks, accounting software, and invoicing tools.</p>
        </div>
      </div>

      <div id="integrations-grid" className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Connected Banks</h3>
            <button
              id="add-bank-mono"
              onClick={() => setShowMonoSheet(true)}
              className="flex items-center gap-2 px-4 py-2 bg-brand-50 text-brand-700 hover:bg-brand-100 font-medium rounded-lg transition-colors text-sm"
            >
              <Plus size={16} /> Add Bank
            </button>
          </div>

          <div className="space-y-4">
            {data.banks.filter(b => b.connected).map((bank, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-500">
                    {bank.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{bank.name}</h4>
                    <p className="text-sm text-gray-500">{bank.accountName} • {bank.accountNumber}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                  <CheckCircle2 size={16} /> Active sync
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Upload manually instead</h3>
          <p className="text-sm text-gray-500 mb-6">If your bank is not supported, upload your statements securely.</p>

          <div className="flex-1 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center p-6 text-center hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mb-4">
              <FileSpreadsheet size={24} />
            </div>
            <p className="text-sm font-medium text-gray-900">Drag & drop your statement</p>
            <p className="text-xs text-gray-500 mt-1">XLSX or PDF up to 500MB</p>
          </div>
        </div>
      </div>

      {/* Side Sheet for Add Bank */}
      <AnimatePresence>
        {showMonoSheet && (
          <div className="fixed inset-0 z-40 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gray-900/20"
              onClick={() => setShowMonoSheet(false)}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-[400px] bg-white h-full shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-xl font-bold">Add Banks</h2>
                <button onClick={() => setShowMonoSheet(false)} className="text-gray-400 hover:text-gray-600">×</button>
              </div>
              <div className="p-6">
                <div
                  className="flex items-center justify-between p-4 rounded-xl border-2 border-brand-600 bg-brand-50 cursor-pointer"
                  onClick={() => { setShowMonoSheet(false); setShowConsent(true); }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-black rounded text-white flex items-center justify-center font-bold text-xl">M</div>
                    <div>
                      <h4 className="font-bold text-gray-900">Mono (OAuth)</h4>
                      <p className="text-sm text-gray-500">Secure direct connection</p>
                    </div>
                  </div>
                  <CheckCircle2 className="text-brand-600" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mono OAuth Consent Modal */}
      <AnimatePresence>
        {showConsent && (
          <div id="mono-consent" className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-8"
            >
              <div className="flex justify-center mb-6">
                <div className="w-12 h-12 bg-black rounded text-white flex items-center justify-center font-bold text-2xl">M</div>
              </div>
              <h2 className="text-2xl font-bold text-center mb-2">Link Bank Account</h2>
              <p className="text-center text-gray-500 text-sm mb-8">Taxstreem Technologies Limited wants to access your bank account data via Mono.</p>

              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <Shield className="text-brand-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm">Read-only access</h4>
                    <p className="text-xs text-gray-500 mt-1">TaxStreem cannot move your money. Access is strictly read-only for tax reconciliation.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Lock className="text-brand-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm">Bank-level encryption</h4>
                    <p className="text-xs text-gray-500 mt-1">Your credentials never touch TaxStreem servers and are AES-256 encrypted.</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 py-3 text-gray-600 font-medium bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">Cancel</button>
                <button
                  className="flex-1 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl transition-colors"
                  onClick={() => { setShowConsent(false); setShowBankPicker(true); }}
                >
                  Link Account
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mono Bank Picker Modal */}
      <AnimatePresence>
        {showBankPicker && (
          <div id="mono-bank-list" className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[600px]"
            >
              <div className="p-6 border-b border-gray-100 bg-gray-50">
                <h2 className="text-xl font-bold mb-4">Choose Institution</h2>
                <input
                  type="text"
                  placeholder="Search your bank..."
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {['GTBank', 'Zenith Bank', 'Fidelity Bank', 'Flutterwave', 'Paystack', 'FCMB', 'Stanbic IBTC'].map(bank => (
                  <div key={bank} className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl cursor-pointer border border-transparent hover:border-gray-200 transition-colors">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center font-bold text-gray-500 text-sm">
                      {bank.charAt(0)}
                    </div>
                    <span className="font-medium text-gray-900">{bank}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Integrations;
