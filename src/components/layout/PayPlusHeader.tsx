import React from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  MessageCircle,
  Globe,
  MoreVertical,
  ShieldCheck,
  Lock,
  Unlock,
  CheckCircle2,
  Sparkles,
  Smartphone,
  Maximize2,
} from 'lucide-react';

export const PayPlusHeader: React.FC = () => {
  const {
    user,
    balanceUsd,
    balanceCoins,
    isAdminUnlocked,
    activeView,
    setActiveView,
    setShowAdminAuthModal,
    lockAdmin,
    setShowSupportModal,
    setShowLanguageModal,
    language,
    viewMode,
    setViewMode,
  } = useApp();

  const handleAdminClick = () => {
    triggerHaptic('medium');
    if (isAdminUnlocked) {
      setActiveView(activeView === 'admin' ? 'earn' : 'admin');
    } else {
      setShowAdminAuthModal(true);
    }
  };

  return (
    <header className="w-full bg-[#F6F4EB] text-slate-800 pt-1 pb-3 px-4 flex flex-col gap-3 border-b border-amber-900/10 select-none">
      {/* 1. Telegram App Native Top Bar Simulation */}
      <div className="flex items-center justify-between py-1 text-xs">
        <button
          onClick={() => triggerHaptic('light')}
          className="text-[#2481CC] hover:text-[#1A6CB3] font-medium text-[13px] active:opacity-70 transition-opacity"
        >
          Close
        </button>

        <div className="text-center leading-tight">
          <div className="font-bold text-[13px] text-slate-900 flex items-center justify-center gap-1">
            <span>PayPlus</span>
            <span className="text-slate-400 font-normal">- Earning</span>
          </div>
          <div className="text-[10px] text-slate-500 font-medium">mini app</div>
        </div>

        <div className="flex items-center gap-2">
          {/* Frame / Fullscreen toggle */}
          <button
            onClick={() => setViewMode(viewMode === 'mobile_frame' ? 'fullscreen' : 'mobile_frame')}
            title="Toggle View Mode"
            className="text-slate-400 hover:text-slate-700 transition-colors p-1"
          >
            {viewMode === 'mobile_frame' ? (
              <Maximize2 className="w-3.5 h-3.5" />
            ) : (
              <Smartphone className="w-3.5 h-3.5" />
            )}
          </button>
          
          <button
            onClick={() => triggerHaptic('light')}
            className="text-slate-400 hover:text-slate-700 transition-colors p-1"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. PayPlus Brand & Action Buttons Row */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        {/* Brand Logo */}
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 flex items-center justify-center shadow-sm text-slate-950 font-black text-sm">
            $
          </div>
          <span className="font-extrabold text-lg text-slate-900 tracking-tight">
            Pay<span className="text-amber-600">Plus</span>
          </span>
        </div>

        {/* Action Pills */}
        <div className="flex items-center gap-1.5">
          {/* Customer Support Button */}
          <button
            id="btn-customer-support"
            onClick={() => {
              triggerHaptic('light');
              setShowSupportModal(true);
            }}
            className="px-2.5 py-1 rounded-full bg-white border border-amber-200/80 hover:border-amber-300 shadow-sm text-[11px] font-semibold text-slate-700 flex items-center gap-1 active:scale-95 transition-all"
          >
            <MessageCircle className="w-3 h-3 text-amber-600" />
            <span>Customer Support</span>
          </button>

          {/* Language Selector Button */}
          <button
            id="btn-language-selector"
            onClick={() => {
              triggerHaptic('light');
              setShowLanguageModal(true);
            }}
            className="px-2.5 py-1 rounded-full bg-white border border-amber-200/80 hover:border-amber-300 shadow-sm text-[11px] font-semibold text-slate-700 flex items-center gap-1 active:scale-95 transition-all"
          >
            <Globe className="w-3 h-3 text-sky-600" />
            <span>Language {language}</span>
          </button>

          {/* Discreet Admin Lock Button */}
          <button
            id="btn-admin-gate"
            onClick={handleAdminClick}
            className={`p-1.5 rounded-full border shadow-sm transition-all ${
              isAdminUnlocked
                ? 'bg-amber-100 border-amber-400 text-amber-700'
                : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
            }`}
            title={isAdminUnlocked ? 'Admin Panel Unlocked' : 'Admin Login'}
          >
            {isAdminUnlocked ? <Unlock className="w-3 h-3 text-amber-600" /> : <Lock className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* 3. Golden Bronze Luxury Balance Card (Exact matching design) */}
      <div className="w-full rounded-[26px] bg-gradient-to-r from-[#3C2C10] via-[#483514] to-[#36260D] text-white p-4 shadow-lg gold-card-shadow relative overflow-hidden border border-[#A67C24]/30">
        {/* Subtle Background Radial Highlights */}
        <div className="absolute top-0 right-1/4 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-yellow-500/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex items-start justify-between gap-3">
          {/* Left: Total Balance Details */}
          <div className="flex-1 min-w-0">
            <div className="text-[10px] tracking-widest text-[#E6C673] uppercase font-bold mb-0.5">
              TOTAL BALANCE
            </div>
            
            <div className="flex items-baseline gap-1.5 my-0.5">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#F5DE91] tracking-tight drop-shadow-sm font-mono">
                ${balanceUsd.toFixed(2)}
              </span>
            </div>

            <div className="text-[11px] text-[#D8BC78] font-medium flex items-center gap-1.5">
              <span>Available to withdraw</span>
              <span className="text-[10px] opacity-75 font-mono">({balanceCoins.toLocaleString()} Coins)</span>
            </div>

            {/* Quick micro-actions subtitle */}
            <div className="mt-2.5 pt-2 border-t border-[#A67C24]/30 flex items-center gap-2 text-[9.5px] text-[#CBB27A] flex-wrap">
              <span className="flex items-center gap-0.5">
                <span className="text-amber-400">⦿</span> Watch Ads
              </span>
              <span>·</span>
              <span className="flex items-center gap-0.5">
                <span className="text-amber-400">☑</span> Complete Tasks
              </span>
              <span>·</span>
              <span className="flex items-center gap-0.5">
                <span className="text-amber-400">👥</span> Invite Friends
              </span>
            </div>
          </div>

          {/* Right: User Avatar Badge */}
          <div className="flex flex-col items-center shrink-0">
            <div className="w-13 h-13 rounded-full p-[2px] bg-gradient-to-tr from-[#D4AF37] via-[#F3E5AB] to-[#AA7A1E] shadow-md">
              <div className="w-full h-full rounded-full bg-[#2A1D0B] overflow-hidden flex items-center justify-center">
                {user.photo_url ? (
                  <img
                    src={user.photo_url}
                    alt={user.first_name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-amber-600 to-yellow-700 flex items-center justify-center font-black text-base text-amber-100">
                    {user.first_name ? user.first_name.charAt(0).toUpperCase() : 'P'}
                  </div>
                )}
              </div>
            </div>

            <div className="text-center mt-1.5">
              <div className="text-xs font-bold text-[#F3E5AB] max-w-[80px] truncate leading-tight">
                {user.first_name || 'Paul'}
              </div>
              <div className="text-[9px] text-[#C0A465] font-mono leading-none mt-0.5">
                ID: {user.id}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
