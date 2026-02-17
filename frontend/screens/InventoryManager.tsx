
import React, { useState } from 'react';
import { MOCK_INGREDIENTS } from '../constants';
import { GoogleGenAI } from "@google/genai";

interface InventoryManagerProps {
  onBack: () => void;
}

const InventoryManager: React.FC<InventoryManagerProps> = ({ onBack }) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const getSmartInsights = async () => {
    setIsAnalyzing(true);
    setAiInsight(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Analyze this coffee shop inventory data: ${JSON.stringify(MOCK_INGREDIENTS)}. 
      Provide a prioritized replenishment plan. 
      Specifically, identify the most critical items to buy today and suggest a quick optimization tip for stock management. 
      Format as a few concise bullet points.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setAiInsight(response.text || "Everything looks healthy. Keep brewing!");
    } catch (error) {
      console.error(error);
      setAiInsight("Unable to connect to the forest network. Please check stock manually.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 bg-white px-6 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 text-slate-900">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-black font-bold">coffee</span>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-tight">Prey Lang POS</h2>
          </div>
          <div className="hidden lg:flex items-center gap-6">
            <button onClick={onBack} className="text-slate-600 text-sm font-medium hover:text-primary transition-colors">Dashboard</button>
            <a className="text-primary text-sm font-bold border-b-2 border-primary pb-1" href="#">Inventory</a>
            <a className="text-slate-600 text-sm font-medium" href="#">Staff</a>
            <a className="text-slate-600 text-sm font-medium" href="#">Reports</a>
          </div>
        </div>
        <div className="flex flex-1 justify-end gap-4 items-center">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20" style={{ backgroundImage: "url('https://picsum.photos/seed/admin-inventory/40/40')" }}></div>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] mx-auto w-full p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
          <div>
            <nav className="flex text-xs font-medium text-slate-500 mb-2 gap-2">
              <span className="hover:text-primary cursor-pointer" onClick={onBack}>Admin</span>
              <span>/</span>
              <span className="text-slate-900">Inventory & Recipes</span>
            </nav>
            <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-900">Management Center</h1>
            <p className="text-slate-600 text-sm mt-1">Store #001 - Prey Lang Riverside</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={getSmartInsights}
              disabled={isAnalyzing}
              className="flex items-center gap-2 rounded-lg h-10 px-4 bg-forest-dark text-primary text-sm font-bold shadow-lg shadow-forest-dark/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
              {isAnalyzing ? 'Analyzing...' : 'Gemini Insights'}
            </button>
            <button className="flex items-center gap-2 rounded-lg h-10 px-4 bg-primary text-black text-sm font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
              <span className="material-symbols-outlined text-[18px]">add</span> New Ingredient
            </button>
          </div>
        </div>

        {aiInsight && (
          <div className="mb-8 p-6 rounded-2xl bg-white border border-primary/20 shadow-xl shadow-primary/5 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-8 rounded-lg bg-forest-dark flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-lg">psychology</span>
              </div>
              <h3 className="font-bold text-forest-dark">Gemini Stock Optimization Plan</h3>
              <button onClick={() => setAiInsight(null)} className="ml-auto text-slate-400 hover:text-red-500 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="prose prose-sm text-forest-muted font-medium max-w-none">
              <div className="bg-forest-soft rounded-xl p-4 border border-forest-soft">
                {aiInsight.split('\n').map((line, i) => (
                  <p key={i} className="mb-1">{line}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatBox label="Total Ingredients" value="58" color="text-emerald-500" icon="inventory_2" />
          <StatBox label="Low Stock Alerts" value="04" color="text-red-500" icon="notification_important" alert />
          <StatBox label="Active Recipes" value="32" color="text-slate-400" icon="menu_book" />
          <StatBox label="Stock Value" value="$1,240" color="text-slate-400" icon="receipt_long" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                <h2 className="font-bold text-slate-900 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">view_list</span> Current Stock Levels
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-[11px] font-black uppercase tracking-widest">
                      <th className="px-6 py-3">Ingredient</th>
                      <th className="px-6 py-3">Category</th>
                      <th className="px-6 py-3">Stock Level</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MOCK_INGREDIENTS.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200">
                              <span className="material-symbols-outlined text-amber-600">grain</span>
                            </div>
                            <div>
                              <p className="font-bold text-sm">{item.name}</p>
                              <p className="text-[11px] text-slate-500">SKU: {item.sku}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-medium px-2 py-1 rounded bg-slate-100 text-slate-600">{item.category}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1.5 min-w-[120px]">
                            <div className="flex justify-between text-[11px] font-bold">
                              <span className={item.stockLevel < item.minLevel ? 'text-red-500' : 'text-emerald-500'}>{item.stockLevel} {item.unit}</span>
                              <span className="text-slate-400">Min: {item.minLevel} {item.unit}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className={`h-full ${item.stockLevel < item.minLevel ? 'bg-red-500' : 'bg-primary'}`} style={{ width: `${Math.min((item.stockLevel / item.minLevel) * 50, 100)}%` }}></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.status === 'LOW STOCK' || item.status === 'URGENT' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="bg-primary hover:bg-primary/90 text-black px-3 py-1.5 rounded-lg text-xs font-bold transition-all">Update</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
               <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                  <h2 className="font-bold text-slate-900 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">menu_book</span> Active Recipe
                  </h2>
               </div>
               <div className="p-6">
                  <div className="relative rounded-xl overflow-hidden mb-6 aspect-video">
                    <img className="w-full h-full object-cover" src="https://picsum.photos/seed/vanilla-latte/300/200" alt="Recipe"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <p className="text-white font-bold text-xl">Iced Vanilla Latte</p>
                      <p className="text-white/70 text-xs">Best Seller</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <IngredientRow name="Arabica Beans" value="18 g" color="bg-primary" />
                    <IngredientRow name="Full Cream Milk" value="150 ml" color="bg-blue-400" />
                    <IngredientRow name="Vanilla Syrup" value="20 ml" color="bg-amber-400" />
                  </div>
                  <button className="w-full mt-6 bg-slate-900 text-white py-3 rounded-xl font-bold text-sm shadow-xl hover:scale-[1.01] transition-all">
                    Edit Recipe Formulation
                  </button>
               </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

const StatBox: React.FC<{ label: string, value: string, color: string, icon: string, alert?: boolean }> = ({ label, value, color, icon, alert }) => (
  <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-start justify-between">
    <div>
      <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{label}</p>
      <h3 className={`text-2xl font-black ${color} leading-none`}>{value}</h3>
      <p className={`text-xs font-bold mt-2 flex items-center gap-1 ${alert ? 'text-red-500' : 'text-emerald-500'}`}>
        <span className="material-symbols-outlined text-[14px]">{alert ? 'warning' : 'trending_up'}</span> 
        {alert ? 'Action required' : '+3 this month'}
      </p>
    </div>
    <div className={`p-2 rounded-lg ${alert ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
      <span className="material-symbols-outlined">{icon}</span>
    </div>
  </div>
);

const IngredientRow: React.FC<{ name: string, value: string, color: string }> = ({ name, value, color }) => (
  <div className="flex items-center justify-between py-2 border-b border-slate-50">
    <div className="flex items-center gap-3">
      <div className={`size-2 rounded-full ${color}`}></div>
      <span className="text-sm font-medium">{name}</span>
    </div>
    <span className="text-sm font-bold text-slate-900">{value}</span>
  </div>
);

export default InventoryManager;
