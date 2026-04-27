import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowRightLeft, FileText, Users, Calculator, MessageSquare, Settings, HelpCircle, Package } from 'lucide-react';
import { useData } from '../../context/DataContext';

const Sidebar: React.FC = () => {
  const { data } = useData();

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Transactions', icon: ArrowRightLeft, path: '/transactions' },
    { label: 'Integrations', icon: Package, path: '/integrations' },
    { label: 'Invoices', icon: FileText, path: '/invoices' },
    { label: 'Vendors', icon: Users, path: '/vendors' },
    { label: 'Taxes', icon: Calculator, path: '/taxes' },
    { label: 'AI Assistant', icon: MessageSquare, path: '/assistant' },
    { label: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-gray-100 flex items-center gap-3">
        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
          T
        </div>
        <span className="font-bold text-xl tracking-tight text-gray-900">TaxStreem</span>
      </div>
      
      <div className="p-4">
        <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 mb-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-semibold text-sm">
            {data.user.businessName.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-gray-900 truncate" title={data.user.businessName}>
              {data.user.businessName}
            </p>
            <p className="text-xs text-gray-500">Workspace</p>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${
                  isActive 
                    ? 'bg-brand-50 text-brand-700' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-gray-100 space-y-1">
        <NavLink 
          to="/support"
          className={({ isActive }) => 
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${
              isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-50'
            }`
          }
        >
          <HelpCircle size={18} />
          Help & Support
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
