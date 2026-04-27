import React from 'react';
import { useData } from '../context/DataContext';
import { Plus, Search, Edit2, FileText } from 'lucide-react';

const Vendors: React.FC = () => {
  const { data } = useData();

  return (
    <div className="p-8 h-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vendors</h1>
          <p className="text-gray-500 mt-1">Vendor profiles automatically created from invoices.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-brand-50 text-brand-700 hover:bg-brand-100 font-medium rounded-lg transition-colors">
          <Plus size={16} /> Add Vendor
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search vendors by name, TIN or email..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
        </div>

        <table id="vendor-list-table" className="w-full text-left">
          <thead className="bg-white border-b border-gray-200 text-xs uppercase font-semibold text-gray-500">
            <tr>
              <th className="px-6 py-4">Vendor Details</th>
              <th className="px-6 py-4">TIN</th>
              <th className="px-6 py-4">Contact</th>
              <th className="px-6 py-4 text-center">Invoices</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.vendors.map((vendor: any, i: number) => (
              <tr key={i} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm">
                      {vendor.name.charAt(0)}
                    </div>
                    <span className="font-bold text-gray-900">{vendor.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="font-mono text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                    {vendor.tin}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{vendor.email}</td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold">
                    <FileText size={12} /> {vendor.invoicesCount}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-brand-600 transition-colors p-2 rounded-lg hover:bg-brand-50">
                    <Edit2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Vendors;
