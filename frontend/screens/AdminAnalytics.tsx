
import React from 'react';

interface AdminAnalyticsProps {
  onGoToInventory: () => void;
  onGoToStaff: () => void;
}

const AdminAnalytics: React.FC<AdminAnalyticsProps> = ({ onGoToInventory, onGoToStaff }) => {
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
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-forest-900 font-semibold" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm">Dashboard</span>
          </a>
          <button onClick={onGoToInventory} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-forest-700 hover:bg-forest-100 font-medium transition-colors w-full text-left">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="text-sm">Inventory</span>
          </button>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-forest-700 hover:bg-forest-100 font-medium transition-colors" href="#">
            <span className="material-symbols-outlined">menu_book</span>
            <span className="text-sm">Recipes</span>
          </a>
          <button onClick={onGoToStaff} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-forest-700 hover:bg-forest-100 font-medium transition-colors w-full text-left">
            <span className="material-symbols-outlined">badge</span>
            <span className="text-sm">Staff Management</span>
          </button>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-forest-700 hover:bg-forest-100 font-medium transition-colors" href="#">
            <span className="material-symbols-outlined">payments</span>
            <span className="text-sm">Expenses</span>
          </a>
          <div className="mt-8 mb-2 px-3 text-[10px] font-bold text-forest-500 uppercase tracking-widest">Reports</div>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-forest-700 hover:bg-forest-100 font-medium transition-colors" href="#">
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-sm">Sales Trends</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-forest-700 hover:bg-forest-100 font-medium transition-colors" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-sm">Settings</span>
          </a>
        </nav>
        <div className="p-4 border-t border-forest-100">
          <div className="bg-forest-100 rounded-xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-forest-500 overflow-hidden border-2 border-primary/20 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/admin-user/40/40')" }}></div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-forest-900 truncate">Vanna Sok</p>
              <p className="text-[10px] text-forest-500 font-medium">Head Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-forest-100 bg-white flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-forest-500 text-lg">search</span>
              <input className="w-full bg-forest-100 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/50 placeholder:text-forest-500 transition-all" placeholder="Search transactions, staff, or stock..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-forest-900 bg-forest-100 rounded-lg hover:bg-forest-200 transition-colors">
              <span className="material-symbols-outlined text-lg">calendar_today</span>
              <span>Oct 12, 2023</span>
            </button>
            <div className="w-[1px] h-6 bg-forest-100"></div>
            <button className="relative w-10 h-10 flex items-center justify-center text-forest-700 bg-forest-100 rounded-lg hover:bg-forest-200 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-forest-900 tracking-tight">Dashboard Overview</h2>
              <p className="text-forest-500 mt-1 font-medium">Good morning, Vanna. Here's what's happening today.</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-forest-500/10 text-forest-900 rounded-lg font-bold text-sm shadow-sm hover:shadow-md transition-all">
                <span className="material-symbols-outlined text-lg">download</span> Export Report
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-forest-900 rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                <span className="material-symbols-outlined text-lg">add</span> New Order
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Daily Revenue" value="$1,240.00" subValue="Compared to $1,102 yesterday" trend="+12.5%" icon="monetization_on" />
            <StatCard title="Total Orders" value="85" subValue="Target: 100 orders / day" trend="+5.2%" icon="shopping_cart" />
            <StatCard title="Net Profit" value="$840.00" subValue="Margin: 67.7% per cup avg." trend="+8.1%" icon="trending_up" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Peak Hours Chart Container */}
            <div className="lg:col-span-3 bg-white p-8 rounded-2xl border border-forest-500/5 shadow-sm flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-forest-900">Peak Hours</h3>
                  <p className="text-sm text-forest-500 font-medium">Customer traffic throughout the day</p>
                </div>
              </div>
              <div className="flex-1 min-h-[300px] relative mt-4">
                <svg className="w-full h-full" viewBox="0 0 800 300">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#13ec5b" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#13ec5b" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line stroke="#f1f5f2" strokeWidth="1" x1="0" x2="800" y1="50" y2="50" />
                  <line stroke="#f1f5f2" strokeWidth="1" x1="0" x2="800" y1="125" y2="125" />
                  <line stroke="#f1f5f2" strokeWidth="1" x1="0" x2="800" y1="200" y2="200" />
                  <line stroke="#f1f5f2" strokeWidth="2" x1="0" x2="800" y1="275" y2="275" />
                  <path d="M0,275 Q50,270 100,200 T200,80 T300,120 T400,180 T500,60 T600,100 T700,220 T800,275 V275 H0 Z" fill="url(#chartGradient)" />
                  <path d="M0,275 Q50,270 100,200 T200,80 T300,120 T400,180 T500,60 T600,100 T700,220 T800,275" fill="none" stroke="#13ec5b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
                </svg>
              </div>
              <div className="flex justify-between mt-6 text-xs font-bold text-forest-500 px-2">
                <span>6 AM</span><span>9 AM</span><span>12 PM</span><span>3 PM</span><span>6 PM</span><span>9 PM</span>
              </div>
            </div>

            {/* Best Sellers */}
            <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-forest-500/5 shadow-sm flex flex-col">
              <div className="mb-8">
                <h3 className="text-xl font-bold text-forest-900">Best Selling Drinks</h3>
                <p className="text-sm text-forest-500 font-medium">Top performing items by volume</p>
              </div>
              <div className="flex-1 flex flex-col justify-between gap-6">
                <DrinkRank name="Iced Latte" count="42 cups" progress={85} />
                <DrinkRank name="Americano" count="38 cups" progress={75} />
                <DrinkRank name="Coconut Mocha" count="29 cups" progress={60} />
                <DrinkRank name="Matcha Frappe" count="22 cups" progress={45} />
                <DrinkRank name="Passion Fruit Tea" count="18 cups" progress={35} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: string, subValue: string, trend: string, icon: string }> = ({ title, value, subValue, trend, icon }) => (
  <div className="bg-white p-6 rounded-xl border border-forest-500/5 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div className="p-2.5 bg-forest-100 rounded-lg text-forest-700">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full">{trend}</span>
    </div>
    <div className="mt-4">
      <h3 className="text-forest-500 text-sm font-semibold">{title}</h3>
      <p className="text-3xl font-black text-forest-900 mt-1">{value}</p>
      <p className="text-[10px] text-forest-500 mt-2 font-medium">{subValue}</p>
    </div>
  </div>
);

const DrinkRank: React.FC<{ name: string, count: string, progress: number }> = ({ name, count, progress }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-sm font-bold">
      <span className="text-forest-900">{name}</span>
      <span className="text-forest-500">{count}</span>
    </div>
    <div className="h-3 w-full bg-forest-100 rounded-full overflow-hidden">
      <div className="h-full bg-primary rounded-full" style={{ width: `${progress}%` }}></div>
    </div>
  </div>
);

export default AdminAnalytics;
