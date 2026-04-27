import React from 'react';
import { Sparkles, History, Search } from 'lucide-react';

const Assistant: React.FC = () => {
  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-bold text-gray-900">Your Chats</h2>
          <button className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center hover:bg-brand-100">
            <Plus size={16} />
          </button>
        </div>
        <div className="p-4">
          <div className="relative mb-4">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search chats..." className="w-full pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-brand-500" />
          </div>
          
          <div className="space-y-1">
            <div className="px-3 py-2 bg-brand-50 text-brand-700 rounded-lg text-sm font-medium cursor-pointer flex items-center gap-2">
              <History size={14} /> Nigeria digital asset taxation
            </div>
            <div className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm font-medium cursor-pointer flex items-center gap-2">
              <History size={14} /> WHT on technical services
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-gray-50 relative">
        <div className="flex-1 overflow-y-auto p-8 space-y-6 pb-32">
          
          {/* User Message */}
          <div className="flex justify-end">
            <div className="bg-brand-600 text-white px-5 py-3 rounded-2xl rounded-tr-sm max-w-lg shadow-sm">
              <p className="text-sm leading-relaxed">How does the Nigeria Tax Act 2025 impact digital asset transactions?</p>
            </div>
          </div>

          {/* AI Response */}
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 px-5 py-4 rounded-2xl rounded-tl-sm max-w-2xl shadow-sm">
              <div className="flex items-center gap-2 mb-3 text-brand-600 font-bold text-sm">
                <Sparkles size={16} /> TaxStreem AI
              </div>
              <div className="prose prose-sm prose-brand max-w-none text-gray-700">
                <p>The Nigeria Tax Act (NTA) 2025 introduces several key provisions concerning digital assets. Here is a structured breakdown:</p>
                
                <h4 className="font-bold text-gray-900 mt-4 mb-2">1. Capital Gains Tax (CGT)</h4>
                <p>Digital assets are now explicitly defined as chargeable assets. Any gain from the disposal of digital assets is subject to a <strong>10% Capital Gains Tax</strong> (NTA 2025, Section 3A).</p>
                
                <h4 className="font-bold text-gray-900 mt-4 mb-2">2. Value Added Tax (VAT)</h4>
                <p>The supply of digital assets or the facilitation of digital asset trading via an exchange is treated as a supply of intangible property. This is subject to the standard <strong>7.5% VAT</strong>.</p>

                <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded text-xs border border-blue-100 flex gap-2">
                  <strong className="shrink-0">Sources:</strong> 
                  <span className="truncate">FIRS Circular 2025/02, Nigeria Tax Act 2025 (Sec 3A, 42)</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div id="chat-interface" className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent">
          <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-lg p-2 flex items-center">
            <input 
              id="chat-input"
              type="text" 
              placeholder="Ask TaxStreem anything about the Nigeria Tax Act 2025..." 
              className="flex-1 px-4 py-3 outline-none text-sm bg-transparent"
            />
            <div className="flex items-center gap-2 px-2">
              <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">0 sources</span>
              <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">0 events</span>
              <button className="w-10 h-10 bg-brand-600 text-white rounded-xl flex items-center justify-center shadow-md hover:bg-brand-700 ml-2 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.01 21L23 12L2.01 3L2 10L17 12L2 14L2.01 21Z" fill="currentColor"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Fix missing Plus icon import for Assistant by locally defining it or importing it properly
import { Plus } from 'lucide-react';

export default Assistant;
