
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Bot, User, Loader2, Sparkles, X } from 'lucide-react';
// Fixed: Removed non-existent GROUP_INFO import
import { BRANCHES, SALARY_MATRIX } from '../constants';

interface GeminiAssistantProps {
  onClose?: () => void;
}

const GeminiAssistant: React.FC<GeminiAssistantProps> = ({ onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "SRM Group Intelligence Active. I am aware of our 14 branches, 5 PAN entities, and the G1-G8 grading system. How can I assist with organizational queries today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      // Fixed: Initialized GoogleGenAI strictly following named parameters and process.env guidelines.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: userMessage,
        config: {
          systemInstruction: `
            You are "SRM Group Intel", a highly professional corporate AI.
            
            Knowledge Parameters:
            - MD: Top Level.
            - CXOs: CEO (Growth), COO (Ops), CFO (Finance), CHRO (People), CMO (Design/IT).
            - Special Hubs: Municipal Colony (Cash Office/CFO), KAS Trust (Payroll Hub/CHRO).
            - Main Factory: Veerappanpalayam.
            - Role Segments: Sweet Maker, Karam Operator, Master Baker, Cattle Care, Drivers, Billing (T1/T2), HK, Security.
            - Grading: G1 to G8.
            - Structure: MD -> CXO -> Factory/Cluster -> Branch -> Staff.

            Style:
            - Sharp, executive, data-driven.
            - Use terms like "Hierarchical Flow", "Statutory Compliance", "Unit Authority".
          `,
          temperature: 0.5,
        }
      });

      const aiResponse = response.text || "Operational error. Data retrieval failed.";
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Link severed. Check API configuration." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl border-2 border-slate-900 flex flex-col h-full overflow-hidden">
      <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-900/50">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="font-black text-sm tracking-widest uppercase">SRM Group Intel</h3>
            <p className="text-[8px] text-blue-400 font-bold uppercase tracking-[0.2em]">Authorized Management Access</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={20} className="text-slate-400" />
          </button>
        )}
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 custom-scrollbar"
      >
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm border ${
                m.role === 'user' ? 'bg-blue-600 text-white border-blue-700' : 'bg-white border-slate-200 text-slate-700'
              }`}>
                {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl shadow-sm text-xs font-medium leading-relaxed ${
                m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
              }`}>
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-md animate-pulse">
                <Loader2 className="animate-spin text-blue-600" size={16} />
              </div>
              <div className="p-3 bg-white text-slate-400 text-[10px] font-bold uppercase italic rounded-2xl rounded-tl-none border border-slate-100 flex items-center gap-2 tracking-widest">
                Accessing Master Records...
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-5 bg-white border-t-2 border-slate-100">
        <div className="flex gap-2 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Query Group Structure..."
            className="flex-1 px-4 py-4 bg-slate-100 border-none rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 text-xs font-bold"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="bg-slate-900 text-white px-5 py-4 rounded-2xl hover:bg-black transition-all disabled:opacity-50 shadow-xl flex items-center justify-center"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[8px] text-slate-400 mt-3 text-center font-black uppercase tracking-widest">
          SRM Secure Matrix Interface v2.0
        </p>
      </div>
    </div>
  );
};

export default GeminiAssistant;
