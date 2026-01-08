
import React from 'react';
import { SALARY_MATRIX } from '../constants';
// Added DollarSign to imports
import { ShieldAlert, ShieldCheck, DollarSign } from 'lucide-react';

const SalaryMatrix: React.FC = () => {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Compensation & PF Grading</h2>
        <p className="text-slate-500">Group-wide wage framework and compliance allocation</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs uppercase font-bold text-slate-500 tracking-wider">Designation</th>
              <th className="px-6 py-4 text-xs uppercase font-bold text-slate-500 tracking-wider text-center">Grade</th>
              <th className="px-6 py-4 text-xs uppercase font-bold text-slate-500 tracking-wider">Wage Basis</th>
              <th className="px-6 py-4 text-xs uppercase font-bold text-slate-500 tracking-wider">Compliance (PF)</th>
              <th className="px-6 py-4 text-xs uppercase font-bold text-slate-500 tracking-wider">Payroll Hub</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {SALARY_MATRIX.map((role, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <span className="font-black text-sm text-slate-800 uppercase tracking-tight">{role.designation}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-block px-3 py-1 rounded-lg text-xs font-black ${
                    role.grade.startsWith('G1') || role.grade.startsWith('G2') ? 'bg-slate-900 text-white' :
                    'bg-slate-100 text-slate-800'
                  }`}>
                    {role.grade}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-tighter border ${
                    role.salaryType === 'Monthly' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                  }`}>
                    {role.salaryType}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className={`flex items-center gap-2 text-xs font-bold ${role.pfEligible ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {role.pfEligible ? <ShieldCheck size={14} /> : <ShieldAlert size={14} className="opacity-40" />}
                    <span>{role.pfEligible ? 'PF Verified' : 'No PF (Wage Force)'}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{role.payrollSource}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-6 bg-slate-900 rounded-3xl text-white flex items-center justify-between shadow-2xl">
         <div className="flex items-center gap-4">
           {/* Fixed: DollarSign is now correctly imported and used */}
           <div className="p-3 bg-white/10 rounded-2xl"><DollarSign size={24} /></div>
           <div>
             <h4 className="font-black uppercase tracking-tight">Audit Note on Wage Force</h4>
             <p className="text-xs text-slate-400 font-bold italic">"Weekly wage and auxiliary staff are excluded from statutory PF lists. Managed via KAS non-compliance pool."</p>
           </div>
         </div>
         <div className="px-6 py-2 bg-blue-600 rounded-xl font-black text-xs uppercase tracking-widest">Standardized V2.0</div>
      </div>
    </div>
  );
};

export default SalaryMatrix;
