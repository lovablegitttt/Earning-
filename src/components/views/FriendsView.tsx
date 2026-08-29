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

  const botUsername = 'Pay_Plus_Bot';
  const referralLink = `https://t.me/${botUsername}/app?startapp=${user.id}`;
  const inviteBonusUsd = (monetagConfig.referralRewardCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2);

  const totalCommissionEarnedCoins = referrals.reduce(
    (sum, ref) => sum + ref.commissionContributed,
    0
  );
  const totalEarnedFromInvitesUsd = (
    (referrals.length * monetagConfig.referralRewardCoins + totalCommissionEarnedCoins) /
    monetagConfig.exchangeRateCoinsPerUsd
  ).toFixed(2);

  const handleCopy = () => {
    triggerHaptic('light');
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    showToast('Invite link copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = () => {
    triggerHaptic('medium');
    const shareText = `🚀 Join me on PayPlus Mini App! Watch short video ads and earn real cash & crypto. Claim $0.40 welcome bonus now:`;
    shareToTelegram(shareText, referralLink);
  };

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* 1. Main Invite Card (Faithful to IMG_8484.png) */}
      <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow text-center space-y-3">
        {/* Yellow Rounded Square Icon with Users */}
        <div className="w-16 h-16 rounded-[22px] bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center mx-auto shadow-xs">
          <Users className="w-8 h-8 text-amber-700" />
        </div>

        {/* Headings */}
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            Invite &amp; Earn
          </h1>
          <div className="text-sm font-extrabold text-amber-600 mt-0.5">
            Earn ${inviteBonusUsd} for each invite
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1 max-w-xs mx-auto">
            Copy and share your invite link with friends to earn more.
          </p>
        </div>

        {/* Your Invite Link Container */}
        <div className="pt-2 space-y-1.5 text-left">
          <label className="text-[11px] font-bold text-slate-600 block">
            Your Invite Link
          </label>

          <div className="flex items-center gap-2 bg-[#FAF7EE] p-2.5 rounded-2xl border border-amber-200/80">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="bg-transparent font-mono text-xs text-slate-700 flex-1 truncate outline-none select-all"
            />
            <button
              id="btn-copy-invite-link"
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-xl bg-white border border-amber-200 hover:border-amber-300 shadow-xs text-xs font-bold text-slate-800 flex items-center gap-1 active:scale-95 transition-all shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-600" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Big Share with Friends CTA Button */}
        <button
          id="btn-share-with-friends"
          onClick={handleShare}
          className="w-full py-3.5 gold-btn-gradient text-slate-950 font-black text-sm rounded-2xl shadow-sm flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          <Send className="w-4 h-4 text-slate-950 fill-slate-950" />
          <span>Share with Friends</span>
        </button>
      </div>

      {/* 2. Bottom 2 Stat Boxes (Faithful to IMG_8484.png) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Friends Invited Box */}
        <div className="bg-white rounded-[24px] p-4 border border-amber-900/10 soft-card-shadow text-center">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">
            FRIENDS INVITED
          </div>
          <div className="text-xl font-black text-slate-900 font-mono flex items-center justify-center gap-1">
            <span>{referrals.length}</span>
            <span className="text-sm">👥</span>
          </div>
        </div>

        {/* Earned From Invites Box */}
        <div className="bg-white rounded-[24px] p-4 border border-amber-900/10 soft-card-shadow text-center">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">
            EARNED FROM INVITES
          </div>
          <div className="text-xl font-black text-amber-600 font-mono">
            ${totalEarnedFromInvitesUsd}
          </div>
        </div>
      </div>

      {/* 3. Active Referral Network List */}
      {referrals.length > 0 && (
        <div className="bg-white rounded-[24px] p-4 border border-amber-900/10 soft-card-shadow">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-amber-600" />
            <span>Invited Friends List</span>
          </h3>

          <div className="space-y-2">
            {referrals.map((ref) => (
              <div
                key={ref.id}
                className="p-3 bg-[#FAF7EE] border border-amber-100 rounded-2xl flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
                    {ref.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">{ref.name}</div>
                    <div className="text-[10px] text-slate-500 font-mono">@{ref.username || 'tg_friend'}</div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-bold text-amber-600 font-mono">
                    +${(ref.commissionContributed / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2)}
                  </div>
                  <div className="text-[9px] text-emerald-600 font-semibold uppercase">
                    Active
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
