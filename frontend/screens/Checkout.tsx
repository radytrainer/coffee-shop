
import React from 'react';

interface CheckoutProps {
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-forest-dark/10 px-6 py-4 md:px-20 lg:px-40 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-4 text-forest-dark">
          <div className="size-8 text-primary">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-tight">Prey Lang Coffee</h2>
        </div>
        <div className="flex flex-1 justify-end gap-6 items-center">
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={onBack} className="text-forest-dark/70 hover:text-primary text-sm font-medium transition-colors">Menu</button>
            <a className="text-forest-dark/70 hover:text-primary text-sm font-medium" href="#">My Order</a>
            <a className="text-forest-dark/70 hover:text-primary text-sm font-medium" href="#">Support</a>
          </nav>
          <div className="flex gap-3">
            <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-forest-dark/5 text-forest-dark hover:bg-primary/20 transition-colors"><span className="material-symbols-outlined">shopping_cart</span></button>
            <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-forest-dark/5 text-forest-dark hover:bg-primary/20 transition-colors"><span className="material-symbols-outlined">person</span></button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center py-10 px-4">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <section className="flex flex-col gap-6">
            <h1 className="text-3xl font-black text-forest-dark tracking-tight">Complete Your Order</h1>
            <p className="text-forest-dark/60 -mt-4">Review your freshly brewed selections before paying.</p>
            
            <div className="bg-white rounded-xl border border-forest-dark/10 overflow-hidden shadow-sm">
              <div className="p-6 border-b border-forest-dark/10 bg-soft-green/30">
                <h3 className="font-bold text-forest-dark flex items-center gap-2">
                  <span className="material-symbols-outlined text-wood-brown">receipt_long</span> Order Summary
                </h3>
              </div>
              <div className="p-0 overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-xs font-semibold text-forest-dark/40 uppercase tracking-wider border-b border-forest-dark/5">
                      <th className="px-6 py-3">Item</th>
                      <th className="px-6 py-3 text-center">Qty</th>
                      <th className="px-6 py-3 text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-forest-dark/5">
                    <OrderRow name="Iced Latte" sub="Extra Shot, Oat Milk" qty={1} price={3.50} />
                    <OrderRow name="Cold Brew" sub="Forest Blend" qty={2} price={7.00} />
                    <OrderRow name="Classic Croissant" qty={1} price={2.50} />
                  </tbody>
                </table>
              </div>
              <div className="p-6 bg-forest-dark/5 flex flex-col gap-3">
                <div className="flex justify-between text-sm text-forest-dark/60"><span>Subtotal</span><span>$13.00</span></div>
                <div className="flex justify-between text-sm text-forest-dark/60"><span>Tax (5%)</span><span>$0.65</span></div>
                <div className="h-px bg-forest-dark/10 my-1"></div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-forest-dark">Grand Total</span>
                  <span className="text-2xl font-black text-primary">$13.65</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 rounded-lg bg-wood-brown/5 border border-wood-brown/10 text-wood-brown text-sm italic">
              <span className="material-symbols-outlined">info</span>
              Sustainability Tax included. Your purchase supports Prey Lang forest conservation.
            </div>
          </section>

          <section className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-forest-dark tracking-tight px-1">Select Payment Method</h2>
            <div className="grid grid-cols-1 gap-4">
              {/* KHQR Selected */}
              <div className="bg-white border-2 border-primary rounded-xl overflow-hidden shadow-lg transition-all">
                <div className="p-6 flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center text-primary"><span className="material-symbols-outlined text-3xl">qr_code_2</span></div>
                    <div>
                      <h3 className="font-bold text-forest-dark text-lg">Pay with KHQR</h3>
                      <p className="text-sm text-forest-dark/60">Scan with Bakong or any banking app</p>
                    </div>
                  </div>
                  <div className="size-6 rounded-full bg-primary flex items-center justify-center"><span className="material-symbols-outlined text-white text-sm font-bold">check</span></div>
                </div>
                <div className="px-6 pb-8 flex flex-col items-center animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="relative p-4 bg-white rounded-xl border-4 border-primary/30 shadow-inner">
                    <div className="size-48 bg-slate-100 rounded flex items-center justify-center relative overflow-hidden">
                      <img className="size-44 relative z-10" src="https://picsum.photos/seed/qr-coffee/200/200" alt="KHQR"/>
                      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                        <div className="size-10 bg-white rounded-full p-1 shadow-md flex items-center justify-center text-primary font-bold">POS</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <div className="text-primary font-bold text-xl">$13.65</div>
                    <p className="text-xs text-forest-dark/50 mt-1 max-w-[240px]">Please scan the code above using your preferred KHQR-compatible mobile app.</p>
                    <div className="mt-4 flex items-center justify-center gap-2 text-forest-dark/60">
                      <div className="size-2 rounded-full bg-primary animate-pulse"></div>
                      <span className="text-xs font-medium uppercase tracking-widest">Waiting for payment...</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Other Option */}
              <div className="bg-white border border-forest-dark/10 rounded-xl overflow-hidden opacity-60 hover:opacity-100 cursor-pointer">
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-full bg-wood-brown/10 flex items-center justify-center text-wood-brown"><span className="material-symbols-outlined text-3xl">payments</span></div>
                    <div>
                      <h3 className="font-bold text-forest-dark text-lg">Pay at Cashier</h3>
                      <p className="text-sm text-forest-dark/60">Pay with Cash or Credit Card</p>
                    </div>
                  </div>
                  <div className="size-6 rounded-full border-2 border-forest-dark/10"></div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <button className="w-full h-14 bg-primary text-background-dark font-black text-lg rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.01] transition-transform active:scale-100 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">verified</span> Done & Get Receipt
              </button>
              <button onClick={onBack} className="w-full h-12 bg-transparent border border-forest-dark/20 text-forest-dark font-bold rounded-xl hover:bg-forest-dark/5 transition-colors">
                Cancel Transaction
              </button>
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-auto py-8 px-6 md:px-20 lg:px-40 border-t border-forest-dark/10 flex flex-col md:flex-row justify-between items-center gap-4 opacity-50 text-xs text-forest-dark">
        <span>© 2024 Prey Lang Coffee POS v2.4.0</span>
        <div className="flex gap-6">
          <a className="hover:underline" href="#">Privacy Policy</a>
          <a className="hover:underline" href="#">Terms of Service</a>
          <a className="hover:underline" href="#">Terminal: #104-BKK</a>
        </div>
      </footer>
    </div>
  );
};

const OrderRow: React.FC<{ name: string, sub?: string, qty: number, price: number }> = ({ name, sub, qty, price }) => (
  <tr>
    <td className="px-6 py-4">
      <div className="font-medium text-forest-dark">{name}</div>
      {sub && <div className="text-xs text-forest-dark/50">{sub}</div>}
    </td>
    <td className="px-6 py-4 text-center text-forest-dark/70 font-medium">{qty}</td>
    <td className="px-6 py-4 text-right text-forest-dark font-medium">${price.toFixed(2)}</td>
  </tr>
);

export default Checkout;
