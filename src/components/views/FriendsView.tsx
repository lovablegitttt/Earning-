import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { shareToTelegram, triggerHaptic } from '../../services/telegram';
import {
  Users,
  Copy,
  Check,
  Send,
  Sparkles,
  Gift,
  Coins,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

export const FriendsView: React.FC = () => {
  const { user, referrals, monetagConfig, showToast } = useApp();
  const [copied, setCopied] = useState(false);

  const referralCode = `ref_${user.id}`;
  const botUsername = 'MonetagEarnBot';
  const referralLink = `https://t.me/${botUsername}?start=${referralCode}`;

  const totalCommissionEarned = referrals.reduce(
    (sum, ref) => sum + ref.commissionContributed,
    0
  );

  const handleCopy = () => {
    triggerHaptic('light');
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    showToast('Referral link copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = () => {
    triggerHaptic('medium');
    const shareText = `🚀 Join me on ${botUsername} and earn crypto & cash by watching ads! Get 350 Coins welcome bonus:`;
    shareToTelegram(shareText, referralLink);
  };

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* Referral Hero Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/60 border border-slate-800 rounded-3xl p-5 shadow-xl">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-100">Invite &amp; Earn 15% Lifetime</h1>
            <p className="text-xs text-slate-400">Earn passive coins whenever your friends watch ads</p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 gap-2 my-3">
          <div className="p-3 bg-slate-850/80 rounded-2xl border border-slate-700/60 flex items-start gap-2">
            <Gift className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-200">+{monetagConfig.referralRewardCoins} Coins</div>
              <div className="text-[10px] text-slate-400">For every friend who joins</div>
            </div>
          </div>

          <div className="p-3 bg-slate-850/80 rounded-2xl border border-slate-700/60 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-200">{monetagConfig.referralCommissionPercent}% Revenue Share</div>
              <div className="text-[10px] text-slate-400">From their ad rewards forever</div>
            </div>
          </div>
        </div>

        {/* Referral Link Box */}
        <div className="mt-4 pt-3 border-t border-slate-800 space-y-2">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
            Your Personal Invite Link
          </label>
          <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-2xl border border-slate-800 font-mono text-xs text-cyan-300">
            <span className="truncate flex-1">{referralLink}</span>
            <button
              id="btn-copy-ref-link"
              onClick={handleCopy}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-colors shrink-0"
              title="Copy link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Share to Telegram Button */}
          <button
            id="btn-share-telegram"
            onClick={handleShare}
            className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all active:scale-98"
          >
            <Send className="w-4 h-4 text-slate-950 fill-slate-950" />
            <span>Share Link to Telegram Friends</span>
          </button>
        </div>
      </div>

      {/* Referrals Stats Summary */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 text-center">
          <div className="text-[11px] text-slate-400 font-medium mb-0.5">Invited Friends</div>
          <div className="text-2xl font-extrabold text-slate-100">{referrals.length}</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 text-center">
          <div className="text-[11px] text-slate-400 font-medium mb-0.5">Passive Commissions</div>
          <div className="text-2xl font-extrabold text-amber-400 flex items-center justify-center gap-1">
            <Coins className="w-4 h-4 fill-amber-400" />
            <span>+{totalCommissionEarned}</span>
          </div>
        </div>
      </div>

      {/* Referred Users List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <UserCheck className="w-4 h-4 text-cyan-400" />
          <span>Active Invited Friends</span>
        </h3>

        <div className="space-y-2">
          {referrals.map((ref) => (
            <div
              key={ref.id}
              className="p-3 bg-slate-850/60 border border-slate-800 rounded-2xl flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center font-bold text-xs text-white shrink-0">
                  {ref.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-200 truncate">{ref.name}</div>
                  <div className="text-[10px] text-slate-400 font-mono">@{ref.username || 'tg_user'}</div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-xs font-bold text-amber-400 font-mono">
                  +{ref.commissionContributed} Coins
                </div>
                <div className="text-[9px] text-emerald-400 font-semibold uppercase">
                  15% Share Active
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
