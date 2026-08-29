import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  Play,
  PlayCircle,
  Coins,
  CheckCircle2,
  Clock,
  Sparkles,
  Info,
  ChevronRight,
  TrendingUp,
  Zap,
  Gift,
} from 'lucide-react';

export const EarnView: React.FC = () => {
  const {
    monetagConfig,
    userStats,
    startAdWatch,
    balanceCoins,
    balanceUsd,
    claimDailyStreak,
    streak,
    setActiveView,
  } = useApp();

  const [cooldownRemaining, setCooldownRemaining] = useState<number>(0);

  // Compute live cooldown timer based on last ad timestamp
  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - (userStats.lastAdWatchedTimestamp || 0)) / 1000);
      const remaining = Math.max(0, (monetagConfig.adCooldownSeconds || 15) - elapsed);
      setCooldownRemaining(remaining);
    }, 1000);

    return () => clearInterval(interval);
  }, [userStats.lastAdWatchedTimestamp, monetagConfig.adCooldownSeconds]);

  const handleWatchAd = () => {
    if (cooldownRemaining > 0) {
      triggerHaptic('warning');
      return;
    }
    triggerHaptic('medium');
    startAdWatch(undefined, false);
  };

  const adRewardUsd = (monetagConfig.userRewardCoinsPerAd / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2);
  const totalEarnedUsd = (userStats.totalEarnedCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2);
  const dailyProgress = Math.min(15, userStats.todayAdsWatched || 0);

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* 1. Header Section */}
      <div className="text-center pt-1 pb-1">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-1.5">
          <span>Watch Ads &amp; Earn</span>
        </h1>
        <p className="text-xs text-slate-600 font-medium mt-0.5">
          Complete and watch a short video ads and earn ${adRewardUsd}
        </p>
      </div>

      {/* 2. Main Watch Ad Interactive Card (Faithful to IMG_8486.png) */}
      <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow relative overflow-hidden">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3.5">
            {/* Dark Play Button Circle */}
            <button
              id="btn-play-ad-circle"
              onClick={handleWatchAd}
              disabled={cooldownRemaining > 0}
              className="w-13 h-13 rounded-full dark-navy-btn text-white flex items-center justify-center shadow-md active:scale-95 hover:scale-105 transition-all group disabled:opacity-75 shrink-0 border border-slate-700"
            >
              <Play className="w-6 h-6 fill-white text-white ml-0.5 group-hover:scale-110 transition-transform" />
            </button>

            <div>
              <h2 className="text-base font-extrabold text-slate-900 leading-tight">
                Watch Ad
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Complete video to earn instantly
              </p>
            </div>
          </div>

          {/* Reward Badge */}
          <div className="px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-black text-xs font-mono shadow-xs shrink-0">
            +${adRewardUsd}
          </div>
        </div>

        {/* Golden Progress Bar & Daily Counter */}
        <div className="space-y-1.5 mt-2">
          <div className="flex justify-between items-center text-[11px] font-semibold text-slate-600">
            <span>Daily ad limit</span>
            <span className="font-mono font-bold text-slate-800">
              {dailyProgress} / 15 today
            </span>
          </div>

          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/60">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-500"
              style={{ width: `${Math.min(100, (dailyProgress / 15) * 100)}%` }}
            />
          </div>
        </div>

        {/* Action Button */}
        <button
          id="btn-watch-ad-cta"
          onClick={handleWatchAd}
          disabled={cooldownRemaining > 0}
          className={`w-full mt-4 py-3.5 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all active:scale-98 shadow-sm ${
            cooldownRemaining > 0
              ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
              : 'gold-btn-gradient text-slate-950 font-black shadow-amber-500/20'
          }`}
        >
          {cooldownRemaining > 0 ? (
            <>
              <Clock className="w-4 h-4 text-slate-400 animate-spin" />
              <span>Next Ad in {cooldownRemaining}s</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
              <span>Watch Video Ad (+${adRewardUsd})</span>
            </>
          )}
        </button>
      </div>

      {/* 3. Status Information Alert */}
      <div className="bg-white/80 rounded-2xl p-3 border border-amber-900/10 flex items-center gap-2.5 text-xs text-slate-600 font-medium">
        <div className="p-1 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 shrink-0">
          <Info className="w-3.5 h-3.5" />
        </div>
        <div className="flex-1">
          {cooldownRemaining > 0 ? (
            <span>Cooldown active: Please wait {cooldownRemaining}s before next video ad.</span>
          ) : (
            <span>Ready to earn: Watch full video ads without closing to guarantee instant credit.</span>
          )}
        </div>
      </div>

      {/* 4. Bottom 2 Stat Boxes (Faithful to IMG_8486.png) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Total Watched Box */}
        <div className="bg-white rounded-[24px] p-4 border border-amber-900/10 soft-card-shadow text-center">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">
            TOTAL WATCHED
          </div>
          <div className="text-xl font-black text-slate-900 font-mono">
            {userStats.totalAdsWatched || 0} <span className="text-sm font-semibold text-slate-500">ads</span>
          </div>
        </div>

        {/* Total Earned Box */}
        <div className="bg-white rounded-[24px] p-4 border border-amber-900/10 soft-card-shadow text-center">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">
            TOTAL EARNED
          </div>
          <div className="text-xl font-black text-amber-600 font-mono">
            ${totalEarnedUsd}
          </div>
        </div>
      </div>

      {/* 5. Daily Streak Bonus Card */}
      <div className="bg-gradient-to-r from-amber-50 to-yellow-50/60 rounded-[24px] p-4 border border-amber-200/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-lg shadow-sm shrink-0">
            🔥
          </div>
          <div>
            <div className="text-xs font-black text-slate-900">
              Daily Streak Day {streak.currentStreak}
            </div>
            <div className="text-[11px] text-amber-800 font-medium">
              {streak.claimedToday ? 'Claimed for today! Return tomorrow' : 'Claim daily coin reward'}
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            if (!streak.claimedToday) {
              claimDailyStreak();
            }
          }}
          disabled={streak.claimedToday}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
            streak.claimedToday
              ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
              : 'gold-btn-gradient text-slate-950 active:scale-95 shadow-xs'
          }`}
        >
          {streak.claimedToday ? 'Claimed' : 'Claim'}
        </button>
      </div>
    </div>
  );
};
