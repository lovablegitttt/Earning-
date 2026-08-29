import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  X,
  Volume2,
  VolumeX,
  ExternalLink,
  ShieldCheck,
  Coins,
  CheckCircle2,
  Play,
  Lock,
} from 'lucide-react';

export const AdPlayerModal: React.FC = () => {
  const { activeAdSession, completeActiveAdSession, cancelActiveAdSession, monetagConfig } = useApp();
  const [timeLeft, setTimeLeft] = useState<number>(15);
  const [isMuted, setIsMuted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    if (!activeAdSession) {
      setIsCompleted(false);
      setCanSkip(false);
      return;
    }

    const duration = activeAdSession.durationSeconds || 15;
    setTimeLeft(duration);
    setIsCompleted(false);
    setCanSkip(false);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsCompleted(true);
          setCanSkip(true);
          triggerHaptic('success');
          return 0;
        }
        // Allow skip after 5 seconds if not rewarded, but rewarded needs full completion
        if (duration - prev >= 5 && activeAdSession.type === 'direct_link') {
          setCanSkip(true);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeAdSession]);

  if (!activeAdSession) return null;

  const progressPercent = Math.min(
    100,
    Math.max(0, ((activeAdSession.durationSeconds - timeLeft) / activeAdSession.durationSeconds) * 100)
  );

  const handleClaimReward = () => {
    if (!isCompleted) return;
    completeActiveAdSession();
  };

  const handleClose = () => {
    if (isCompleted) {
      completeActiveAdSession();
    } else {
      cancelActiveAdSession();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl shadow-cyan-950/50 flex flex-col max-h-[90vh]">
        {/* Ad Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-850 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-[11px] font-bold tracking-wide uppercase flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Monetag Ad</span>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Zone #{monetagConfig.rewardedZoneId || '8872914'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              id="btn-close-ad-modal"
              onClick={handleClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              title={isCompleted ? 'Close and Claim' : 'Skip (No Reward)'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 h-1.5 relative overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 transition-all duration-1000 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Main Ad Stage / Simulation Visualizer */}
        <div className="p-5 flex-1 flex flex-col items-center justify-center text-center bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 relative min-h-[260px]">
          {/* Animated sponsor graphics */}
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/25 animate-pulse">
              <Play className="w-10 h-10 text-white fill-white translate-x-0.5" />
            </div>
            <div className="absolute -bottom-2 -right-2 px-2.5 py-1 bg-amber-500 text-slate-950 font-extrabold text-xs rounded-full shadow-md flex items-center gap-1">
              <Coins className="w-3.5 h-3.5 fill-slate-950" />
              <span>+{activeAdSession.rewardCoins}</span>
            </div>
          </div>

          <h3 className="text-lg font-bold text-slate-100 mb-1">
            {activeAdSession.title}
          </h3>
          <p className="text-xs text-slate-400 max-w-xs mb-4">
            {isCompleted
              ? 'Ad verification complete! Tap the button below to collect your coins.'
              : `Watch sponsored placement for ${timeLeft}s to earn your crypto reward.`}
          </p>

          {/* Monetag Sponsor Spotlight Box */}
          <div className="w-full bg-slate-800/60 border border-slate-700/60 rounded-2xl p-3 mb-2 flex items-center justify-between text-left">
            <div className="min-w-0 pr-2">
              <div className="text-[10px] uppercase text-cyan-400 font-bold tracking-wider">
                Sponsored Direct Link
              </div>
              <div className="text-xs font-semibold text-slate-200 truncate">
                Monetag Premium Ads & Traffic Monetization
              </div>
            </div>
            <a
              href="https://monetag.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1 shrink-0 transition-colors shadow-sm"
            >
              <span>Visit</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Ad Footer Actions */}
        <div className="p-4 bg-slate-850 border-t border-slate-800 flex flex-col gap-2">
          {isCompleted ? (
            <button
              id="btn-claim-ad-reward"
              onClick={handleClaimReward}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-extrabold text-sm rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all transform active:scale-98"
            >
              <CheckCircle2 className="w-5 h-5 text-slate-950" />
              <span>Claim +{activeAdSession.rewardCoins} Coins Reward</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                disabled
                className="flex-1 py-3 bg-slate-800 text-slate-400 font-semibold text-sm rounded-2xl flex items-center justify-center gap-2 cursor-not-allowed border border-slate-700/50"
              >
                <Lock className="w-4 h-4 text-slate-500" />
                <span>Reward unlocks in {timeLeft}s</span>
              </button>

              {canSkip && (
                <button
                  onClick={cancelActiveAdSession}
                  className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-2xl transition-colors"
                >
                  Skip
                </button>
              )}
            </div>
          )}

          <div className="text-center text-[11px] text-slate-400 font-mono">
            Powered by Monetag Telegram Ad Network &bull; Anti-bot Verified
          </div>
        </div>
      </div>
    </div>
  );
};
