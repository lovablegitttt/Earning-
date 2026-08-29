import React from 'react';
import { useApp, AppView } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  PlayCircle,
  CheckSquare,
  Users,
  CircleDollarSign,
  ShieldCheck,
} from 'lucide-react';

interface NavItem {
  id: AppView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

export const BottomNavigation: React.FC = () => {
  const { activeView, setActiveView, tasks, referrals, isAdminUnlocked, withdrawals } = useApp();

  const pendingTasksCount = tasks.filter((t) => !t.isCompleted).length;
  const pendingWithdrawalsCount = withdrawals.filter((w) => w.status === 'pending').length;

  const baseNavItems: NavItem[] = [
    { id: 'earn', label: 'Ads', icon: PlayCircle },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: pendingTasksCount > 0 ? pendingTasksCount : undefined },
    { id: 'friends', label: 'Invite', icon: Users },
    { id: 'wallet', label: 'Withdraw', icon: CircleDollarSign },
  ];

  const navItems = isAdminUnlocked
    ? [
        ...baseNavItems,
        {
          id: 'admin' as AppView,
          label: 'Admin',
          icon: ShieldCheck,
          badge: pendingWithdrawalsCount > 0 ? pendingWithdrawalsCount : undefined,
        },
      ]
    : baseNavItems;

  const handleNavClick = (view: AppView) => {
    triggerHaptic('light');
    setActiveView(view);
  };

  return (
    <nav className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-amber-900/10 px-3 py-2 safe-area-pb shadow-lg">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-200 min-w-[64px] ${
                isActive
                  ? 'text-amber-600 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {/* Active Tab Ambient Pill */}
              {isActive && (
                <div className="absolute inset-0 bg-amber-50/80 rounded-2xl border border-amber-200/60 -z-10 shadow-xs" />
              )}

              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'scale-110 text-amber-600' : 'text-slate-500'
                  }`}
                />
                {item.badge !== undefined && (
                  <span className="absolute -top-1 -right-2.5 px-1.5 py-0.2 bg-amber-500 text-white font-extrabold text-[9px] rounded-full shadow-xs">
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
