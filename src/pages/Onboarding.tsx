import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-brand-600 rounded text-white font-bold flex items-center justify-center text-xs">T</div>
          <span className="font-bold text-gray-900 tracking-tight">TaxStreem</span>
        </div>
        <div className="flex gap-2 text-sm font-medium text-gray-400">
          <span className="text-brand-600 flex items-center gap-1"><CheckCircle2 size={16}/> Identity</span>
          <span className="mx-2">›</span>
          <span>Integrations</span>
        </div>
      </header>

      <main className="flex-1 flex justify-center py-12 px-4 overflow-y-auto">
        <div id="onboarding-form" className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="mb-8 border-b border-gray-100 pb-6">
            <h1 className="text-2xl font-bold text-gray-900">Tell us about your business</h1>
            <p className="text-gray-500 mt-1">This information is required by the NRS for accurate tax filings.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Legal Business Name <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  defaultValue="Taxstreem Technologies Limited"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  RC Number <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  defaultValue="RC1234567"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Tax Identification Number (TIN) <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  defaultValue="12345678-0001"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Key Person NIN (11 digits) <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  defaultValue="34567890123"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  defaultValue="+234 801 234 5678"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Registered Address <span className="text-red-500">*</span>
                </label>
                <textarea 
                  rows={3}
                  defaultValue="123 Taxstreem Avenue, Lekki Phase 1, Lagos, Nigeria"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                ></textarea>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex justify-end">
              <button 
                id="onboarding-continue"
                type="submit"
                className="py-2.5 px-6 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg shadow-sm transition-colors flex items-center gap-2"
              >
                Continue to Integrations
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Onboarding;
