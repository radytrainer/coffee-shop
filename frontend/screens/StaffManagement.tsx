
import React, { useState } from 'react';
import { MOCK_STAFF } from '../constants';
import { GoogleGenAI } from "@google/genai";

interface StaffManagementProps {
  onBack: () => void;
}

const StaffManagement: React.FC<StaffManagementProps> = ({ onBack }) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const getTeamInsights = async () => {
    setIsAnalyzing(true);
    setAiInsight(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Analyze this coffee shop team performance: ${JSON.stringify(MOCK_STAFF)}. 
      Identify the top performer, one person who needs training, and provide a smart tip for shift scheduling based on their avgPrepTime. 
      Keep it professional, encouraging, and brief. Use bullet points.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setAiInsight(response.text || "Your team is doing great! Keep up the good work.");
    } catch (error) {
      console.error(error);
      setAiInsight("Unable to connect to the HR network. Please review performance manually.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background-light">
      {/* Sidebar */}
      <aside className="w-64 border-r border-forest-500/10 bg-white flex flex-col h-full shrink-0">
        <div className="p-6 flex items-center gap-3 border-b border-forest-100">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-forest-900 shadow-sm shadow-primary/20">
            <span className="material-symbols-outlined font-bold">coffee</span>
          </div>
          <div>
            <h1 className="text-sm font-bold text-forest-900 leading-tight">Prey Lang Coffee</h1>
            <p className="text-xs font-medium text-forest-500">POS Admin Panel</p>
          </div>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
          <button onClick={onBack} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-forest-700 hover:bg-forest-100 font-medium transition-colors w-full text-left">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm">Dashboard</span>
          </button>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-forest-900 font-semibold cursor-default">
            <span className="material-symbols-outlined">badge</span>
            <span className="text-sm">Staff Management</span>
          </div>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-forest-700 hover:bg-forest-100 font-medium transition-colors" href="#">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="text-sm">Inventory</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-forest-100 bg-white flex items-center justify-between px-8 shrink-0">
          <h2 className="text-lg font-bold text-forest-900">Team Roster & Performance</h2>
          <div className="flex items-center gap-4">
            <button 
              onClick={getTeamInsights}
              disabled={isAnalyzing}
              className="flex items-center gap-2 px-4 py-2 bg-forest-dark text-primary rounded-lg font-bold text-sm shadow-lg shadow-forest-dark/10 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-lg">auto_awesome</span>
              {isAnalyzing ? 'Analyzing...' : 'Team Insights'}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-forest-900 rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
              <span className="material-symbols-outlined text-lg">person_add</span>
              Add Team Member
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {aiInsight && (
            <div className="p-6 rounded-2xl bg-white border-2 border-primary/20 shadow-xl shadow-primary/5 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-xl bg-forest-dark flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">psychology</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-forest-900">Gemini Productivity Report</h3>
                    <p className="text-[10px] text-forest-500 uppercase font-black tracking-widest">Team Optimization Plan</p>
                  </div>
                </div>
                <button onClick={() => setAiInsight(null)} className="text-forest-400 hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="bg-forest-soft rounded-xl p-5 border border-forest-soft/50 text-forest-dark font-medium leading-relaxed prose prose-sm max-w-none">
                {aiInsight.split('\n').map((line, i) => (
                  <p key={i} className="mb-1">{line}</p>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {MOCK_STAFF.map(staff => (
              <div key={staff.id} className="bg-white p-6 rounded-2xl border border-forest-100 shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img src={staff.image} alt={staff.name} className="size-16 rounded-2xl object-cover ring-4 ring-forest-soft group-hover:ring-primary/20 transition-all" />
                      <div className={`absolute -bottom-1 -right-1 size-5 rounded-full border-2 border-white ${
                        staff.status === 'Clocked In' ? 'bg-emerald-500' : staff.status === 'On Break' ? 'bg-amber-500' : 'bg-slate-400'
                      }`}></div>
                    </div>
                    <div>
                      <h3 className="font-bold text-forest-900 text-lg leading-none">{staff.name}</h3>
                      <p className="text-xs font-medium text-forest-500 mt-1">{staff.role}</p>
                      <span className={`inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                        staff.status === 'Clocked In' ? 'bg-emerald-100 text-emerald-700' : staff.status === 'On Break' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {staff.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center text-primary">
                      <span className="material-symbols-outlined text-sm fill-1">star</span>
                      <span className="text-xs font-black text-forest-900">{staff.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mt-6">
                  <div className="bg-forest-soft p-3 rounded-xl border border-forest-soft/50">
                    <p className="text-[10px] font-bold text-forest-500 uppercase tracking-widest mb-1">Orders Handled</p>
                    <p className="text-xl font-black text-forest-900">{staff.ordersHandled}</p>
                  </div>
                  <div className="bg-forest-soft p-3 rounded-xl border border-forest-soft/50">
                    <p className="text-[10px] font-bold text-forest-500 uppercase tracking-widest mb-1">Avg Prep Time</p>
                    <p className="text-xl font-black text-forest-900">{staff.avgPrepTime}</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-forest-soft flex gap-2">
                  <button className="flex-1 py-2 text-xs font-bold text-forest-700 bg-forest-soft rounded-lg hover:bg-forest-100 transition-colors">View Logs</button>
                  <button className="flex-1 py-2 text-xs font-bold text-forest-700 bg-forest-soft rounded-lg hover:bg-forest-100 transition-colors">Edit Shift</button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-forest-100 shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-forest-soft bg-forest-soft/30 flex items-center justify-between">
              <h3 className="font-bold text-forest-900">Current Shift Roster</h3>
              <div className="flex gap-4">
                <span className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                  <div className="size-2 rounded-full bg-emerald-500 animate-pulse"></div> 3 Clocked In
                </span>
                <span className="flex items-center gap-2 text-xs font-bold text-amber-600">
                  <div className="size-2 rounded-full bg-amber-500"></div> 1 On Break
                </span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-forest-soft/10 text-forest-400 text-[10px] font-black uppercase tracking-widest border-b border-forest-soft">
                    <th className="px-8 py-4">Name</th>
                    <th className="px-8 py-4">Role</th>
                    <th className="px-8 py-4">Efficiency</th>
                    <th className="px-8 py-4">Shift Duration</th>
                    <th className="px-8 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-soft">
                  {MOCK_STAFF.filter(s => s.status !== 'Clocked Out').map(staff => (
                    <tr key={staff.id} className="hover:bg-forest-soft/20 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <img src={staff.image} className="size-8 rounded-lg object-cover" />
                          <span className="font-bold text-sm text-forest-900">{staff.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm font-medium text-forest-500">{staff.role}</td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-1.5 bg-forest-soft rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: `${Math.random() * 40 + 60}%` }}></div>
                          </div>
                          <span className="text-[10px] font-black text-forest-900">High</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm font-bold text-forest-700">05h 22m</td>
                      <td className="px-8 py-5 text-right">
                        <button className="text-forest-400 hover:text-forest-900">
                          <span className="material-symbols-outlined text-lg">more_vert</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StaffManagement;
