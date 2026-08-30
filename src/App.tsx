import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AppProvider, useApp } from './context/AppContext';
import { PayPlusHeader } from './components/layout/PayPlusHeader';
import { BottomNavigation } from './components/layout/BottomNavigation';
import { EarnView } from './components/views/EarnView';
import { TasksView } from './components/views/TasksView';
import { SpinWheelView } from './components/views/SpinWheelView';
import { WalletView } from './components/views/WalletView';
import { FriendsView } from './components/views/FriendsView';
import { LeaderboardView } from './components/views/LeaderboardView';
import { AdminView } from './components/views/AdminView';
import { BotChatSimulator } from './components/views/BotChatSimulator';
import { AdPlayerModal } from './components/modals/AdPlayerModal';
import { WithdrawModal } from './components/modals/WithdrawModal';
import { BotSetupModal } from './components/modals/BotSetupModal';
import { AdminAuthModal } from './components/modals/AdminAuthModal';
import { CustomerSupportModal } from './components/modals/CustomerSupportModal';
import { LanguageModal } from './components/modals/LanguageModal';
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Info,
  Maximize2,
  Smartphone,
} from 'lucide-react';

const MainLayout: React.FC = () => {
  const {
    activeView,
    viewMode,
    setViewMode,
    notification,
  } = useApp();

  const renderActiveView = () => {
    switch (activeView) {
      case 'earn':
        return <EarnView />;
      case 'tasks':
        return <TasksView />;
      case 'spin':
        return <SpinWheelView />;
      case 'wallet':
        return <WalletView />;
      case 'friends':
        return <FriendsView />;
      case 'leaderboard':
        return <LeaderboardView />;
      case 'admin':
        return <AdminView />;
      case 'bot_chat':
        return <BotChatSimulator />;
      default:
        return <EarnView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4EB] text-slate-800 flex flex-col items-center justify-start selection:bg-amber-400 selection:text-slate-950 font-sans">
      {/* Toast Notification Banner */}
      {notification && (
        <div className="fixed top-4 z-50 animate-in slide-in-from-top-3 fade-in duration-200 px-4 max-w-sm w-full">
          <div
            className={`p-3.5 rounded-2xl border shadow-xl flex items-center gap-2.5 text-xs font-bold backdrop-blur-md ${
              notification.type === 'success'
                ? 'bg-emerald-900/95 border-emerald-500 text-emerald-100 shadow-emerald-950/20'
                : notification.type === 'warning'
                ? 'bg-amber-900/95 border-amber-500 text-amber-100 shadow-amber-950/20'
                : 'bg-slate-900/95 border-amber-400 text-amber-100 shadow-slate-950/20'
            }`}
          >
            {notification.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
            {notification.type === 'warning' && <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />}
            {notification.type === 'info' && <Info className="w-4 h-4 text-sky-400 shrink-0" />}
            <span className="flex-1">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Frame Container */}
      <div
        className={`w-full transition-all duration-300 flex flex-col ${
          viewMode === 'mobile_frame'
            ? 'max-w-md my-0 sm:my-6 rounded-none sm:rounded-[36px] border-0 sm:border sm:border-amber-900/15 shadow-2xl bg-[#F6F4EB] overflow-hidden'
            : 'max-w-3xl min-h-screen bg-[#F6F4EB]'
        }`}
      >
        {/* Simulated Mobile Status Bar (Visible in frame mode on desktop) */}
        {viewMode === 'mobile_frame' && (
          <div className="hidden sm:flex items-center justify-between px-6 py-2 bg-[#FAF7EE] border-b border-amber-900/10 text-[11px] text-slate-500 font-mono">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <span>9:41</span>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <span className="text-[10px]">Telegram Mini App</span>
              <span className="text-emerald-600 font-bold">● 5G</span>
              <span>100%</span>
            </div>
          </div>
        )}

        {/* PayPlus Top Header */}
        <PayPlusHeader />

        {/* Dynamic Main View Content */}
        <main className="flex-1 p-4 overflow-y-auto bg-[#F6F4EB]">
          {renderActiveView()}
        </main>

        {/* Bottom Navigation Bar */}
        {activeView !== 'bot_chat' && <BottomNavigation />}
      </div>

      {/* Modals */}
      <AdPlayerModal />
      <WithdrawModal />
      <BotSetupModal />
      <AdminAuthModal />
      <CustomerSupportModal />
      <LanguageModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
      <Analytics />
    </AppProvider>
  );
}
