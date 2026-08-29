import React from 'react';
import { useApp, AppView } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  Sparkles,
  CheckSquare,
  Disc,
  Wallet,
  Users,
  ShieldAlert,
} from 'lucide-react';

interface NavItem {
  id: AppView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

export const BottomNavigation: React.FC = () => {
  const { activeView, setActiveView, availableSpins, withdrawals } = useApp();

  const pendingWithdrawalsCount = withdrawals.filter((w) => w.status === 'pending').length;

  const navItems: NavItem[] = [
    { id: 'earn', label: 'Earn', icon: Sparkles },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: 'Hot' },
    { id: 'spin', label: 'Spin', icon: Disc, badge: availableSpins > 0 ? availableSpins : undefined },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'friends', label: 'Friends', icon: Users },
    { id: 'admin', label: 'Owner', icon: ShieldAlert, badge: pendingWithdrawalsCount > 0 ? pendingWithdrawalsCount : undefined },
  ];

  const handleNavClick = (view: AppView) => {
    triggerHaptic('light');
    setActiveView(view);
  };

  return (
    <nav className="sticky bottom-0 z-30 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800/80 px-2 py-2 safe-area-pb">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all duration-200 min-w-[54px] ${
                isActive
                  ? 'text-cyan-400 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {/* Active Tab Ambient Pill */}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/15 to-transparent rounded-2xl border-t border-cyan-500/30 -z-10" />
              )}

              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110 text-cyan-400' : ''}`} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2.5 px-1.5 py-0.2 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold text-[9px] rounded-full shadow-sm animate-pulse">
                    {item.badge}
                  </span>
                )}
              </div>

              <span className="text-[11px] mt-1 tracking-tight leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
