import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MonetagConfig } from '../../types';
import {
  ShieldAlert,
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
  HelpCircle,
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
    showToast,
  } = useApp();

  const [formConfig, setFormConfig] = useState<MonetagConfig>(monetagConfig);
  const [activeTab, setActiveTab] = useState<'analytics' | 'monetag' | 'withdrawals' | 'economy'>('analytics');

  const handleSaveMonetag = (e: React.FormEvent) => {
    e.preventDefault();
    updateMonetagConfig(formConfig);
  };

  const pendingWithdrawals = withdrawals.filter((w) => w.status === 'pending');
  const pastWithdrawals = withdrawals.filter((w) => w.status !== 'pending');

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* Admin Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/70 border border-slate-800 rounded-3xl p-5 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-100">Owner Monetization Center</h1>
              <p className="text-xs text-slate-400">Manage Monetag zones, revenue splits &amp; payouts</p>
            </div>
          </div>

          <button
            id="btn-open-bot-guide"
            onClick={() => setShowBotSetupModal(true)}
            className="py-1.5 px-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Bot className="w-4 h-4 text-cyan-400" />
            <span>Bot Setup</span>
          </button>
        </div>

        {/* Financial KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
          <div className="p-3 bg-slate-850/80 rounded-2xl border border-slate-700/60">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Ad Views</div>
            <div className="text-lg font-extrabold text-slate-100 font-mono mt-0.5">
              {ownerAnalytics.totalPlatformImpressions.toLocaleString()}
            </div>
            <div className="text-[9px] text-cyan-400 font-mono">Impressions</div>
          </div>

          <div className="p-3 bg-slate-850/80 rounded-2xl border border-slate-700/60">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Est. Gross Revenue</div>
            <div className="text-lg font-extrabold text-emerald-400 font-mono mt-0.5">
              ${ownerAnalytics.estimatedGrossRevenueUsd.toFixed(2)}
            </div>
            <div className="text-[9px] text-slate-400 font-mono">@{monetagConfig.cpmEstimateUsd} CPM</div>
          </div>

          <div className="p-3 bg-slate-850/80 rounded-2xl border border-slate-700/60">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Owner Net Profit</div>
            <div className="text-lg font-extrabold text-purple-400 font-mono mt-0.5">
              ${ownerAnalytics.netOwnerProfitUsd.toFixed(2)}
            </div>
            <div className="text-[9px] text-purple-300 font-mono">{monetagConfig.ownerRevenueSharePercent}% Margin</div>
          </div>

          <div className="p-3 bg-slate-850/80 rounded-2xl border border-slate-700/60">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Pending Cashouts</div>
            <div className="text-lg font-extrabold text-amber-400 font-mono mt-0.5">
              {pendingWithdrawals.length}
            </div>
            <div className="text-[9px] text-slate-400 font-mono">${ownerAnalytics.totalPaidOutUsd.toFixed(2)} Paid</div>
          </div>
        </div>
      </div>

      {/* Admin Tab Controls */}
      <div className="flex border-b border-slate-800 bg-slate-900 rounded-2xl p-1 gap-1">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'analytics'
              ? 'bg-purple-500 text-slate-950 shadow-md font-extrabold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Analytics &amp; Split
        </button>
        <button
          onClick={() => setActiveTab('monetag')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'monetag'
              ? 'bg-purple-500 text-slate-950 shadow-md font-extrabold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Monetag Zones
        </button>
        <button
          onClick={() => setActiveTab('withdrawals')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all relative ${
            activeTab === 'withdrawals'
              ? 'bg-purple-500 text-slate-950 shadow-md font-extrabold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <span>Payouts</span>
          {pendingWithdrawals.length > 0 && (
            <span className="ml-1 px-1.5 py-0.2 bg-pink-500 text-white font-extrabold text-[9px] rounded-full">
              {pendingWithdrawals.length}
            </span>
          )}
        </button>
      </div>

      {/* Tab: Analytics & Revenue Split */}
      {activeTab === 'analytics' && (
        <div className="space-y-3">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Revenue Sharing Architecture (Win-Win Model)</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Monetag pays you as the bot owner for every 1,000 ad impressions (CPM). You share a portion of this revenue with users to keep retention high while retaining the remaining profit.
            </p>

            {/* Split Visualization Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-purple-400">Owner Net Profit ({monetagConfig.ownerRevenueSharePercent}%)</span>
                <span className="text-emerald-400">User Rewards Pool ({100 - monetagConfig.ownerRevenueSharePercent}%)</span>
              </div>
              <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden flex">
                <div
                  className="h-full bg-purple-500"
                  style={{ width: `${monetagConfig.ownerRevenueSharePercent}%` }}
                />
                <div
                  className="h-full bg-emerald-500"
                  style={{ width: `${100 - monetagConfig.ownerRevenueSharePercent}%` }}
                />
              </div>
            </div>

            {/* Config slider */}
            <div className="mt-4 pt-3 border-t border-slate-800">
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-300">
                  Adjust Owner Revenue Share %
                </label>
                <span className="text-sm font-extrabold text-purple-400">
                  {formConfig.ownerRevenueSharePercent}%
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                step="5"
                value={formConfig.ownerRevenueSharePercent}
                onChange={(e) =>
                  setFormConfig({ ...formConfig, ownerRevenueSharePercent: Number(e.target.value) })
                }
                className="w-full accent-purple-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>10% (High User Incentives)</span>
                <span>50% (Equal Split)</span>
                <span>80% (Max Owner Margin)</span>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => updateMonetagConfig({ ownerRevenueSharePercent: formConfig.ownerRevenueSharePercent })}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl shadow-md transition-colors"
                >
                  Save Revenue Split
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Monetag Zone Configuration */}
      {activeTab === 'monetag' && (
        <form onSubmit={handleSaveMonetag} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-cyan-400" />
              <span>Monetag Ad Zones &amp; Smartlinks</span>
            </h3>
            <a
              href="https://monetag.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-cyan-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>Monetag Panel</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Rewarded Interstitial Zone ID (Telegram Mini App Video)
            </label>
            <input
              type="text"
              value={formConfig.rewardedZoneId}
              onChange={(e) => setFormConfig({ ...formConfig, rewardedZoneId: e.target.value })}
              placeholder="e.g. 8872914"
              className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 font-mono text-xs focus:outline-none focus:border-purple-400"
            />
            <span className="text-[10px] text-slate-400 mt-0.5 block">
              Created in Monetag Publisher Dashboard &rarr; Ad Formats &rarr; Rewarded Interstitial.
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Direct Link / SmartLink URL
            </label>
            <input
              type="url"
              value={formConfig.directSmartlinkUrl}
              onChange={(e) => setFormConfig({ ...formConfig, directSmartlinkUrl: e.target.value })}
              placeholder="https://otieufta.com/4/xxxxxxx"
              className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 font-mono text-xs focus:outline-none focus:border-purple-400"
            />
            <span className="text-[10px] text-slate-400 mt-0.5 block">
              High-yield Monetag Direct Smartlink used for Quest Wall &amp; sponsor tasks.
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Estimated CPM ($)
              </label>
              <input
                type="number"
                step="0.1"
                value={formConfig.cpmEstimateUsd}
                onChange={(e) => setFormConfig({ ...formConfig, cpmEstimateUsd: Number(e.target.value) })}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 font-mono text-xs focus:outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Ad Cooldown (Seconds)
              </label>
              <input
                type="number"
                value={formConfig.adCooldownSeconds}
                onChange={(e) => setFormConfig({ ...formConfig, adCooldownSeconds: Number(e.target.value) })}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 font-mono text-xs focus:outline-none focus:border-purple-400"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={resetAllDemoData}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-slate-200 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all active:scale-95"
            >
              Save Monetag Settings
            </button>
          </div>
        </form>
      )}

      {/* Tab: Payouts & Withdrawal Approvals */}
      {activeTab === 'withdrawals' && (
        <div className="space-y-3">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>Pending User Cashout Requests ({pendingWithdrawals.length})</span>
            </h3>

            {pendingWithdrawals.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500 font-mono">
                No pending withdrawals. All requests are up to date!
              </div>
            ) : (
              <div className="space-y-2.5">
                {pendingWithdrawals.map((req) => (
                  <div
                    key={req.id}
                    className="p-3.5 bg-slate-850 border border-slate-800 rounded-2xl flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                          <span>@{req.username}</span>
                          <span className="text-[10px] text-slate-400 font-mono">ID: {req.userId}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono">
                          Method: <span className="text-cyan-400 font-bold uppercase">{req.method}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-extrabold text-emerald-400 font-mono">
                          ${req.amountUsd.toFixed(2)} USD
                        </div>
                        <div className="text-[10px] text-amber-400 font-mono">
                          {req.amountCoins} Coins
                        </div>
                      </div>
                    </div>

                    <div className="p-2 bg-slate-900 rounded-xl font-mono text-[10px] text-slate-300 break-all border border-slate-800">
                      <span className="text-slate-500">Address: </span>
                      {req.walletAddress}
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        onClick={() => rejectWithdrawal(req.id)}
                        className="px-3 py-1.5 bg-rose-950/50 hover:bg-rose-900/50 text-rose-300 border border-rose-500/30 text-xs font-bold rounded-xl flex items-center gap-1 transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Reject &amp; Refund</span>
                      </button>

                      <button
                        onClick={() => approveWithdrawal(req.id)}
                        className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl flex items-center gap-1 shadow-md shadow-emerald-500/20 transition-all active:scale-95"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />
                        <span>Approve &amp; Mark Paid</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Past Approved Payouts */}
          {pastWithdrawals.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Processed Payout History
              </h4>
              <div className="space-y-1.5">
                {pastWithdrawals.map((req) => (
                  <div
                    key={req.id}
                    className="p-2.5 bg-slate-850/60 rounded-xl border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-200">@{req.username}</div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {req.method.toUpperCase()} &bull; {req.transactionHash || 'Processed'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-300 font-mono">${req.amountUsd.toFixed(2)}</div>
                      <span
                        className={`text-[9px] uppercase font-bold ${
                          req.status === 'approved' ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
