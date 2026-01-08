
import React from 'react';
import { 
  Building2, 
  MapPin, 
  Users, 
  Wallet, 
  ArrowUpRight, 
  Factory,
  Store,
  Briefcase
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { COMPANIES, BRANCHES, HRMS_MOCK_DATA } from '../constants';

const DashboardHome: React.FC = () => {
  const stats = [
    { label: 'Registered Entities', value: COMPANIES.length, icon: Building2, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Operational Branches', value: BRANCHES.length, icon: Store, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Employees', value: 842, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Active Clusters', value: 5, icon: MapPin, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  const clusterData = [
    { name: 'Erode', branches: 6 },
    { name: 'Tirupur', branches: 4 },
    { name: 'Namakkal', branches: 2 },
    { name: 'Salem', branches: 1 },
    { name: 'Gobi', branches: 1 },
  ];

  const COLORS = ['#2563eb', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'];

  return (
    <div className="p-6 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">SRM Group Executive Overview</h2>
        <p className="text-slate-500">Global operational and organizational metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
              <div className="flex items-center gap-1 mt-2 text-emerald-600 text-xs font-bold">
                <ArrowUpRight size={14} />
                <span>+2.4% vs LY</span>
              </div>
            </div>
            <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-slate-800">Branch Distribution by Cluster</h4>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Growth View</div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={clusterData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="branches" radius={[6, 6, 0, 0]}>
                  {clusterData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Factory size={20} />
              </div>
              <h4 className="font-bold">Primary Hub Info</h4>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">Main Factory</p>
                <p className="text-sm font-semibold">Veerappanpalayam, Erode</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">Central Cash Office</p>
                <p className="text-sm font-semibold text-amber-400">Municipal Colony, Erode</p>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <p className="text-xs text-slate-400 leading-relaxed italic">
                  "KAS Trust acts as the master labor pool for 14 branches, ensuring compliant and centralized wage management."
                </p>
              </div>
            </div>
          </div>
          <button className="w-full mt-8 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-all border border-slate-700">
            View Factory Metrics
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-50">
          <h4 className="font-bold text-slate-800">Critical Company Units (PAN Wise)</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-x divide-y md:divide-y-0 divide-slate-100">
          {COMPANIES.slice(0, 6).map((co, i) => (
            <div key={i} className="p-6 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                  {i+1}
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">{co}</p>
                  <p className="text-xs text-slate-400">Active Entity</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
