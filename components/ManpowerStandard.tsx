
import React from 'react';
import { MANPOWER_STANDARDS } from '../constants';
import { Users2, TrendingUp, Info } from 'lucide-react';

const ManpowerStandard: React.FC = () => {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Branch Manpower Standards</h2>
        <p className="text-slate-500">Standardizing workforce deployment across the group</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {MANPOWER_STANDARDS.map((std) => (
          <div key={std.size} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className={`p-4 ${
              std.size === 'Small' ? 'bg-slate-50' : 
              std.size === 'Medium' ? 'bg-blue-50' : 
              'bg-blue-600 text-white'
            }`}>
              <h3 className="text-lg font-bold">{std.size} Branch</h3>
              <p className="text-xs opacity-75">Ideal deployment</p>
            </div>
            <div className="p-6">
              <ul className="space-y-3">
                {Object.entries(std.roles).map(([role, count]) => (
                  <li key={role} className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                    <span className="text-slate-600 font-medium">
                      {role === 'BM' ? 'Branch Manager' : 
                       role === 'Sweet' ? 'Sweet Production' : 
                       role === 'Karam' ? 'Karam Unit' : 
                       role === 'Bakery' ? 'Bakery Unit' : 
                       role === 'Billing' ? 'Billing Executives' : 
                       role === 'Packing' ? 'Packing Staff' : 
                       role === 'HK' ? 'Housekeeping' : 'Security'}
                    </span>
                    <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-full">{count}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center font-bold">
                <span className="text-slate-500">Total Manpower</span>
                <span className="text-blue-600 text-xl">
                  {Object.values(std.roles).reduce((a, b) => a + b, 0)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex items-start gap-4">
        <div className="bg-emerald-200 p-2 rounded-lg text-emerald-700">
          <Info size={24} />
        </div>
        <div>
          <h4 className="font-bold text-emerald-900">Standard Operating Policy</h4>
          <p className="text-sm text-emerald-800 mt-1">
            Manpower standards are calculated based on average daily footfall and production volume. 
            Any deviation of more than 10% requires written approval from the Group COO. 
            Seasonal employees can be hired additionally during festivals with HR authorization.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ManpowerStandard;
