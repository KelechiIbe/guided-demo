import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useTour } from '../context/TourContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Plus, UploadCloud, ChevronRight, AlertCircle, FileText, CheckCircle2, Link as LinkIcon, Folder, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Invoices: React.FC = () => {
  const { data } = useData();
  const { currentStep } = useTour();
  const navigate = useNavigate();
  const location = useLocation();

  // Based on current location path, render different sub-views
  const path = location.pathname;

  const [aiAnalysisState, setAiAnalysisState] = useState<'idle' | 'analyzing' | 'complete'>('idle');

  useEffect(() => {
    if (currentStep.route === '/invoices/new') {
      if (currentStep.id === 20) setAiAnalysisState('analyzing');
      if (currentStep.id === 21) setAiAnalysisState('complete');
    }
  }, [currentStep]);

  const PipelineView = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
          <p className="text-gray-500 mt-1">Manage vendor payments and client billing.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50">
            <UploadCloud size={16} /> Upload Invoices
          </button>
          <button
            onClick={() => navigate('/invoices/new')}
            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg shadow-sm"
          >
            <Plus size={16} /> Create Invoice
          </button>
        </div>
      </div>

      <div className="bg-brand-50 border border-brand-100 rounded-xl p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
            <LinkIcon size={18} />
          </div>
          <div>
            <h4 className="font-bold text-brand-900 text-sm">Vendor Upload Link</h4>
            <p className="text-xs text-brand-700">Share this link with your vendors to submit invoices directly.</p>
          </div>
        </div>
        <button className="text-sm font-semibold bg-white border border-brand-200 text-brand-700 px-3 py-1.5 rounded-lg">
          Copy Link
        </button>
      </div>

      <div id="invoices-pipeline" className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <h3 className="font-bold text-gray-900 mb-1">Settled</h3>
          <p className="text-sm text-gray-500 mb-4">{data.invoices.settled.length} invoices</p>
          <div className="text-3xl font-bold text-gray-900">2</div>
          <button onClick={() => navigate('/invoices/settled')} className="text-brand-600 text-sm font-medium mt-4 flex items-center hover:underline">View list <ChevronRight size={14} /></button>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-emerald-200 p-5 ring-1 ring-emerald-50">
          <h3 className="font-bold text-emerald-900 mb-1">Cleared for Payment</h3>
          <p className="text-sm text-emerald-600 mb-4">{data.invoices.cleared.length} invoices</p>
          <div className="text-3xl font-bold text-emerald-700">1</div>
          <button onClick={() => navigate('/invoices/pay')} className="text-emerald-700 text-sm font-medium mt-4 flex items-center hover:underline">Pay now <ChevronRight size={14} /></button>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-red-200 p-5 ring-1 ring-red-50">
          <h3 className="font-bold text-red-900 mb-1">Not Yet Cleared</h3>
          <p className="text-sm text-red-600 mb-4">{data.invoices.notCleared.length} invoices</p>
          <div className="text-3xl font-bold text-red-700">2</div>
          <button onClick={() => navigate('/invoices/review')} className="text-red-700 text-sm font-medium mt-4 flex items-center hover:underline">Review errors <ChevronRight size={14} /></button>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <h3 className="font-bold text-gray-900 mb-1">Incoming Payments</h3>
          <p className="text-sm text-gray-500 mb-4">0 invoices</p>
          <div className="text-3xl font-bold text-gray-900">0</div>
        </div>
      </div>
    </div>
  );

  const ReviewView = () => (
    <div className="flex flex-col h-full">
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate('/invoices')}>Invoices</span>
        <ChevronRight size={14} />
        <span className="font-medium text-gray-900">Not Yet Cleared</span>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        <div className="w-1/3 bg-white rounded-xl border border-gray-200 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-900">Review Queue</h3>
          </div>
          <div id="not-cleared-queue" className="flex-1 overflow-y-auto">
            {data.invoices.notCleared.map((inv: any, idx: number) => (
              <div key={inv.id} className={`p-4 border-b border-gray-100 cursor-pointer ${idx === 0 ? 'bg-red-50/50 border-l-2 border-l-red-500' : 'hover:bg-gray-50'}`}>
                <div className="flex justify-between mb-1">
                  <span className="font-bold text-gray-900">{inv.vendor}</span>
                  <span className="font-bold text-gray-900">₦{inv.amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
                  <span className="bg-gray-100 px-2 py-0.5 rounded">{inv.source}</span>
                  <span className="flex items-center gap-1 text-red-600 font-semibold"><AlertCircle size={12} /> {inv.errors.length} errors</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="invoice-errors-panel" className="flex-1 bg-white rounded-xl border border-gray-200 p-6 flex flex-col">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{data.invoices.notCleared[0].vendor}</h2>
              <p className="text-sm text-gray-500 mt-1">Invoice • Apr 16, 2026</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 uppercase font-semibold">Total Due</p>
              <p className="text-2xl font-bold text-gray-900">₦{data.invoices.notCleared[0].amount.toFixed(2)}</p>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-xl p-5 mb-8">
            <div className="flex items-center gap-2 text-red-800 font-bold mb-4">
              <AlertCircle size={20} /> Cannot Clear for Payment
            </div>
            <ul className="space-y-3">
              {data.invoices.notCleared[0].errors.map((err: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-sm text-red-700">
                  <span className="mt-0.5">•</span>
                  <span><strong>{err}:</strong> Required for automated settlement and tax compliance.</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto pt-6 border-t border-gray-100 flex gap-3">
            <button className="flex-1 py-2.5 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50">Reject Invoice</button>
            <button className="flex-1 py-2.5 bg-brand-600 text-white font-medium rounded-lg opacity-50 cursor-not-allowed">Clear for Payment</button>
          </div>
        </div>
      </div>
    </div>
  );

  const PayView = () => (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Pay Vendor Invoice</h1>

      <div id="pay-cleared-invoice" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{data.invoices.cleared[0].vendor}</h2>
            <p className="text-sm text-gray-500 mt-1">Invoice cleared on Apr 18, 2026</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-1 flex items-center justify-end gap-1"><CheckCircle2 size={12} /> Cleared</p>
            <h3 className="text-3xl font-bold text-gray-900">₦1,535,348.84</h3>
          </div>
        </div>

        <div className="grid grid-cols-2">
          <div className="p-8 border-r border-gray-100">
            <h4 className="font-bold text-sm text-gray-900 uppercase tracking-wider mb-6">Payment Details</h4>

            <div className="space-y-4 mb-8">
              <div>
                <p className="text-xs text-gray-500 mb-1">Bank Name</p>
                <p className="font-medium">Access Bank</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Account Number</p>
                <p className="font-medium font-mono tracking-wide">0123456789</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Account Name</p>
                <p className="font-medium">{data.invoices.cleared[0].vendor}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Payment Reference <span className="text-red-500">*</span></p>
                <input type="text" value="TXS-510834" readOnly className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm font-mono mt-1" />
              </div>
            </div>

            <h4 className="font-bold text-sm text-gray-900 uppercase tracking-wider mb-4">Pay From</h4>
            <select className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-brand-500 focus:border-brand-500">
              <option>GTBank (₦4,250,000.00)</option>
              <option>Kuda Bank (₦1,150,000.00)</option>
            </select>
          </div>

          <div className="p-8 bg-gray-50">
            <h4 className="font-bold text-sm text-gray-900 uppercase tracking-wider mb-6">Tax Breakdown</h4>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <div>
                  <p className="font-medium text-gray-900">Gross Invoice Amount</p>
                </div>
                <p className="font-medium text-gray-900">₦1,535,348.84</p>
              </div>

              <div className="flex justify-between items-center text-emerald-700">
                <div>
                  <p className="font-medium flex items-center gap-1">VAT Withheld (7.5%) <CheckCircle2 size={14} /></p>
                </div>
                <p className="font-medium">-₦105,348.84</p>
              </div>

              <div className="flex justify-between items-center text-emerald-700 pb-4 border-b border-gray-200">
                <div>
                  <p className="font-medium flex items-center gap-1">WHT Withheld (5%) <CheckCircle2 size={14} /></p>
                </div>
                <p className="font-medium">-₦60,000.00</p>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div>
                  <p className="font-bold text-gray-900">Net Payable to Vendor</p>
                  <p className="text-xs text-gray-500">Tax amounts held in ledger for remittance.</p>
                </div>
                <p className="text-xl font-bold text-gray-900">₦1,370,000.00</p>
              </div>
            </div>

            <button className="w-full py-4 mt-8 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-md transition-all">
              Confirm Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const CreateView = () => (
    <div className="flex flex-col h-full bg-gray-100 -m-8 p-8 relative">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Create Invoice</h1>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-300 bg-white text-gray-700 font-medium rounded-lg">Save Draft</button>
          <button className="px-4 py-2 bg-brand-600 text-white font-medium rounded-lg">Issue Invoice</button>
        </div>
      </div>

      <div className="flex gap-8 flex-1 min-h-0">
        <div className="w-1/2 overflow-y-auto space-y-6 pb-20">
          <div id="create-invoice-details" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Client Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Client Name" defaultValue="Medical Supplies Ltd" className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm" />
              <input type="text" placeholder="TIN" defaultValue="98765432-0001" className="px-3 py-2 border border-gray-200 rounded-lg text-sm" />
              <input type="email" placeholder="Email" defaultValue="billing@medsupplies.com" className="px-3 py-2 border border-gray-200 rounded-lg text-sm" />
            </div>
          </div>

          <div id="invoice-line-items" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Line Items</h3>

            <div className="space-y-3">
              <div className="flex gap-3">
                <input type="text" value="Dell Inspiron Laptop" readOnly={aiAnalysisState !== 'idle'} className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50" />
                <input type="number" value="1" readOnly className="w-20 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50" />
                <input type="text" value="2,000,000" readOnly className="w-32 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 text-right" />
              </div>
              <div className="flex gap-3 relative">
                <input type="text" value="Braille Device" readOnly={aiAnalysisState !== 'idle'} className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50" />
                <input type="number" value="2" readOnly className="w-20 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50" />
                <input type="text" value="200,000" readOnly className="w-32 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 text-right" />
              </div>
            </div>

            <button className="mt-4 text-brand-600 text-sm font-medium flex items-center gap-1"><Plus size={14} /> Add Item</button>

            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
              <button
                id="compute-tax-btn"
                disabled={aiAnalysisState !== 'idle'}
                className={`px-6 py-2.5 rounded-lg font-medium shadow-sm transition-all flex items-center gap-2 ${aiAnalysisState === 'idle' ? 'bg-brand-600 text-white hover:bg-brand-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
              >
                {aiAnalysisState === 'analyzing' ? (
                  <><span className="w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></span> Analyzing...</>
                ) : aiAnalysisState === 'complete' ? (
                  <><CheckCircle2 size={16} /> Tax Computed</>
                ) : (
                  'Compute Tax'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Live Preview Pane */}
        <div className="w-1/2 flex justify-center bg-gray-200/50 rounded-xl p-8 overflow-y-auto">
          <div className="w-full max-w-[600px] bg-white shadow-lg h-max p-10 font-serif">
            <div className="flex justify-between border-b pb-8 mb-8">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 tracking-tight">INVOICE</h1>
                <p className="text-sm text-gray-500 mt-2">INV-2026-0423</p>
              </div>
              <div className="text-right">
                <h2 className="font-bold text-gray-900">{data.user.businessName}</h2>
                <p className="text-sm text-gray-500 mt-1">TIN: {data.user.tin}</p>
                <p className="text-sm text-gray-500 mt-1">Lagos, Nigeria</p>
              </div>
            </div>

            {aiAnalysisState === 'complete' && (
              <div className="mb-12">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-gray-600 border-y">
                    <tr>
                      <th className="py-2 text-left w-1/2">Description</th>
                      <th className="py-2 text-right">Qty</th>
                      <th className="py-2 text-right">Price</th>
                      <th className="py-2 text-right">Tax Applied</th>
                      <th className="py-2 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3">Dell Inspiron Laptop</td>
                      <td className="py-3 text-right">1</td>
                      <td className="py-3 text-right">2,000,000</td>
                      <td className="py-3 text-right text-xs"><span className="bg-gray-100 px-1 rounded">VAT 7.5%</span></td>
                      <td className="py-3 text-right">2,150,000</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3">Braille Device</td>
                      <td className="py-3 text-right">2</td>
                      <td className="py-3 text-right">200,000</td>
                      <td className="py-3 text-right text-xs"><span className="bg-blue-50 text-blue-700 px-1 rounded">ZERO-RATED</span></td>
                      <td className="py-3 text-right">400,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {aiAnalysisState === 'complete' && (
          <div id="ai-analysis-modal" className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-gray-900/40" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white rounded-2xl p-8 max-w-md shadow-2xl text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="text-xl font-bold mb-2">Tax Treatment Applied!</h2>
              <p className="text-gray-500 text-sm mb-6">The AI has analyzed your line items against NTA 2025. "Braille Device" was identified as medical/educational and classified as Zero-Rated for VAT.</p>
              <button onClick={() => setAiAnalysisState('idle')} className="w-full py-3 bg-brand-600 text-white rounded-xl font-medium">Got it, review changes</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );

  const ArchiveView = () => (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate('/invoices')}>Invoices</span>
        <ChevronRight size={14} />
        <span className="font-medium text-gray-900">Archive</span>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-8">Issued & Received</h1>

      <div id="invoice-folders" className="flex gap-4 mb-10">
        {['February 2026', 'March 2026', 'April 2026'].map(folder => (
          <div key={folder} className="w-48 bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-all group">
            <Folder size={48} className="text-brand-300 group-hover:text-brand-500 transition-colors mb-3" fill="currentColor" />
            <span className="font-medium text-gray-900 text-sm">{folder}</span>
          </div>
        ))}
      </div>

      <div id="invoice-pdf-grid">
        <h3 className="font-bold text-gray-900 mb-4">April 2026 Documents</h3>
        <div className="grid grid-cols-4 gap-6">
          {[1, 2].map(i => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[1/1.4] bg-gray-100 border-b border-gray-200 flex items-center justify-center text-gray-400">
                <FileText size={48} strokeWidth={1} />
              </div>
              <div className="p-4 flex justify-between items-center">
                <div>
                  <p className="font-medium text-sm text-gray-900 truncate w-32">INV-20260423-{i}9F</p>
                  <p className="text-xs text-gray-500">PDF Document</p>
                </div>
                <button className="text-brand-600 hover:bg-brand-50 p-2 rounded-full"><Download size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );


  // Router logic for Invoices sub-views
  if (path === '/invoices/review') return <ReviewView />;
  if (path === '/invoices/pay') return <PayView />;
  if (path === '/invoices/new') return <CreateView />;
  if (path === '/invoices/archive' || path === '/invoices/folders') return <ArchiveView />;
  if (path === '/invoices/settled') return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settled Invoices</h1>
      <div id="settled-invoices-list" className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Vendor/Client</th>
              <th className="px-6 py-4">Source</th>
              <th className="px-6 py-4">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.invoices.settled.map((inv: any) => (
              <tr key={inv.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">{inv.date}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{inv.vendor}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded font-semibold ${inv.source === 'PLATFORM' ? 'bg-brand-50 text-brand-700' : 'bg-blue-50 text-blue-700'}`}>
                    {inv.source}
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-gray-900">₦{inv.amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return <PipelineView />;
};

export default Invoices;
