import React from 'react';
import { Home, LayoutGrid, ClipboardList, User } from 'lucide-react';

export type NavTab = 'home' | 'categories' | 'orders' | 'profile';

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  ordersCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  ordersCount = 0
}) => {
  const tabs: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'categories', label: 'Categories', icon: LayoutGrid },
    { id: 'orders', label: 'Orders', icon: ClipboardList },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      id="bottom-navigation-bar"
      className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-stone-200/80 px-4 py-2 z-40 flex items-center justify-around select-none shadow-[0_-2px_10px_rgba(0,0,0,0.03)]"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`nav-tab-${tab.id}`}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 relative ${
              isActive
                ? 'text-amber-500 font-semibold'
                : 'text-stone-700 hover:text-stone-900 font-medium'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 transition-transform duration-150 ${isActive ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'}`} />
              {tab.id === 'orders' && ordersCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-amber-500 text-stone-950 font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {ordersCount}
                </span>
              )}
            </div>
            <span className={`text-[11px] mt-1 tracking-tight ${isActive ? 'text-amber-500 font-semibold' : 'text-stone-700'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
