
import React from 'react';
import { MOCK_ORDERS } from '../constants';
import { OrderStatus } from '../types';

const StaffDashboard: React.FC = () => {
  const pendingOrders = MOCK_ORDERS.filter(o => o.status === OrderStatus.PENDING);
  const preparingOrders = MOCK_ORDERS.filter(o => o.status === OrderStatus.PREPARING);
  const readyOrders = MOCK_ORDERS.filter(o => o.status === OrderStatus.READY);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background-light">
      <header className="flex items-center justify-between border-b border-[#e0e6e2] bg-white px-8 py-4 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg text-white">
              <span className="material-symbols-outlined block text-2xl">coffee</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-[#111813]">Prey Lang Coffee <span className="text-[#61896f] font-medium">POS</span></h1>
          </div>
          <div className="h-8 w-px bg-[#e0e6e2]"></div>
          <nav className="flex items-center gap-6">
            <a className="text-primary border-b-2 border-primary pb-1 text-sm font-semibold" href="#">Orders</a>
            <a className="text-[#61896f] hover:text-[#111813] text-sm font-medium transition-colors" href="#">Inventory</a>
            <a className="text-[#61896f] hover:text-[#111813] text-sm font-medium transition-colors" href="#">Analytics</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#61896f]">search</span>
            <input className="w-64 rounded-full border-none bg-[#f0f4f2] py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50" placeholder="Search orders..." type="text"/>
          </div>
          <button className="flex items-center gap-2 rounded-full bg-[#f0f4f2] px-4 py-2 text-sm font-bold text-[#111813] hover:bg-[#e2e8e5] transition-colors">
            <span className="material-symbols-outlined text-lg">volume_up</span>
            <span>Sound On</span>
          </button>
          <div className="h-10 w-10 rounded-full border-2 border-primary bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/staff-pos/40/40')" }}></div>
        </div>
      </header>

      <div className="flex items-center gap-8 bg-white/50 px-8 py-3 border-b border-[#e0e6e2]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#61896f]">Active Orders:</span>
          <span className="text-sm font-bold text-[#111813]">12</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#61896f]">Avg. Prep Time:</span>
          <span className="text-sm font-bold text-primary">04:15 min</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#61896f]">Staff on Shift:</span>
          <span className="text-sm font-bold text-[#111813]">4 Baristas</span>
        </div>
      </div>

      <main className="flex-1 overflow-x-auto p-6">
        <div className="flex h-full min-w-[1200px] gap-6">
          {/* Pending */}
          <div className="flex flex-1 flex-col rounded-xl bg-[#eef2f0] p-4">
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#61896f] text-[10px] font-bold text-white">{pendingOrders.length}</span>
                <h3 className="text-base font-bold text-[#111813]">PENDING</h3>
              </div>
              <span className="material-symbols-outlined text-[#61896f]">more_horiz</span>
            </div>
            <div className="flex flex-col gap-4 overflow-y-auto pr-1">
              {pendingOrders.map(order => (
                <div key={order.id} className="flex flex-col gap-3 rounded-xl bg-white p-5 shadow-sm border-l-4 border-orange-400">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#61896f]">ORDER #{order.id}</p>
                      <h4 className="text-2xl font-black text-[#111813]">{order.table}</h4>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="rounded bg-orange-100 px-2 py-1 text-[10px] font-bold text-orange-600">WAITING</span>
                      <p className="mt-1 text-lg font-bold text-orange-600">{order.waitingTime}</p>
                    </div>
                  </div>
                  <div className="space-y-2 border-y border-[#f0f4f2] py-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between">
                        <p className="font-medium text-[#111813]">{item.qty}x {item.name}</p>
                        {item.notes && <p className="text-xs text-[#61896f]">{item.notes}</p>}
                      </div>
                    ))}
                  </div>
                  <button className="w-full rounded-lg bg-primary py-3 text-sm font-bold text-[#111813] hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-lg">play_arrow</span>
                    Start Preparing
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Preparing */}
          <div className="flex flex-1 flex-col rounded-xl bg-[#eef2f0] p-4">
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-[#111813]">{preparingOrders.length}</span>
                <h3 className="text-base font-bold text-[#111813]">PREPARING</h3>
              </div>
              <span className="material-symbols-outlined text-[#61896f]">more_horiz</span>
            </div>
            <div className="flex flex-col gap-4 overflow-y-auto pr-1">
              {preparingOrders.map(order => (
                <div key={order.id} className="flex flex-col gap-3 rounded-xl bg-white p-5 shadow-md border-l-4 border-primary ring-2 ring-primary/20">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#61896f]">ORDER #{order.id}</p>
                      <h4 className="text-2xl font-black text-[#111813]">{order.table} {order.customerName && `- ${order.customerName}`}</h4>
                    </div>
                    <div className="flex flex-col items-end text-primary">
                      <span className="material-symbols-outlined animate-pulse">skillet</span>
                      <p className="mt-1 text-lg font-bold">{order.waitingTime}</p>
                    </div>
                  </div>
                  <div className="space-y-2 border-y border-[#f0f4f2] py-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className={`flex justify-between items-center p-2 rounded ${idx === 1 ? 'bg-[#f0f4f2]' : ''}`}>
                        <p className={`font-bold text-lg text-[#111813] ${idx === 1 ? '' : ''}`}>{item.qty}x {item.name}</p>
                        <span className="material-symbols-outlined text-primary">
                          {idx === 0 ? 'check_circle' : 'radio_button_unchecked'}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full rounded-lg bg-[#111813] py-3 text-sm font-bold text-white hover:bg-black transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-lg">check</span>
                    Mark as Ready
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Ready */}
          <div className="flex flex-1 flex-col rounded-xl bg-[#eef2f0] p-4">
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white">{readyOrders.length}</span>
                <h3 className="text-base font-bold text-[#111813]">READY / PICKUP</h3>
              </div>
              <span className="material-symbols-outlined text-[#61896f]">more_horiz</span>
            </div>
            <div className="flex flex-col gap-4 overflow-y-auto pr-1">
              {readyOrders.map(order => (
                <div key={order.id} className="flex flex-col gap-3 rounded-xl bg-white/80 p-5 shadow-sm border-l-4 border-blue-400">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#61896f]">ORDER #{order.id}</p>
                      <h4 className="text-2xl font-black text-[#111813]">{order.table}</h4>
                    </div>
                    <div className="text-blue-500">
                      <span className="material-symbols-outlined text-3xl">notifications_active</span>
                    </div>
                  </div>
                  <div className="space-y-1 border-t border-[#f0f4f2] pt-3">
                    <p className="text-sm font-medium text-[#111813]">
                      {order.items.length} Items • ${order.items.reduce((acc, i) => acc + (i.price * i.qty), 0).toFixed(2)}
                    </p>
                    <p className="text-xs text-blue-600 font-bold uppercase tracking-tight">
                      {order.paymentStatus === 'AWAITING' ? 'Awaiting Payment' : 'Paid Online'}
                    </p>
                  </div>
                  {order.paymentStatus === 'AWAITING' ? (
                    <div className="flex gap-2 mt-2">
                      <button className="flex-1 rounded-lg bg-primary py-3 text-sm font-bold text-[#111813] flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-lg">payments</span>
                        Cash Pay
                      </button>
                      <button className="rounded-lg bg-[#f0f4f2] px-3 py-3 text-[#111813] hover:bg-[#e2e8e5]">
                        <span className="material-symbols-outlined">print</span>
                      </button>
                    </div>
                  ) : (
                    <button className="w-full rounded-lg border-2 border-[#111813] py-2 text-sm font-bold text-[#111813] hover:bg-[#111813] hover:text-white transition-all">
                      Hand Over
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="flex items-center justify-between border-t border-[#e0e6e2] bg-white px-8 py-3 text-xs font-medium text-[#61896f]">
        <div className="flex gap-6">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            System Online
          </span>
          <span>Printer: Connected</span>
          <span>Terminal ID: POS-KHM-04</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Last Updated: {new Date().toLocaleTimeString()}</span>
          <span className="text-[#111813] font-bold">Shift: Morning Crew</span>
        </div>
      </footer>
    </div>
  );
};

export default StaffDashboard;
