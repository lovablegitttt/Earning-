import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  Smartphone,
  Maximize2,
  Settings,
  Bot,
  Flame,
  Award,
} from 'lucide-react';

export const TelegramHeader: React.FC = () => {
  const {
    user,
    streak,
    activeView,
    setActiveView,
    viewMode,
    setViewMode,
  } = useApp();

  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        {/* User Identity & Telegram Status */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-md shadow-cyan-950/40 text-sm">
              {user.first_name.slice(0, 2).toUpperCase()}
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 bg-emerald-500 rounded-full p-0.5 border-2 border-slate-900">
              <ShieldCheck className="w-2.5 h-2.5 text-white" />
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm text-slate-100 truncate">
                {user.first_name} {user.last_name || ''}
              </span>
              {user.is_premium && (
                <span className="px-1.5 py-0.2 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-[10px] rounded-full uppercase tracking-tight">
                  PRO
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-slate-400 truncate">@{user.username || 'user'}</span>
              <span className="text-slate-600">•</span>
              <div className="flex items-center gap-0.5 text-amber-400 font-medium">
                <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>Day {streak.currentStreak}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls & Mode Switchers */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Bot Chat Simulator Button */}
          <button
            id="btn-bot-chat-nav"
            onClick={() => setActiveView(activeView === 'bot_chat' ? 'earn' : 'bot_chat')}
            className={`p-2 rounded-xl transition-all duration-200 flex items-center gap-1 text-xs font-semibold ${
              activeView === 'bot_chat'
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50'
            }`}
            title="Open Telegram Bot Chat Simulator"
          >
            <Bot className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">Bot Chat</span>
          </button>

          {/* Leaderboard quick button */}
          <button
            id="btn-leaderboard-nav"
            onClick={() => setActiveView('leaderboard')}
            className={`p-2 rounded-xl transition-all ${
              activeView === 'leaderboard'
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/50'
            }`}
            title="Top Earners Leaderboard"
          >
            <Award className="w-4 h-4" />
          </button>

          {/* View Mode Toggle (Mobile Telegram Container vs Fullscreen) */}
          <button
            id="btn-toggle-view-mode"
            onClick={() => setViewMode(viewMode === 'mobile_frame' ? 'fullscreen' : 'mobile_frame')}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-400 hover:text-slate-200 border border-slate-700/50 transition-all"
            title={viewMode === 'mobile_frame' ? 'Expand Full Screen' : 'Switch to Telegram Mobile Frame'}
          >
            {viewMode === 'mobile_frame' ? (
              <Maximize2 className="w-4 h-4" />
            ) : (
              <Smartphone className="w-4 h-4" />
            )}
          </button>

          {/* Admin Settings Button */}
          <button
            id="btn-admin-nav"
            onClick={() => setActiveView('admin')}
            className={`p-2 rounded-xl transition-all ${
              activeView === 'admin'
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/50'
            }`}
            title="Owner Monetization & Bot Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
