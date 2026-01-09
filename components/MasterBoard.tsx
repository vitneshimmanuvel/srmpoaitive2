
import React from 'react';
import { 
  ArrowRight, 
  Factory, 
  User, 
  Briefcase, 
  Landmark, 
  ShieldCheck, 
  Users, 
  CreditCard, 
  Scale, 
  Zap, 
  DollarSign, 
  Building2, 
  FileText, 
  Clock, 
  BriefcaseBusiness, 
  CheckCircle2, 
  Users2, 
  StickyNote, 
  CalendarDays, 
  Timer, 
  Settings, 
  Truck,
  Heart,
  Beef,
  Cpu,
  PlaneTakeoff,
  UserCheck
} from 'lucide-react';
import { BRANCHES, SALARY_MATRIX, MANPOWER_STANDARDS, APPROVAL_MATRIX, COMPANIES, POLICY_NOTES } from '../constants';
import BranchMiniOrg from './BranchMiniOrg';

const MasterBoard: React.FC = () => {
  return (
    <div className="p-12 min-w-[1600px] space-y-24">
      {/* SECTION 0: LEGAL ENTITY & PAN FRAMEWORK */}
      <div className="flex flex-col items-center">
        <div className="mb-8 text-center">
           <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-20 bg-slate-300"></div>
              <h4 className="text-sm font-black text-slate-400 uppercase tracking-[0.4em]">Group Legal & PAN Framework</h4>
              <div className="h-px w-20 bg-slate-300"></div>
           </div>
           <div className="flex flex-wrap justify-center gap-6 max-w-[1400px]">
              <LegalEntityCard title="SRM Sweets" type="OWN" pan="PAN: AWRPXXXX1" color="blue" />
              <LegalEntityCard title="SRM Sweets & Cakes" type="OWN" pan="PAN: AWRPXXXX2" color="blue" />
              <LegalEntityCard title="SRM Sweets & Cakes" type="OWN" pan="PAN: AWRPXXXX3" color="blue" />
              <LegalEntityCard title="KAS (Kotanasammy & Co)" type="TRUST" pan="PAN: AWRPXXXX4" color="purple" isPayrollHub />
              <LegalEntityCard title="PPM / KPM" type="JV" pan="PAN: AWRPXXXX5" color="emerald" />
              <LegalEntityCard title="Salem / Rasipuram" type="JV" pan="PAN: AWRPXXXX6" color="emerald" />
           </div>
        </div>

        <div className="relative h-20 w-full max-w-[1200px]">
           <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
           <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-slate-300 border-l-2 border-dashed border-slate-200"></div>
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-400 border-4 border-white"></div>
        </div>

        {/* SECTION 1: TOP CORPORATE TIER */}
        <div className="relative group cursor-pointer mt-4">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-slate-900 text-white p-10 rounded-2xl shadow-2xl w-[400px] text-center border-b-8 border-blue-600">
            <div className="flex justify-center mb-4">
               <div className="p-3 bg-white/10 rounded-full"><Briefcase size={32} className="text-blue-400" /></div>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-black text-blue-400 mb-2">Group Apex Authority</p>
            <h3 className="text-3xl font-black">Managing Director</h3>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
               <span className="px-3 py-1 bg-white/5 rounded text-[10px] font-bold border border-white/10">Large Advance Final Approval</span>
               <span className="px-3 py-1 bg-white/5 rounded text-[10px] font-bold border border-white/10">Appointment Authority</span>
            </div>
          </div>
          <div className="absolute left-1/2 -bottom-16 w-1 h-16 bg-gradient-to-b from-slate-900 to-slate-200"></div>
        </div>

        {/* CXO LEVEL */}
        <div className="grid grid-cols-5 gap-8 mt-16 w-full max-w-[1500px]">
          <CXODepartment title="Group CEO" sub="Enterprise Growth" color="blue" team={[{ role: 'Expansion Head', desc: 'Franchise/New Units' }, { role: 'Marketing Strategy', desc: 'Brand Positioning' }]} />
          <CXODepartment title="Group COO" sub="Operations & Quality" color="emerald" team={[{ role: 'Factory Head', desc: 'Plant Management' }, { role: 'Cluster Specialist Team', desc: 'Inter-Unit Support Force' }]} />
          <CXODepartment title="Group CFO" sub="Capital & Audit" color="amber" team={[{ role: 'Finance Manager', desc: 'Group Consolidation' }, { role: 'Central Cash Controller', desc: 'Municipal Colony Office' }]} hasCashOffice />
          <CXODepartment title="Group CHRO" sub="Human Capital" color="purple" team={[{ role: 'HR Manager', desc: 'Recruitment & Policy' }, { role: 'Payroll Lead', desc: 'KAS Compliance (PF/ESI)' }]} isKASHub isExplodedHR />
          <CXODepartment title="Group CMO" sub="Design & IT" color="pink" team={[{ role: 'Design Pro Dept', desc: 'Retail Aesthetics' }, { role: 'IT Support Team', desc: 'ERP & Infrastructure' }]} />
        </div>
      </div>

      {/* SECTION 1.5: MANAGEMENT POLICY & COMPLIANCE BOARD */}
      <div className="bg-white rounded-[3rem] p-12 text-slate-900 shadow-2xl relative overflow-hidden border border-slate-200">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-blue-600 rounded-2xl">
            <StickyNote size={32} className="text-white" />
          </div>
          <div>
            <h4 className="text-3xl font-black uppercase tracking-tight">Group Management Policies</h4>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">Mandatory Compliance Notes</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
           {/* Leaves & Permissions */}
           <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-8">
              <div className="flex items-center gap-3 mb-6">
                <CalendarDays className="text-blue-600" />
                <h5 className="font-black text-lg tracking-tight uppercase">Leave & Presence</h5>
              </div>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Monthly Entitlement</p>
                  <p className="text-xl font-bold text-slate-900">{POLICY_NOTES.leave.monthly_allowance}</p>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-600 font-bold bg-blue-50 p-3 rounded-xl">
                   <Timer size={16} className="text-blue-600" />
                   <span>{POLICY_NOTES.leave.permissions}</span>
                </div>
                <div className="flex items-start gap-3 text-[10px] text-slate-500 font-bold">
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1 shrink-0"></div>
                   <p>Application: {POLICY_NOTES.leave.cut_off}. Approval required via Supervisor  BM.</p>
                </div>
              </div>
           </div>

           {/* Advances */}
           <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-8">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="text-amber-600" />
                <h5 className="font-black text-lg tracking-tight uppercase">Staff Advances</h5>
              </div>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tiered Approval</p>
                  <p className="text-sm font-bold text-slate-900">{POLICY_NOTES.advance.limits}</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
                   <p className="text-[10px] font-black text-amber-700 uppercase tracking-widest mb-2">Central Disbursement</p>
                   <p className="text-xs font-bold text-amber-800 italic leading-relaxed">{POLICY_NOTES.advance.payout}</p>
                </div>
                <p className="text-[9px] text-slate-400 font-bold uppercase">{POLICY_NOTES.advance.notes}</p>
              </div>
           </div>

           {/* Payroll Categories */}
           <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-8">
              <div className="flex items-center gap-3 mb-6">
                <Scale className="text-purple-600" />
                <h5 className="font-black text-lg tracking-tight uppercase">Wage & PF Framework</h5>
              </div>
              <div className="space-y-3">
                <CategoryLabel icon={UserCheck} title="PF Salaried" desc="Monthly & Inter-Unit Specialist staff only." color="purple" />
                <CategoryLabel icon={Users} title="Non-PF Wage Force" desc="Weekly Helpers & Part-time (Auxiliary) Support." color="slate" />
                <CategoryLabel icon={PlaneTakeoff} title="Mobility Taskforce" desc="Employees traveling across units (PF Covered)." color="blue" />
                <div className="mt-4 p-3 bg-purple-100 border border-purple-200 rounded-xl text-[10px] font-bold text-purple-900 italic">
                   "Weekly wage staff are paid via non-PF muster roll. Core KAS list only includes monthly staff."
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* SECTION 2: OPERATIONAL UNIT EXPLORATION (FACTORY & BRANCH) */}
      <div className="space-y-16">
        <div className="flex items-center gap-6 mb-4">
          <div className="h-px flex-1 bg-slate-200"></div>
          <h4 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <BriefcaseBusiness size={32} className="text-blue-600" />
            Operational Hubs
          </h4>
          <div className="h-px flex-1 bg-slate-200"></div>
        </div>

        <div className="grid grid-cols-3 gap-12 items-start">
          {/* FACTORY HIERARCHY */}
          <div className="bg-white rounded-[2.5rem] border-2 border-slate-200 shadow-xl overflow-hidden self-stretch hover:border-blue-300 transition-colors">
            <div className="bg-slate-900 p-8 text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-lg">
                  <Factory size={32} className="text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-black uppercase tracking-tight">Main Factory (Hub)</h4>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Veerappanpalayam, Erode</p>
                </div>
              </div>
            </div>
            <div className="p-8 space-y-6">
              <div className="bg-blue-600 p-5 rounded-2xl text-center shadow-lg relative overflow-hidden">
                <p className="text-white font-black text-lg">Factory Head (Plant Head)</p>
                <p className="text-[10px] font-bold text-white/70 mt-1 uppercase tracking-widest">Reporting to COO</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <ProductionCard title="Sweet Production" sub="Supervisor + SWG Workers" icon={Zap} />
                <ProductionCard title="Karam Production" sub="Supervisor + SAG Workers" icon={Cpu} />
                <ProductionCard title="Bakery Section" sub="Master Baker + Helpers" icon={Briefcase} />
                <ProductionCard title="Dairy & Cattle" sub="Cattle Feed Attendants" icon={Beef} />
                <ProductionCard title="MNC / Electrical" icon={Settings} sub="Boiler & MNC Team" />
                <ProductionCard title="Fleet & Logistics" icon={Truck} sub="Drivers Pool" />
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-[10px] font-bold text-slate-500 leading-relaxed text-center">
                Total Factory Deployment: 45 Core | 22 Auxiliary Support
              </div>
            </div>
          </div>

          {/* INTERACTIVE BRANCH NAVIGATOR */}
          <div className="col-span-2 space-y-8">
             <div className="bg-slate-50 border-2 border-slate-200 rounded-[3rem] p-10 shadow-inner">
                <BranchMiniOrg />
             </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: DECISION & COMPENSATION FRAMEWORKS */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-12">
        {/* Authority Flow */}
        <div className="xl:col-span-2 bg-white border-2 border-slate-200 rounded-[3rem] p-10 shadow-xl flex flex-col">
          <div className="flex items-center gap-3 mb-8">
              <ShieldCheck size={28} className="text-indigo-600" />
              <h5 className="font-black text-slate-900 uppercase tracking-widest text-lg">--Approval Hierarchy</h5>
          </div>
          <div className="flex-1 space-y-5 overflow-auto max-h-[600px] pr-4 custom-scrollbar">
            {APPROVAL_MATRIX.map((a, i) => (
              <div key={i} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:shadow-md transition-all group">
                <div className="w-10 h-10 rounded-xl bg-indigo-900 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-lg group-hover:bg-indigo-700 transition-colors">{i+1}</div>
                <div className="flex-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] mb-1">{a.process}</p>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <span className="bg-white px-2 py-1 rounded border border-slate-200">{a.initiator}</span>
                      <ArrowRight size={14} className="text-indigo-300" />
                      <span className="bg-white px-2 py-1 rounded border border-slate-200">{a.l1}</span>
                      <ArrowRight size={14} className="text-indigo-300" />
                      <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded border border-indigo-200">{a.final}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compensation Matrix */}
        <div className="xl:col-span-3 bg-white border-4 border-slate-900 rounded-[3rem] p-12 shadow-2xl">
          <div className="flex items-center justify-between mb-12">
              <div>
                <h4 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
                    <DollarSign size={32} className="text-emerald-600" />
                    Salary Grades & PF Status
                </h4>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-2">Unified Group Framework</p>
              </div>
              <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest">Master Grades</div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-2">
              <div className="grid grid-cols-4 bg-slate-900 p-3 rounded-xl text-[9px] font-black uppercase text-slate-400 tracking-widest">
                <div>Designation</div>
                <div>Grade</div>
                <div>Cycle</div>
                <div className="text-right">PF Stat</div>
              </div>
              <div className="max-h-[450px] overflow-auto custom-scrollbar pr-2">
                {SALARY_MATRIX.map((s, i) => (
                  <div key={i} className="grid grid-cols-4 p-3 border-b border-slate-100 items-center hover:bg-slate-50 transition-all rounded-xl">
                    <div className="font-bold text-slate-800 text-xs truncate pr-4">{s.designation}</div>
                    <div className="font-black text-blue-600 text-sm">{s.grade}</div>
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">{s.salaryType}</div>
                    <div className="text-right">
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-tighter ${s.pfEligible ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                        {s.pfEligible ? 'PF Covered' : 'No PF'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h5 className="font-black text-slate-900 uppercase tracking-widest text-xs border-b border-slate-200 pb-2">Operational Guidelines</h5>
              <div className="space-y-4">
                 <NoteBox title="Recruitment" text="Hiring must involve HR Sourcing + COO interview before MD final appointment." />
                 <NoteBox title="Advance Control" text="CFO approves standard amounts; MD approves large advances (>5k)." />
                 <NoteBox title="Presence" text="2 permissions/month max. Each max 1hr. Validated via time-office records." />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-components

const CategoryLabel: React.FC<{ icon: any, title: string, desc: string, color: string }> = ({ icon: Icon, title, desc, color }) => (
  <div className="flex items-start gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
    <div className={`p-2 rounded-xl bg-${color}-50 text-${color}-600`}>
       <Icon size={18} />
    </div>
    <div>
      <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{title}</p>
      <p className="text-[10px] text-slate-500 font-medium leading-tight mt-1">{desc}</p>
    </div>
  </div>
);

const LegalEntityCard: React.FC<{ title: string, type: string, pan: string, color: string, isPayrollHub?: boolean }> = ({ title, type, pan, color, isPayrollHub }) => (
  <div className={`p-5 rounded-3xl border-2 shadow-lg w-64 ${color === 'blue' ? 'border-blue-100 bg-white text-blue-900' : color === 'emerald' ? 'border-emerald-100 bg-emerald-50 text-emerald-900' : 'border-purple-100 bg-purple-50 text-purple-900'}`}>
     <div className="flex justify-between items-start mb-3">
        <Building2 size={20} className="opacity-40" />
        <span className="text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest bg-white/50">{type}</span>
     </div>
     <h5 className="font-black text-sm tracking-tight mb-1">{title}</h5>
     <div className="text-[9px] font-bold opacity-60 mb-4 bg-black/5 p-1.5 rounded-lg w-fit">{pan}</div>
     {isPayrollHub && <div className="text-[8px] font-black text-purple-600 bg-purple-100 px-3 py-1.5 rounded-xl text-center">CENTRAL PAYROLL HUB</div>}
  </div>
);

const CXODepartment: React.FC<{ title: string, sub: string, color: string, team: any[], isKASHub?: boolean, hasCashOffice?: boolean, isExplodedHR?: boolean }> = ({ title, sub, color, team, isKASHub, hasCashOffice, isExplodedHR }) => (
  <div className={`p-6 rounded-[2rem] border-2 flex flex-col h-full relative group ${color === 'blue' ? 'border-blue-100 bg-blue-50/50' : color === 'emerald' ? 'border-emerald-100 bg-emerald-50/50' : color === 'amber' ? 'border-amber-100 bg-amber-50/50' : color === 'purple' ? 'border-purple-100 bg-purple-50/50' : 'border-pink-100 bg-pink-50/50'}`}>
    <div className="flex items-center gap-3 mb-2">
       <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-lg ${color === 'blue' ? 'bg-blue-600' : color === 'emerald' ? 'bg-emerald-600' : color === 'amber' ? 'bg-amber-600' : color === 'purple' ? 'bg-purple-600' : 'bg-pink-600'}`}>
          <Briefcase size={16} />
       </div>
       <h4 className="font-black text-xs tracking-tight uppercase">{title}</h4>
    </div>
    <p className="text-[9px] font-bold text-slate-400 mb-6 uppercase tracking-widest">{sub}</p>
    <div className="space-y-3 mt-auto mb-4">
       {team.map(member => (
         <div key={member.role} className="flex items-start gap-2 bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
            <User size={12} className="text-slate-300 mt-1 shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-900 leading-tight uppercase">{member.role}</span>
              <span className="text-[8px] font-bold text-slate-400">{member.desc}</span>
            </div>
         </div>
       ))}
    </div>
    {hasCashOffice && <div className="mt-auto bg-amber-600 text-white p-4 rounded-2xl shadow-xl"><p className="text-[10px] font-black uppercase tracking-widest mb-1">Central Cashier</p><p className="text-xs font-bold leading-tight">Municipal Colony Office Hub</p></div>}
    {isKASHub && <div className="mt-auto bg-purple-900 text-white p-4 rounded-2xl shadow-xl"><p className="text-[10px] font-black uppercase tracking-widest mb-1">KAS Trust Center</p><p className="text-xs font-bold leading-tight">Master Wage & PF Database</p></div>}
  </div>
);

const ProductionCard: React.FC<{ title: string, sub: string, icon: any }> = ({ title, sub, icon: Icon }) => (
  <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-lg transition-all border-b-4 border-blue-100 flex flex-col hover:-translate-y-1">
     <div className="flex items-center gap-2 mb-2">
        <Icon size={14} className="text-blue-500" />
        <h5 className="font-black text-slate-900 text-[10px] tracking-tight uppercase">{title}</h5>
     </div>
     <div className="flex items-center gap-2 text-[8px] font-black text-slate-400 uppercase tracking-tighter mt-auto bg-slate-50 px-2 py-1 rounded">
        <Users size={12} />
        {sub}
     </div>
  </div>
);

const NoteBox: React.FC<{ title: string, text: string }> = ({ title, text }) => (
  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
    <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-1">{title}</p>
    <p className="text-[10px] text-slate-500 font-bold leading-relaxed">{text}</p>
  </div>
);

export default MasterBoard;
