import React from 'react';

const Settings: React.FC = () => {
  return (
    <div className="flex h-[calc(100vh-64px)]">
      <div className="w-64 bg-gray-50 border-r border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Settings</h2>
        <nav className="space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
            Security settings
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
            Account management
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-brand-700 bg-brand-50 rounded-lg">
            Notification settings
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
            My BI Reports
          </button>
        </nav>
      </div>

      <div className="flex-1 p-8 overflow-y-auto bg-white">
        <div id="security-settings" className="max-w-2xl">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">Notification Settings</h1>
          
          <div className="space-y-6">
            {[
              'New Device Login',
              'Alerts for password changes',
              'Alerts for 2FA',
              'Alerts for log-out on all devices'
            ].map((setting, i) => (
              <div key={i} className="flex items-start justify-between pb-6 border-b border-gray-100">
                <div>
                  <h3 className="font-bold text-gray-900">{setting}</h3>
                  <p className="text-sm text-gray-500 mt-1">This will add an extra layer of security to your account.</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-brand-500 appearance-none cursor-pointer translate-x-6 transition-transform" />
                  <label className="toggle-label block overflow-hidden h-6 rounded-full bg-brand-500 cursor-pointer"></label>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
