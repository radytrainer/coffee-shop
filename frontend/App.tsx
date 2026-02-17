
import React, { useState } from 'react';
import CustomerMenu from './screens/CustomerMenu';
import StaffDashboard from './screens/StaffDashboard';
import AdminAnalytics from './screens/AdminAnalytics';
import InventoryManager from './screens/InventoryManager';
import StaffManagement from './screens/StaffManagement';
import Checkout from './screens/Checkout';

type AppRole = 'Customer' | 'Staff' | 'Admin';

const App: React.FC = () => {
  const [role, setRole] = useState<AppRole>('Customer');
  const [currentScreen, setCurrentScreen] = useState('Menu');

  // Simple Router based on role and screen name
  const renderScreen = () => {
    if (role === 'Customer') {
      if (currentScreen === 'Checkout') return <Checkout onBack={() => setCurrentScreen('Menu')} />;
      return <CustomerMenu onGoToCheckout={() => setCurrentScreen('Checkout')} />;
    }
    if (role === 'Staff') {
      return <StaffDashboard />;
    }
    if (role === 'Admin') {
      if (currentScreen === 'Inventory') return <InventoryManager onBack={() => setCurrentScreen('Analytics')} />;
      if (currentScreen === 'StaffManagement') return <StaffManagement onBack={() => setCurrentScreen('Analytics')} />;
      return <AdminAnalytics 
        onGoToInventory={() => setCurrentScreen('Inventory')} 
        onGoToStaff={() => setCurrentScreen('StaffManagement')} 
      />;
    }
    return <CustomerMenu onGoToCheckout={() => setCurrentScreen('Checkout')} />;
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Role Switcher - For Demo Purposes */}
      <div className="fixed top-2 left-1/2 -translate-x-1/2 z-[100] bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-2xl border border-primary/20 flex gap-2">
        {(['Customer', 'Staff', 'Admin'] as AppRole[]).map((r) => (
          <button
            key={r}
            onClick={() => {
              setRole(r);
              setCurrentScreen(r === 'Admin' ? 'Analytics' : 'Menu');
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              role === r ? 'bg-primary text-black' : 'hover:bg-forest-soft text-forest-muted'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {renderScreen()}
    </div>
  );
};

export default App;
