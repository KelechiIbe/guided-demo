import React from 'react';
import { useNavigate } from 'react-router-dom';

const Support: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8 h-full bg-gray-50 flex items-center justify-center">
      <div id="help-form" className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-gray-100 p-8 relative">
        <button 
          onClick={() => navigate('/dashboard')}
          className="absolute top-8 right-8 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          Back to dashboard
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">Contact Support</h1>
        <p className="text-gray-500 mb-8">We're here to help. Send us a message and we'll respond within 24 hours.</p>

        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" defaultValue="Kelechi Sunday" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" defaultValue="kelechi@taxstreem.com" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none">
              <option>Tax Classification Error</option>
              <option>Bank Sync Issue</option>
              <option>Billing Question</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input type="text" placeholder="Briefly describe your issue" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea rows={5} placeholder="Provide details here..." className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
          </div>

          <div className="flex gap-4 pt-4 border-t border-gray-100">
            <button type="button" className="px-6 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50">Reset</button>
            <button type="button" className="px-6 py-2 bg-brand-600 text-white font-medium rounded-lg hover:bg-brand-700 shadow-sm flex-1">Send Message</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Support;
