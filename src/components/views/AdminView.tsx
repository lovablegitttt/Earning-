import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MonetagConfig } from '../../types';
import { triggerHaptic } from '../../services/telegram';
import {
  ShieldCheck,
  TrendingUp,
  DollarSign,
  Coins,
  Settings,
  Bot,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Eye,
  Sliders,
  RotateCcw,
  Sparkles,
  Lock,
  KeyRound,
  Play,
} from 'lucide-react';

export const AdminView: React.FC = () => {
  const {
    monetagConfig,
    updateMonetagConfig,
    ownerAnalytics,
    withdrawals,
    approveWithdrawal,
    rejectWithdrawal,
    setShowBotSetupModal,
    resetAllDemoData,
    lockAdmin,
    updateAdminPin,
    showToast,
    startAdWatch,
  } = useApp();

  const [formConfig, setFormConfig] = useState<MonetagConfig>(monetagConfig);
  const [activeTab, setActiveTab] = useState<'analytics' | 'monetag' | 'withdrawals' | 'security'>('analytics');
  const [newPinInput, setNewPinInput] = useState('');

  const handleSaveMonetag = (e: React.FormEvent) => {
    e.preventDefault();
    updateMonetagConfig(formConfig);
  };

  const handleUpdatePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPinInput.length >= 4) {
      updateAdminPin(newPinInput);
      setNewPinInput('');
    } else {
      showToast('PIN must be at least 4 digits.', 'warning');
    }
  };

  const pendingWithdrawals = withdrawals.filter((w) => w.status === 'pending');
  const pastWithdrawals = withdrawals.filter((w) => w.status !== 'pending');

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* 1. Admin Header Banner */}
      <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center text-amber-700 font-bold shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-black text-slate-900">
                Owner Administration Center
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                Manage Monetag tags, revenue sharing &amp; payouts
              </p>
            </div>
          </div>

          {/* Lock Session Button */}
          <button
            onClick={lockAdmin}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>

        {/* Financial KPI Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <div className="p-3 bg-[#FAF7EE] rounded-2xl border border-amber-100">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Total Ad Views</div>
            <div className="text-lg font-black text-slate-900 font-mono mt-0.5">
              {ownerAnalytics.totalPlatformImpressions.toLocaleString()}
            </div>
            <div className="text-[9.5px] text-amber-700 font-semibold font-mono">Impressions</div>
          </div>

          <div className="p-3 bg-[#FAF7EE] rounded-2xl border border-amber-100">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Est. Gross Revenue</div>
            <div className="text-lg font-black text-emerald-700 font-mono mt-0.5">
              ${ownerAnalytics.estimatedGrossRevenueUsd.toFixed(2)}
            </div>
            <div className="text-[9.5px] text-slate-500 font-mono">@{monetagConfig.cpmEstimateUsd} CPM</div>
          </div>

          <div className="p-3 bg-[#FAF7EE] rounded-2xl border border-amber-100">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Owner Net Profit</div>
            <div className="text-lg font-black text-amber-700 font-mono mt-0.5">
              ${ownerAnalytics.netOwnerProfitUsd.toFixed(2)}
            </div>
            <div className="text-[9.5px] text-amber-800 font-mono">{monetagConfig.ownerRevenueSharePercent}% Margin</div>
          </div>

          <div className="p-3 bg-[#FAF7EE] rounded-2xl border border-amber-100">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Pending Cashouts</div>
            <div className="text-lg font-black text-slate-900 font-mono mt-0.5">
              {pendingWithdrawals.length}
            </div>
            <div className="text-[9.5px] text-slate-500 font-mono">${ownerAnalytics.totalPaidOutUsd.toFixed(2)} Paid</div>
          </div>
        </div>
      </div>

      {/* 2. Admin Tab Navigation */}
      <div className="flex bg-white rounded-2xl p-1 border border-amber-900/10 soft-card-shadow gap-1">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
            activeTab === 'analytics'
              ? 'gold-btn-gradient text-slate-950 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Revenue &amp; Split
        </button>
        <button
          onClick={() => setActiveTab('monetag')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
            activeTab === 'monetag'
              ? 'gold-btn-gradient text-slate-950 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Monetag Zones
        </button>
        <button
          onClick={() => setActiveTab('withdrawals')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all relative ${
            activeTab === 'withdrawals'
              ? 'gold-btn-gradient text-slate-950 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>Payouts</span>
          {pendingWithdrawals.length > 0 && (
            <span className="ml-1 px-1.5 py-0.2 bg-rose-500 text-white font-extrabold text-[9px] rounded-full">
              {pendingWithdrawals.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
            activeTab === 'security'
              ? 'gold-btn-gradient text-slate-950 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Security
        </button>
      </div>

      {/* 3. Tab: Analytics & Revenue Split */}
      {activeTab === 'analytics' && (
        <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow space-y-4">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-amber-600" />
            <span>Monetization &amp; Revenue Sharing Architecture</span>
          </h3>
          <p className="text-xs text-slate-600">
            Monetag pays you for ad impressions (CPM). You distribute a percentage to users as rewards while retaining the remaining profit.
          </p>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-amber-700">Owner Net Profit ({monetagConfig.ownerRevenueSharePercent}%)</span>
              <span className="text-emerald-700">User Rewards Pool ({100 - monetagConfig.ownerRevenueSharePercent}%)</span>
            </div>
            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex border border-slate-200">
              <div
                className="h-full bg-amber-500"
                style={{ width: `${monetagConfig.ownerRevenueSharePercent}%` }}
              />
              <div
                className="h-full bg-emerald-500"
                style={{ width: `${100 - monetagConfig.ownerRevenueSharePercent}%` }}
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-slate-800">
                Adjust Owner Revenue Margin
              </label>
              <span className="text-xs font-black text-amber-700 font-mono">
                {formConfig.ownerRevenueSharePercent}%
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              step="5"
              value={formConfig.ownerRevenueSharePercent}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                setFormConfig((prev) => ({ ...prev, ownerRevenueSharePercent: val }));
                updateMonetagConfig({ ownerRevenueSharePercent: val });
              }}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* 4. Tab: Monetag Zones & Scripts */}
      {activeTab === 'monetag' && (
        <form onSubmit={handleSaveMonetag} className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-amber-600" />
              <span>Monetag Zone IDs &amp; Placement Tag</span>
            </h3>
            <button
              type="button"
              onClick={() => startAdWatch(undefined, false)}
              className="px-2.5 py-1 rounded-xl bg-amber-100 text-amber-800 text-[11px] font-bold flex items-center gap-1"
            >
              <Play className="w-3 h-3 fill-amber-800" />
              <span>Test Zone 11679016</span>
            </button>
          </div>

          {/* Monetag Publisher Website Verification Status Banner */}
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-emerald-900 font-extrabold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Monetag sw.js Verification File Installed</span>
              </div>
              <span className="px-2 py-0.5 bg-emerald-200/80 text-emerald-900 font-bold text-[10px] rounded-full">
                Active in Root
              </span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              Your Monetag verification script for domain <code className="bg-white/80 px-1 py-0.5 rounded font-mono font-bold">3nbf4.com</code> (Zone <code className="bg-white/80 px-1 py-0.5 rounded font-mono font-bold">11681512</code>) is deployed at <code className="bg-white/80 px-1 py-0.5 rounded font-mono font-bold">/sw.js</code>.
            </p>
            <div className="text-[10.5px] text-emerald-700 font-medium">
              👉 Go to your Monetag Dashboard and tap the purple <b>&quot;Verify&quot;</b> button.
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Rewarded Ad Zone ID (Active Monetag Zone)
              </label>
              <input
                type="text"
                value={formConfig.rewardedZoneId}
                onChange={(e) => setFormConfig({ ...formConfig, rewardedZoneId: e.target.value })}
                className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-xl px-3 py-2 font-mono text-slate-900 font-bold"
                placeholder="11679016"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Direct Smartlink URL
              </label>
              <input
                type="url"
                value={formConfig.directSmartlinkUrl}
                onChange={(e) => setFormConfig({ ...formConfig, directSmartlinkUrl: e.target.value })}
                className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-xl px-3 py-2 font-mono text-slate-900"
                placeholder="https://otieuwou.com/4/..."
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Ad Cooldown (Seconds)
                </label>
                <input
                  type="number"
                  value={formConfig.adCooldownSeconds}
                  onChange={(e) => setFormConfig({ ...formConfig, adCooldownSeconds: parseInt(e.target.value, 10) || 15 })}
                  className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-xl px-3 py-2 font-mono text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Reward Per Video Ad (Coins)
                </label>
                <input
                  type="number"
                  value={formConfig.userRewardCoinsPerAd}
                  onChange={(e) => setFormConfig({ ...formConfig, userRewardCoinsPerAd: parseInt(e.target.value, 10) || 300 })}
                  className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-xl px-3 py-2 font-mono text-slate-900"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 gold-btn-gradient text-slate-950 font-black text-sm rounded-2xl shadow-xs"
          >
            Save Monetag Configuration
          </button>
        </form>
      )}

      {/* 5. Tab: Payout Approvals */}
      {activeTab === 'withdrawals' && (
        <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow space-y-3">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <DollarSign className="w-4 h-4 text-amber-600" />
            <span>Pending Withdrawal Requests ({pendingWithdrawals.length})</span>
          </h3>

          {pendingWithdrawals.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400 font-medium">
              No pending withdrawal requests.
            </div>
          ) : (
            <div className="space-y-2">
              {pendingWithdrawals.map((req) => (
                <div
                  key={req.id}
                  className="p-3 bg-[#FAF7EE] border border-amber-200/80 rounded-2xl space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-xs font-black text-slate-900">
                        ${req.amountUsd.toFixed(2)} ({req.amountCoins} Coins)
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        User: @{req.username} (ID: {req.userId})
                      </div>
                      <div className="text-[10px] text-amber-800 font-mono font-bold">
                        Method: {req.method.toUpperCase()}
                      </div>
                      <div className="text-[10.5px] text-slate-700 font-mono break-all mt-0.5">
                        {req.walletAddress}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1 border-t border-amber-100">
                    <button
                      onClick={() => approveWithdrawal(req.id)}
                      className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve &amp; Mark Paid</span>
                    </button>
                    <button
                      onClick={() => rejectWithdrawal(req.id)}
                      className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-xs rounded-xl"
                    >
                      Reject &amp; Refund
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. Tab: Security & Master PIN */}
      {activeTab === 'security' && (
        <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow space-y-4">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <KeyRound className="w-4 h-4 text-amber-600" />
            <span>Change Owner Master PIN</span>
          </h3>

          <form onSubmit={handleUpdatePin} className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                New Master PIN (Min 4 digits)
              </label>
              <input
                type="password"
                maxLength={8}
                value={newPinInput}
                onChange={(e) => setNewPinInput(e.target.value)}
                placeholder="Enter new 4-digit PIN..."
                className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-xl px-4 py-2.5 font-mono text-sm text-slate-900 focus:outline-none focus:border-amber-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 gold-btn-gradient text-slate-950 font-black text-sm rounded-2xl shadow-xs"
            >
              Update Owner PIN
            </button>
          </form>

          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={resetAllDemoData}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo User Cache</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
