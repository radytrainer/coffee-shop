
import React, { useState } from 'react';
import { MOCK_PRODUCTS } from '../constants';
import { GoogleGenAI } from "@google/genai";

interface CustomerMenuProps {
  onGoToCheckout: () => void;
}

const CustomerMenu: React.FC<CustomerMenuProps> = ({ onGoToCheckout }) => {
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [userQuery, setUserQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const askForestGuide = async () => {
    if (!userQuery.trim()) return;
    setIsTyping(true);
    setAiResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `You are the "Forest Guide" for Prey Lang Coffee. 
      Based on the following coffee menu: ${JSON.stringify(MOCK_PRODUCTS)}, 
      recommend exactly one drink for a customer who says: "${userQuery}". 
      Keep your response brief (2 sentences max), poetic, and include the price.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setAiResponse(response.text || "The forest is quiet right now. Try our Signature Forest Latte!");
    } catch (error) {
      console.error(error);
      setAiResponse("I'm sorry, I lost the trail. How about a classic Americano?");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-forest-soft bg-white/80 px-6 backdrop-blur-md lg:px-12">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-forest-dark">
            <span className="material-symbols-outlined text-2xl font-bold">forest</span>
          </div>
          <div>
            <h1 className="text-xl font-bold leading-none tracking-tight text-forest-dark">Prey Lang Coffee</h1>
            <p className="text-xs font-medium text-forest-muted">Local Forest Roasts</p>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-end gap-4 lg:gap-8">
          <button 
            onClick={() => setIsAiOpen(true)}
            className="flex items-center gap-2 rounded-full bg-forest-dark px-4 py-2 text-xs font-bold text-white shadow-lg shadow-forest-dark/20 transition-all hover:bg-forest-muted"
          >
            <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
            Ask Forest Guide
          </button>
          <div className="flex items-center gap-3">
            <div className="flex h-10 items-center gap-2 rounded-xl bg-primary px-4 font-bold text-forest-dark shadow-sm">
              <span className="material-symbols-outlined text-lg">table_restaurant</span>
              <span className="text-sm">Table 04</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="sticky top-20 hidden h-[calc(100vh-5rem)] w-72 flex-col border-r border-forest-soft bg-white p-6 lg:flex">
          <div className="mb-6">
            <h3 className="px-2 text-xs font-bold uppercase tracking-widest text-forest-muted">Menu Categories</h3>
          </div>
          <nav className="flex flex-col gap-2">
            <a className="flex items-center gap-4 rounded-xl bg-primary px-4 py-3.5 text-forest-dark shadow-sm transition-all" href="#">
              <span className="material-symbols-outlined fill-1">coffee</span>
              <span className="font-bold">Coffee</span>
            </a>
            {['Milk Tea', 'Smoothie', 'Soda', 'Dessert'].map((cat) => (
              <a key={cat} className="flex items-center gap-4 rounded-xl px-4 py-3.5 text-forest-muted transition-all hover:bg-forest-soft hover:text-forest-dark" href="#">
                <span className="material-symbols-outlined">{cat === 'Dessert' ? 'cake' : cat === 'Soda' ? 'local_bar' : 'bubble_chart'}</span>
                <span className="font-medium">{cat}</span>
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-background-light p-6 lg:p-10">
          <div className="mb-8 overflow-hidden rounded-3xl bg-forest-dark p-8 text-white relative">
            <div className="relative z-10 max-w-lg">
              <h2 className="mb-2 text-3xl font-bold lg:text-4xl">Signature Forest Roasts</h2>
              <p className="mb-6 text-forest-muted/80">Experience the unique flavors of Prey Lang, ethically sourced and roasted to perfection.</p>
              <div className="flex gap-2">
                <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">All Day Menu</span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">Premium Beans</span>
              </div>
            </div>
            <div className="absolute inset-0 z-0 opacity-40">
              <div className="absolute inset-0 bg-gradient-to-r from-forest-dark via-forest-dark/80 to-transparent"></div>
              <img className="h-full w-full object-cover object-right" src="https://picsum.photos/seed/forest-coffee/800/400" alt="Banner"/>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 pb-24">
            {MOCK_PRODUCTS.map((product) => (
              <div key={product.id} className="group flex flex-col rounded-2xl bg-white p-4 shadow-sm transition-all hover:shadow-md">
                <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-forest-soft">
                  <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src={product.image} alt={product.name}/>
                  {product.tag && (
                    <div className="absolute right-2 top-2 rounded-full px-2 py-1 text-[10px] font-bold uppercase backdrop-blur-sm bg-white/90 text-forest-dark">
                      {product.tag}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="mb-1 flex items-start justify-between">
                    <h3 className="font-bold text-forest-dark">{product.name}</h3>
                    <span className="text-sm font-bold text-forest-dark">${product.price.toFixed(2)}</span>
                  </div>
                  <p className="mb-4 text-xs leading-relaxed text-forest-muted line-clamp-2">{product.description}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-1 text-primary">
                      <span className="material-symbols-outlined text-xs fill-1">star</span>
                      <span className="text-xs font-bold text-forest-dark">{product.rating}</span>
                    </div>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-forest-dark shadow-sm transition-transform active:scale-90">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* AI Forest Guide Modal */}
      {isAiOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg animate-in slide-in-from-bottom-10 duration-300 rounded-t-3xl bg-white p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-2xl bg-forest-dark flex items-center justify-center text-primary shadow-xl shadow-primary/10">
                  <span className="material-symbols-outlined text-3xl">auto_awesome</span>
                </div>
                <div>
                  <h2 className="text-xl font-black text-forest-dark">Forest Guide</h2>
                  <p className="text-xs font-bold text-primary uppercase tracking-widest">Powered by Gemini</p>
                </div>
              </div>
              <button onClick={() => setIsAiOpen(false)} className="size-10 rounded-full bg-forest-soft text-forest-muted flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="mb-6 min-h-[100px] rounded-2xl bg-forest-soft p-6 border border-forest-soft/50 flex flex-col justify-center">
              {isTyping ? (
                <div className="flex items-center gap-2 text-forest-muted font-medium italic">
                  <div className="size-2 rounded-full bg-primary animate-bounce"></div>
                  <div className="size-2 rounded-full bg-primary animate-bounce delay-100"></div>
                  <div className="size-2 rounded-full bg-primary animate-bounce delay-200"></div>
                  Listening to the leaves...
                </div>
              ) : aiResponse ? (
                <p className="text-forest-dark font-medium leading-relaxed">"{aiResponse}"</p>
              ) : (
                <p className="text-forest-muted font-medium italic">Tell me how you feel today, and I'll find your perfect cup.</p>
              )}
            </div>

            <div className="flex gap-2">
              <input 
                type="text" 
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && askForestGuide()}
                placeholder="Ex: I'm feeling tired and want something sweet..."
                className="flex-1 rounded-xl border-none bg-forest-soft py-4 px-6 text-sm focus:ring-2 focus:ring-primary/50"
              />
              <button 
                onClick={askForestGuide}
                disabled={isTyping || !userQuery.trim()}
                className="size-14 rounded-xl bg-forest-dark text-primary flex items-center justify-center shadow-lg shadow-forest-dark/20 hover:scale-105 active:scale-95 disabled:opacity-50 transition-all"
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Cart FAB */}
      <div className="fixed bottom-6 right-6 z-40 lg:bottom-10 lg:right-10">
        <button 
          onClick={onGoToCheckout}
          className="flex h-16 items-center gap-4 rounded-2xl bg-forest-dark px-6 text-white shadow-2xl transition-transform hover:scale-105 active:scale-95"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-forest-dark">
            <span className="material-symbols-outlined">shopping_bag</span>
            <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white outline outline-2 outline-forest-dark">3</span>
          </div>
          <div className="text-left">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-forest-muted">View Order</p>
            <p className="text-lg font-bold leading-tight">$10.50</p>
          </div>
          <span className="material-symbols-outlined text-primary ml-2">arrow_forward_ios</span>
        </button>
      </div>
    </div>
  );
};

export default CustomerMenu;
