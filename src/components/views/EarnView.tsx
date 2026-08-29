import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  Play,
  Sparkles,
  Flame,
  Coins,
  ArrowUpRight,
  Disc,
  Clock,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Gift,
  Check,
} from 'lucide-react';
import { DAILY_STREAK_REWARDS } from '../../data/tasks';

export const EarnView: React.FC = () => {
  const {
    balanceCoins,
    balanceUsd,
    streak,
    claimDailyStreak,
    startAdWatch,
    startDirectLinkTask,
    tasks,
    availableSpins,
    setActiveView,
    setShowWithdrawModal,
    monetagConfig,
    userStats,
  } = useApp();

  const [cooldownRemaining, setCooldownRemaining] = useState<number>(0);

  useEffect(() => {
    const checkCooldown = () => {
      const now = Date.now();
      const elapsed = (now - userStats.lastAdWatchedTimestamp) / 1000;
      const left = Math.max(0, Math.ceil(monetagConfig.adCooldownSeconds - elapsed));
      setCooldownRemaining(left);
    };

    checkCooldown();
    const interval = setInterval(checkCooldown, 1000);
    return () => clearInterval(interval);
  }, [userStats.lastAdWatchedTimestamp, monetagConfig.adCooldownSeconds]);

  const approxTon = (balanceUsd / 5.5).toFixed(3);
  const adsLeftToday = Math.max(0, monetagConfig.dailyAdLimit - userStats.todayAdsWatched);

  const handleWatchAd = (isBoosted = false) => {
    if (cooldownRemaining > 0) return;
    startAdWatch(undefined, isBoosted);
  };

  const directLinkTask = tasks.find((t) => t.category === 'directlink') || tasks[2];

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* Balance & Cashout Hero Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/70 border border-slate-800 rounded-3xl p-5 shadow-xl shadow-cyan-950/30">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -mr-12 -mt-12" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none -ml-8 -mb-8" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-amber-400" />
              <span>Available Coin Balance</span>
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Monetag Monetized
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              {balanceCoins.toLocaleString()}
            </h1>
            <span className="text-amber-400 font-bold text-lg">COINS</span>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400 mb-4 font-mono">
            <span className="text-emerald-400 font-semibold">≈ ${balanceUsd.toFixed(2)} USD</span>
            <span>•</span>
            <span className="text-cyan-400 font-semibold">≈ {approxTon} TON</span>
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              id="btn-quick-withdraw"
              onClick={() => {
                triggerHaptic('medium');
                setShowWithdrawModal(true);
              }}
              className="py-2.5 px-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-xs rounded-xl shadow-md shadow-emerald-500/20 flex items-center justify-center gap-1.5 transition-all active:scale-98"
            >
              <span>Withdraw Cash</span>
              <ArrowUpRight className="w-4 h-4 text-slate-950" />
            </button>

            <button
              id="btn-quick-spin-nav"
              onClick={() => {
                triggerHaptic('light');
                setActiveView('spin');
              }}
              className="py-2.5 px-3 bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 border border-slate-700/80 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all"
            >
              <Disc className="w-4 h-4 text-pink-400" />
              <span>Lucky Spin ({availableSpins})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Watch-to-Earn Rewarded Ad Action */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Play className="w-5 h-5 fill-cyan-400" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-slate-100">Watch Rewarded Monetag Ad</h2>
              <p className="text-[11px] text-slate-400">15-30s sponsored interstitial video</p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-extrabold text-amber-400 flex items-center justify-end gap-1">
              <Coins className="w-3.5 h-3.5 fill-amber-400" />
              <span>+{monetagConfig.userRewardCoinsPerAd}</span>
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              {adsLeftToday} left today
            </div>
          </div>
        </div>

        {/* Action Button with Cooldown State */}
        <button
          id="btn-watch-rewarded-ad"
          disabled={cooldownRemaining > 0 || adsLeftToday === 0}
          onClick={() => handleWatchAd(false)}
          className={`w-full py-3.5 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
            cooldownRemaining > 0 || adsLeftToday === 0
              ? 'bg-slate-800/80 text-slate-500 border border-slate-700/50 cursor-not-allowed'
              : 'bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 hover:from-cyan-400 hover:to-blue-400 text-slate-950 shadow-cyan-500/25 active:scale-98'
          }`}
        >
          {cooldownRemaining > 0 ? (
            <>
              <Clock className="w-4 h-4 animate-spin text-slate-500" />
              <span>Cooldown: {cooldownRemaining}s remaining</span>
            </>
          ) : adsLeftToday === 0 ? (
            <span>Daily limit reached &bull; Resets 00:00 UTC</span>
          ) : (
            <>
              <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
              <span>Watch Video &amp; Earn +{monetagConfig.userRewardCoinsPerAd} Coins</span>
            </>
          )}
        </button>

        {/* Cooldown bar indicator */}
        {cooldownRemaining > 0 && (
          <div className="w-full bg-slate-800 h-1 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-cyan-500 h-full transition-all duration-1000"
              style={{
                width: `${((monetagConfig.adCooldownSeconds - cooldownRemaining) / monetagConfig.adCooldownSeconds) * 100}%`,
              }}
            />
          </div>
        )}
      </div>

      {/* Boosted Slot & Direct Link Quest Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Boosted Video Ad */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-400 text-[10px] font-bold border border-pink-500/30">
                ⚡ +50% Bonus Slot
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                <Coins className="w-3.5 h-3.5 fill-amber-400" />
                <span>+75 Coins</span>
              </div>
            </div>
            <h3 className="font-bold text-xs text-slate-200 mb-1">Boosted Capsule Video</h3>
            <p className="text-[11px] text-slate-400 mb-3">High-yield interstitial with elevated revenue share.</p>
          </div>

          <button
            id="btn-watch-boosted-ad"
            disabled={cooldownRemaining > 0}
            onClick={() => handleWatchAd(true)}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700/80 border border-slate-700/80 text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>Watch Boosted Ad</span>
          </button>
        </div>

        {/* Monetag Direct SmartLink Quest */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] font-bold border border-cyan-500/30">
                🔗 Smartlink Quest
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                <Coins className="w-3.5 h-3.5 fill-amber-400" />
                <span>+{directLinkTask.rewardCoins} Coins</span>
              </div>
            </div>
            <h3 className="font-bold text-xs text-slate-200 mb-1">Explore Sponsor Smartlink</h3>
            <p className="text-[11px] text-slate-400 mb-3">Visit top Monetag direct partner link for 15s.</p>
          </div>

          <button
            id="btn-open-smartlink-quest"
            onClick={() => startDirectLinkTask(directLinkTask)}
            className="w-full py-2.5 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Explore Smartlink</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Daily Streak / Check-In Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Flame className="w-4 h-4 fill-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-xs text-slate-100">Daily Check-In Streak</h3>
              <p className="text-[11px] text-slate-400">Claim increasing rewards every 24h</p>
            </div>
          </div>

          <button
            id="btn-claim-daily-streak"
            disabled={streak.claimedToday}
            onClick={claimDailyStreak}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              streak.claimedToday
                ? 'bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed flex items-center gap-1'
                : 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-md shadow-amber-500/20 active:scale-95'
            }`}
          >
            {streak.claimedToday ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Claimed</span>
              </>
            ) : (
              <span>Claim Day {streak.currentStreak}</span>
            )}
          </button>
        </div>

        {/* 7 Days Progress Track */}
        <div className="grid grid-cols-7 gap-1.5 pt-1">
          {DAILY_STREAK_REWARDS.map((item) => {
            const isPassed = item.day < streak.currentStreak;
            const isCurrent = item.day === streak.currentStreak;

            return (
              <div
                key={item.day}
                className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all ${
                  isPassed
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                    : isCurrent
                    ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 shadow-sm shadow-amber-500/20'
                    : 'bg-slate-850 border-slate-800 text-slate-500'
                }`}
              >
                <span className="text-[10px] font-bold mb-0.5">D{item.day}</span>
                <span className="text-[10px] font-extrabold font-mono">+{item.coins}</span>
                {item.bonusSpins && (
                  <span className="text-[8px] text-pink-400 font-bold mt-0.5">🎡+1</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Trust & Earning transparency badge */}
      <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-2xl flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-[11px]">
            Ads powered by Monetag. All payouts verified and backed by ad impressions.
          </span>
        </div>
        <button
          onClick={() => setActiveView('tasks')}
          className="text-cyan-400 font-bold hover:underline shrink-0 text-[11px]"
        >
          View All Tasks &rarr;
        </button>
      </div>
    </div>
  );
};
