
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MasterBoard from './components/MasterBoard';
import GeminiAssistant from './components/GeminiAssistant';
import { Bell, Search, Settings, MessageSquare, Info } from 'lucide-react';

const App: React.FC = () => {
  const [showAssistant, setShowAssistant] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Updated Sidebar for Single Page View */}
      <div className="w-20 lg:w-64 bg-slate-900 h-screen text-slate-300 flex flex-col fixed left-0 top-0 z-50">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold text-white tracking-tight hidden lg:block">SRM Group</h1>
          <div className="w-8 h-8 bg-blue-600 rounded-lg lg:hidden flex items-center justify-center font-bold text-white">S</div>
          <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-semibold hidden lg:block">Master Hub</p>
        </div>
        
        <nav className="flex-1 mt-6 px-4 space-y-4">
          <div className="bg-blue-600 text-white p-3 rounded-xl flex items-center gap-3 shadow-lg cursor-default">
            <div className="shrink-0"><Settings size={20} /></div>
            <span className="font-bold text-sm hidden lg:block">Master Org Board</span>
          </div>
          
          <button 
            onClick={() => setShowAssistant(!showAssistant)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${showAssistant ? 'bg-slate-800 text-white' : 'hover:bg-slate-800'}`}
          >
            <div className="shrink-0"><MessageSquare size={20} /></div>
            <span className="font-medium text-sm hidden lg:block">AI Assistant</span>
          </button>
        </nav>

        <div className="p-6 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-white shrink-0">
              MD
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-semibold text-white">Managing Director</p>
              <p className="text-[10px] text-slate-500">Super Admin</p>
            </div>
          </div>
        </div>
      </div>
      
      <main className="flex-1 ml-20 lg:ml-64 min-w-0 flex flex-col h-screen overflow-hidden">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">SRM Group Organizational Matrix</h2>
            <div className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded uppercase">Live System</div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
              <Info size={14} className="text-blue-500" />
              <span>Scroll or drag to explore the complete hierarchy</span>
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <button className="p-2 text-slate-400 hover:text-slate-600"><Bell size={20} /></button>
            <div className="w-8 h-8 rounded-full bg-slate-200"></div>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-slate-50 relative custom-scrollbar">
          <MasterBoard />
          
          {/* Draggable/Floating AI Assistant */}
          {showAssistant && (
            <div className="fixed bottom-6 right-6 w-[450px] h-[600px] z-[100] animate-in slide-in-from-bottom-10 fade-in duration-300">
              <GeminiAssistant onClose={() => setShowAssistant(false)} />
            </div>
          )}
        </div>

        <footer className="py-3 px-8 border-t border-slate-200 bg-white text-slate-400 text-[10px] flex justify-between items-center shrink-0 font-medium">
          <p>© 2025 SRM Group of Companies. Registered PAN Units: 5 | Total Units: 14</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Own Branches</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-purple-500"></div> KAS Trust</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Cash Approvals</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
