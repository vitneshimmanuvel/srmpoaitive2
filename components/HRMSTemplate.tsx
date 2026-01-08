
import React, { useState } from 'react';
import { HRMS_MOCK_DATA } from '../constants';
import { Download, Search, Filter, ShieldCheck, ShieldAlert, Users, Landmark } from 'lucide-react';
import { EmployeeCategory } from '../types';

const HRMSTemplate: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'PF' | 'WAGE'>('ALL');

  const filteredData = HRMS_MOCK_DATA.filter(emp => {
    if (filter === 'PF') return emp.pfVerified;
    if (filter === 'WAGE') return !emp.pfVerified;
    return true;
  });

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">HRMS Master Database</h2>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Consolidated Group Records</p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => setFilter('ALL')} className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filter === 'ALL' ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}>All Staff</button>
           <button onClick={() => setFilter('PF')} className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filter === 'PF' ? 'bg-emerald-600 text-white shadow-lg' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}>PF Core</button>
           <button onClick={() => setFilter('WAGE')} className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filter === 'WAGE' ? 'bg-amber-600 text-white shadow-lg' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}>Wage Force</button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by Emp ID, Name, or Unit..." 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-blue-500/10 text-xs font-bold"
            />
          </div>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all">
            <Download size={16} />
            Export Audit Sheet
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-5 text-[10px] uppercase font-black text-slate-400 tracking-widest">Emp ID</th>
                <th className="px-6 py-5 text-[10px] uppercase font-black text-slate-400 tracking-widest">Full Name</th>
                <th className="px-6 py-5 text-[10px] uppercase font-black text-slate-400 tracking-widest">Category</th>
                <th className="px-6 py-5 text-[10px] uppercase font-black text-slate-400 tracking-widest">Unit Deployment</th>
                <th className="px-6 py-5 text-[10px] uppercase font-black text-slate-400 tracking-widest">PF Status</th>
                <th className="px-6 py-5 text-[10px] uppercase font-black text-slate-400 tracking-widest">Payroll Source</th>
                <th className="px-6 py-5 text-[10px] uppercase font-black text-slate-400 tracking-widest text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-black text-xs text-blue-600">{emp.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-black text-slate-800 text-sm uppercase tracking-tight">{emp.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{emp.designation}</p>
                  </td>
                  <td className="px-6 py-4">
                     <span className={`text-[9px] font-black px-2 py-1 rounded uppercase tracking-tighter ${
                       emp.category === EmployeeCategory.CLUSTER_SPEC ? 'bg-purple-100 text-purple-700' :
                       emp.category === EmployeeCategory.WEEKLY ? 'bg-amber-100 text-amber-700' :
                       'bg-blue-100 text-blue-700'
                     }`}>
                       {emp.category}
                     </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-bold text-slate-700">{emp.branch}</p>
                    <p className="text-[9px] text-slate-400 uppercase font-black">{emp.cluster} Hub</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${emp.pfVerified ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {emp.pfVerified ? <ShieldCheck size={14} /> : <ShieldAlert size={14} className="opacity-40" />}
                      <span>{emp.pfVerified ? 'Verified' : 'Non-Compliance'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">{emp.payroll}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-600 font-black uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mt-12">
         <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white flex items-center gap-6 shadow-2xl">
            <div className="p-4 bg-blue-600 rounded-3xl shadow-lg">
               <Users size={32} />
            </div>
            <div>
               <h4 className="font-black text-xl uppercase tracking-tight">Mobility Force Base</h4>
               <p className="text-xs text-slate-400 font-bold italic leading-relaxed">
                 Access data for specialists traveling across SRM units. These staff are managed under the Central Pool with specialized travel allowance.
               </p>
            </div>
         </div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 flex items-center gap-6 shadow-xl">
            <div className="p-4 bg-amber-500 rounded-3xl shadow-lg text-white">
               <Landmark size={32} />
            </div>
            <div>
               <h4 className="font-black text-xl text-slate-900 uppercase tracking-tight">Auxiliary Database</h4>
               <p className="text-xs text-slate-500 font-bold italic leading-relaxed">
                 Seperate registry for weekly wage and part-time staff. No PF contributions applied for this segment. Managed via Unit Wage Muster.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default HRMSTemplate;
