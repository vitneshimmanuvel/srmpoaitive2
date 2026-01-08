
import React, { useState } from 'react';
import { BRANCHES } from '../constants';
import { Factory, Landmark, Truck, UserCircle, MapPinned, Users, User, ArrowDown, ShieldCheck, ClipboardList, TrendingUp, ChevronRight, Zap, Beef, Cpu, Settings, PlaneTakeoff } from 'lucide-react';

const BranchMiniOrg: React.FC = () => {
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0]); // Default Veerappanpalayam Factory

  const standardRoles = [
    { title: 'In-Store Production', icon: Factory, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Billing (T1/T2)', icon: ClipboardList, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Housekeeping Staff', icon: Users, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Security Guard', icon: ShieldCheck, color: 'text-slate-600', bg: 'bg-slate-50' },
  ];

  const factorySpecificRoles = [
    { title: 'Sweet Maker (SWG)', icon: Zap, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Karam Operator (SAG)', icon: Cpu, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Cattle Feed Care', icon: Beef, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Boiler / MNC Tech', icon: Settings, color: 'text-slate-600', bg: 'bg-slate-50' },
  ];

  const mobilityRoles = [
     { title: 'Inter-Unit Specialist', icon: PlaneTakeoff, color: 'text-purple-600', bg: 'bg-purple-50' },
     { title: 'Cluster Support', icon: UserCircle, color: 'text-purple-600', bg: 'bg-purple-50' }
  ];

  const currentRoles = selectedBranch.id === 'FAC01' ? [...factorySpecificRoles, ...mobilityRoles] : standardRoles;

  return (
    <div className="flex flex-col xl:flex-row gap-8">
      {/* Branch Selection Sidebar */}
      <div className="w-full xl:w-72 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden shrink-0">
        <div className="p-5 bg-slate-900 text-white">
          <h3 className="font-black text-sm uppercase tracking-widest">Unit Selector</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Select Branch or Factory</p>
        </div>
        <div className="h-[550px] overflow-y-auto custom-scrollbar">
          {BRANCHES.map(branch => (
            <button
              key={branch.id}
              onClick={() => setSelectedBranch(branch)}
              className={`w-full text-left p-4 hover:bg-slate-50 transition-all border-b border-slate-100 flex items-center justify-between group ${
                selectedBranch.id === branch.id ? 'bg-blue-50/50 border-l-4 border-l-blue-600' : ''
              }`}
            >
              <div>
                <div className={`font-bold text-sm ${selectedBranch.id === branch.id ? 'text-blue-700' : 'text-slate-700'}`}>{branch.name}</div>
                <div className="text-[10px] font-black text-slate-400 uppercase mt-0.5">{branch.cluster} Hub</div>
              </div>
              <ChevronRight size={14} className={`transition-transform ${selectedBranch.id === branch.id ? 'text-blue-600 translate-x-1' : 'text-slate-300'}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Main Org Display */}
      <div className="flex-1 space-y-8">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-10"></div>
          
          <div className="flex justify-between items-start mb-12 border-b border-slate-100 pb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="px-3 py-1 bg-blue-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest">{selectedBranch.id === 'FAC01' ? 'Production Center' : 'Retail Branch'}</div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">{selectedBranch.name}</h2>
              </div>
              <p className="text-sm font-bold text-slate-500 flex items-center gap-2">
                <MapPinned size={16} className="text-blue-500" />
                {selectedBranch.cluster} Operations Hub • {selectedBranch.district}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-black text-slate-400 block mb-2 uppercase tracking-widest">Ownership</span>
              <span className="text-sm font-black text-blue-700 bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100 shadow-sm inline-block italic">
                {selectedBranch.registeredCompany}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center py-4">
            {/* Cluster */}
            <div className="bg-emerald-900 text-white px-10 py-5 rounded-3xl shadow-2xl flex items-center gap-4 border-b-8 border-emerald-700 hover:scale-105 transition-transform cursor-default">
              <div className="p-2 bg-white/10 rounded-xl"><TrendingUp size={24} className="text-emerald-400" /></div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Regional Command</p>
                <h4 className="font-black text-lg tracking-tight uppercase">Cluster Operations Lead</h4>
              </div>
            </div>

            <div className="h-14 w-1 bg-gradient-to-b from-emerald-700 to-blue-400"></div>

            {/* Branch Head */}
            <div className="relative">
              <div className="bg-blue-600 text-white p-8 rounded-[2rem] shadow-2xl w-80 text-center z-10 border-b-8 border-blue-800 hover:scale-105 transition-transform cursor-default group">
                <h4 className="font-black text-xl mb-1 uppercase tracking-tight">{selectedBranch.id === 'FAC01' ? 'Plant Manager' : 'Branch Manager'}</h4>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Final Unit Authority</p>
              </div>
              <div className="h-12 w-1 bg-blue-400 mx-auto"></div>
              <div className="h-px w-full max-w-[80%] bg-blue-200 mx-auto"></div>
            </div>

            {/* Internal Team */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 w-full">
              {currentRoles.map((role, idx) => (
                <div key={idx} className="relative bg-slate-50 border-2 border-slate-100 rounded-3xl p-6 flex flex-col items-center text-center hover:bg-white hover:shadow-2xl hover:border-blue-200 hover:-translate-y-2 transition-all group">
                  <div className={`${role.bg} ${role.color} p-5 rounded-2xl mb-4 shadow-sm group-hover:scale-110 transition-transform`}>
                    <role.icon size={28} />
                  </div>
                  <h5 className="font-black text-slate-800 text-xs mb-2 uppercase tracking-tight">{role.title}</h5>
                  <div className="flex items-center justify-center gap-1.5 py-1 px-3 bg-blue-50 rounded-full mt-2">
                     <ArrowDown size={12} className="text-blue-400" />
                     <p className="text-[9px] text-blue-700 font-black uppercase tracking-tighter">Report to Head</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Context Card */}
        <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-xl">
                 <ShieldCheck size={32} />
              </div>
              <div>
                 <h4 className="font-black text-xl text-slate-900 tracking-tight uppercase">Wage Compliance Status</h4>
                 <p className="text-sm font-bold text-slate-500 italic">
                   Payroll handled via {selectedBranch.payrollSource}. Staff allocated under Wage Pool.
                 </p>
              </div>
            </div>
            <div className="flex gap-4">
               <div className="bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">PF Status</p>
                  <p className={`text-xs font-black uppercase tracking-widest ${selectedBranch.id === 'FAC01' ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {selectedBranch.id === 'FAC01' ? 'Mixed Pool' : 'Compliance Verified'}
                  </p>
               </div>
               <div className="bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Audit Link</p>
                  <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Master-KAS</p>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BranchMiniOrg;
