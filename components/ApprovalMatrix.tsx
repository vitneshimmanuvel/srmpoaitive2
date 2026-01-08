
import React from 'react';
import { APPROVAL_MATRIX } from '../constants';
import { ShieldCheck, ArrowRight } from 'lucide-react';

const ApprovalMatrix: React.FC = () => {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Approval Authority Matrix</h2>
        <p className="text-slate-500">Delegation of power and decision-making flow</p>
      </div>

      <div className="space-y-6">
        {APPROVAL_MATRIX.map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <ShieldCheck className="text-blue-600" size={20} />
                {item.process}
              </h3>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase">Standard Flow</span>
            </div>
            <div className="p-6">
              <div className="flex flex-col md:flex-row items-center gap-4 text-center">
                <div className="flex-1 bg-slate-50 border border-slate-100 p-3 rounded-lg">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Initiated by</p>
                  <p className="font-semibold text-slate-700">{item.initiator}</p>
                </div>
                <ArrowRight className="text-slate-300 hidden md:block" />
                <div className="flex-1 bg-blue-50 border border-blue-100 p-3 rounded-lg">
                  <p className="text-[10px] text-blue-400 uppercase font-bold mb-1">L1 Review</p>
                  <p className="font-semibold text-blue-700">{item.l1}</p>
                </div>
                <ArrowRight className="text-slate-300 hidden md:block" />
                <div className="flex-1 bg-indigo-50 border border-indigo-100 p-3 rounded-lg">
                  <p className="text-[10px] text-indigo-400 uppercase font-bold mb-1">L2 Verify</p>
                  <p className="font-semibold text-indigo-700">{item.l2}</p>
                </div>
                <ArrowRight className="text-slate-300 hidden md:block" />
                <div className="flex-1 bg-emerald-900 text-white p-3 rounded-lg shadow-md ring-4 ring-emerald-50">
                  <p className="text-[10px] text-emerald-300 uppercase font-bold mb-1">Final Approval</p>
                  <p className="font-semibold">{item.final}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-6 bg-slate-900 text-slate-400 rounded-xl text-sm italic text-center">
        "No financial disbursement shall occur without a fully digitally signed or physical voucher approved by the designated Final Authority."
      </div>
    </div>
  );
};

export default ApprovalMatrix;
