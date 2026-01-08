
import React from 'react';
import { ChevronDown, ArrowRight, Users, ShieldCheck, Landmark, Factory, User, Briefcase, Settings } from 'lucide-react';

const OrgChart: React.FC = () => {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">SRM Group Master Structure</h2>
        <p className="text-slate-500 font-medium">Integrated Corporate, Factory & Branch Hierarchy</p>
      </div>

      <div className="flex flex-col items-center">
        {/* Top Level: MD */}
        <div className="relative mb-12">
          <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-2xl w-80 text-center ring-8 ring-slate-100 border-b-4 border-blue-500">
            <p className="text-[10px] uppercase tracking-[0.2em] font-black opacity-50 mb-2">Group Level Authority</p>
            <h3 className="text-2xl font-bold">Managing Director</h3>
            <div className="mt-3 flex justify-center gap-1">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <div className="w-2 h-2 rounded-full bg-blue-400"></div>
              <div className="w-2 h-2 rounded-full bg-blue-300"></div>
            </div>
          </div>
          <div className="absolute left-1/2 -bottom-12 w-0.5 h-12 bg-slate-200"></div>
        </div>

        {/* Level 2: CXO Offices */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full mb-16">
          {/* CEO */}
          <CXOBox title="Group CEO" subtitle="Business Strategy" color="blue" roles={['Business Development', 'Expansion Planning']} />
          
          {/* COO */}
          <CXOBox title="Group COO" subtitle="Operations & Production" color="emerald" roles={['Factory Head', 'Cluster Operations', 'Quality Control']} />
          
          {/* CFO */}
          <CXOBox title="Group CFO" subtitle="Finance & Risk" color="amber" roles={['Finance Manager', 'Central Cash Office', 'Internal Audit']} />
          
          {/* CHRO - Detailed view as requested */}
          <CXOBox title="Group CHRO" subtitle="Human Capital" color="purple" roles={['HR Manager', 'HR Assistant', 'Payroll (KAS)', 'Compliance Officer']} isHighlighted />
          
          {/* CMO */}
          <CXOBox title="Group CMO" subtitle="Brand & Marketing" color="pink" roles={['Marketing Manager', 'Creative/Design Pro', 'Digital Marketing']} />
        </div>

        {/* Level 3: Regional & Factory Integrated View */}
        <div className="w-full bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-8 md:p-12">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Factory Column */}
            <div className="flex-1 space-y-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-100">
                  <Factory size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">Production Hub</h4>
                  <p className="text-sm text-slate-500 italic">Veerappanpalayam, Erode</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 font-bold text-slate-800 text-center">
                  Factory Head (Reports to COO)
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <RoleItem label="Sweet Supervisor" color="blue" />
                  <RoleItem label="Karam Supervisor" color="blue" />
                  <RoleItem label="Bakery Master" color="blue" />
                  <RoleItem label="Boiler Operator" color="slate" />
                  <RoleItem label="Maintenance Lead" color="slate" />
                  <RoleItem label="Cattle Team" color="emerald" />
                </div>
              </div>
            </div>

            {/* Branch / Cluster Column */}
            <div className="flex-[1.5] space-y-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-emerald-600 rounded-2xl text-white shadow-lg shadow-emerald-100">
                  <Landmark size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">Retail Hierarchy</h4>
                  <p className="text-sm text-slate-500 italic">Erode | Tirupur | Namakkal | Salem</p>
                </div>
              </div>

              <div className="bg-emerald-50 rounded-3xl p-8 border border-emerald-100">
                <div className="flex flex-col items-center space-y-6">
                  <div className="bg-emerald-600 text-white px-8 py-3 rounded-full shadow-lg font-bold">
                    Cluster Operations Manager
                  </div>
                  <ChevronDown className="text-emerald-300" />
                  <div className="bg-white border-2 border-emerald-200 px-8 py-3 rounded-xl shadow-sm font-bold text-emerald-900">
                    Branch Manager
                  </div>
                  <div className="w-full h-px bg-emerald-200 relative">
                    <div className="absolute left-1/2 -top-3 translate-x-1/2"></div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                    <BranchRoleItem label="Billing (T1/T2)" />
                    <BranchRoleItem label="In-Store Prod" />
                    <BranchRoleItem label="Housekeeping" />
                    <BranchRoleItem label="Security" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Special Units */}
        <div className="mt-12 w-full grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-amber-50 border-2 border-amber-200 p-6 rounded-2xl flex items-center gap-6">
              <div className="bg-amber-100 p-4 rounded-xl text-amber-700">
                <Landmark size={32} />
              </div>
              <div>
                <h4 className="font-bold text-amber-900">Municipal Colony Cash Office</h4>
                <p className="text-sm text-amber-700">Central Cash Management & Advance Approvals</p>
                <p className="text-xs text-amber-600 mt-1 font-bold">REPORTS TO: GROUP CFO</p>
              </div>
           </div>
           <div className="bg-purple-50 border-2 border-purple-200 p-6 rounded-2xl flex items-center gap-6">
              <div className="bg-purple-100 p-4 rounded-xl text-purple-700">
                <ShieldCheck size={32} />
              </div>
              <div>
                <h4 className="font-bold text-purple-900">KAS Trust Payroll Center</h4>
                <p className="text-sm text-purple-700">Unified Compliance & PF Administration</p>
                <p className="text-xs text-purple-600 mt-1 font-bold">REPORTS TO: GROUP CHRO</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const CXOBox: React.FC<{ title: string, subtitle: string, color: string, roles: string[], isHighlighted?: boolean }> = ({ title, subtitle, color, roles, isHighlighted }) => {
  const colorMap: Record<string, string> = {
    blue: 'border-blue-200 text-blue-600 bg-blue-50',
    emerald: 'border-emerald-200 text-emerald-600 bg-emerald-50',
    amber: 'border-amber-200 text-amber-600 bg-amber-50',
    purple: 'border-purple-200 text-purple-600 bg-purple-50',
    pink: 'border-pink-200 text-pink-600 bg-pink-50',
  };

  return (
    <div className={`p-5 rounded-2xl border-2 transition-all hover:shadow-xl group ${colorMap[color]} ${isHighlighted ? 'ring-4 ring-offset-2 ring-purple-100' : ''}`}>
      <div className="flex items-center gap-2 mb-3">
        <Briefcase size={16} />
        <h4 className="font-black text-sm uppercase tracking-wider">{title}</h4>
      </div>
      <p className="text-xs font-medium opacity-70 mb-4">{subtitle}</p>
      <div className="space-y-1.5 border-t border-slate-200/50 pt-4">
        {roles.map(role => (
          <div key={role} className="flex items-center gap-2 text-[10px] font-bold text-slate-700">
            <div className={`w-1 h-1 rounded-full ${isHighlighted ? 'bg-purple-500' : 'bg-slate-400'}`}></div>
            {role}
          </div>
        ))}
      </div>
    </div>
  );
};

const RoleItem: React.FC<{ label: string, color: 'blue' | 'slate' | 'emerald' }> = ({ label, color }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-800',
    slate: 'bg-slate-100 text-slate-800',
    emerald: 'bg-emerald-100 text-emerald-800'
  };
  return (
    <div className={`${colorClasses[color]} px-3 py-2 rounded-lg text-xs font-bold text-center border border-white/50 shadow-sm`}>
      {label}
    </div>
  );
};

const BranchRoleItem: React.FC<{ label: string }> = ({ label }) => (
  <div className="bg-white p-3 rounded-lg text-[10px] font-bold text-slate-600 border border-emerald-100 text-center shadow-sm">
    {label}
    <div className="mt-1 pt-1 border-t border-slate-50 text-[8px] text-emerald-500 uppercase">Reports to BM</div>
  </div>
);

export default OrgChart;
