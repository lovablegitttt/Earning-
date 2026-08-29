import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  Wallet,
  ArrowUpRight,
  Coins,
  Clock,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  CreditCard,
  History,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';

export const WalletView: React.FC = () => {
  const {
    balanceCoins,
    balanceUsd,
    monetagConfig,
    transactions,
    withdrawals,
    setShowWithdrawModal,
  } = useApp();

  const [txFilter, setTxFilter] = useState<'all' | 'earnings' | 'withdrawals'>('all');

  const approxTon = (balanceUsd / 5.5).toFixed(3);
  const approxStars = Math.round(balanceUsd * 50);

  const filteredTransactions = transactions.filter((tx) => {
    if (txFilter === 'earnings') return tx.type !== 'withdrawal';
    if (txFilter === 'withdrawals') return tx.type === 'withdrawal';
    return true;
  });

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* Wallet Balance Hero Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border border-slate-800 rounded-3xl p-5 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Wallet className="w-4 h-4 text-emerald-400" />
            <span>My Earning Vault</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] font-bold border border-cyan-500/30">
            1000 Coins = $1.00 USD
          </span>
        </div>

        <div className="flex items-baseline gap-2 mb-1">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            {balanceCoins.toLocaleString()}
          </h1>
          <span className="text-amber-400 font-bold text-lg">COINS</span>
        </div>

        {/* Currency Conversions Grid */}
        <div className="grid grid-cols-3 gap-2 my-4 pt-2 border-t border-slate-800 text-center font-mono">
          <div className="p-2 bg-slate-800/50 rounded-2xl border border-slate-700/40">
            <div className="text-[10px] text-slate-400 font-sans">USD Value</div>
            <div className="text-xs font-bold text-emerald-400">${balanceUsd.toFixed(2)}</div>
          </div>
          <div className="p-2 bg-slate-800/50 rounded-2xl border border-slate-700/40">
            <div className="text-[10px] text-slate-400 font-sans">TON Crypto</div>
            <div className="text-xs font-bold text-cyan-400">~{approxTon} TON</div>
          </div>
          <div className="p-2 bg-slate-800/50 rounded-2xl border border-slate-700/40">
            <div className="text-[10px] text-slate-400 font-sans">Stars</div>
            <div className="text-xs font-bold text-amber-400">~{approxStars} ⭐</div>
          </div>
        </div>

        {/* Request Cashout CTA Button */}
        <button
          id="btn-open-withdraw-modal"
          onClick={() => {
            triggerHaptic('medium');
            setShowWithdrawModal(true);
          }}
          className="w-full py-3.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          <ArrowUpRight className="w-5 h-5 text-slate-950" />
          <span>Request Payout / Withdrawal</span>
        </button>

        <div className="mt-2.5 text-center text-[10px] text-slate-400 font-mono">
          Minimum Cashout: {monetagConfig.minWithdrawalCoins} Coins ($
          {(monetagConfig.minWithdrawalCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2)})
        </div>
      </div>

      {/* Payout Channels Supported */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
          <CreditCard className="w-4 h-4 text-cyan-400" />
          <span>Supported Payout Networks</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div className="p-2.5 rounded-2xl bg-slate-850 border border-slate-800 flex items-center gap-2">
            <span className="text-lg">💎</span>
            <div>
              <div className="text-xs font-bold text-slate-200">TON Wallet</div>
              <div className="text-[10px] text-slate-400">Tonkeeper/Telegram</div>
            </div>
          </div>

          <div className="p-2.5 rounded-2xl bg-slate-850 border border-slate-800 flex items-center gap-2">
            <span className="text-lg">💵</span>
            <div>
              <div className="text-xs font-bold text-slate-200">USDT (TRC-20)</div>
              <div className="text-[10px] text-slate-400">Stablecoin</div>
            </div>
          </div>

          <div className="p-2.5 rounded-2xl bg-slate-850 border border-slate-800 flex items-center gap-2">
            <span className="text-lg">⭐</span>
            <div>
              <div className="text-xs font-bold text-slate-200">Telegram Stars</div>
              <div className="text-[10px] text-slate-400">In-App Balance</div>
            </div>
          </div>

          <div className="p-2.5 rounded-2xl bg-slate-850 border border-slate-800 flex items-center gap-2">
            <span className="text-lg">🅿️</span>
            <div>
              <div className="text-xs font-bold text-slate-200">Payeer / Binance</div>
              <div className="text-[10px] text-slate-400">Instant transfer</div>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction History Ledger */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider">Transaction Ledger</h3>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-xl text-[10px] font-bold">
            <button
              onClick={() => setTxFilter('all')}
              className={`px-2 py-1 rounded-lg transition-colors ${
                txFilter === 'all' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setTxFilter('earnings')}
              className={`px-2 py-1 rounded-lg transition-colors ${
                txFilter === 'earnings' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Earnings
            </button>
            <button
              onClick={() => setTxFilter('withdrawals')}
              className={`px-2 py-1 rounded-lg transition-colors ${
                txFilter === 'withdrawals' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Payouts
            </button>
          </div>
        </div>

        {/* Transactions list */}
        {filteredTransactions.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 font-mono">
            No transactions found. Watch ads to start earning!
          </div>
        ) : (
          <div className="space-y-2">
            {filteredTransactions.map((tx) => {
              const isWithdrawal = tx.type === 'withdrawal';
              const dateStr = new Date(tx.timestamp).toLocaleDateString([], {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={tx.id}
                  className="p-3 bg-slate-850/60 border border-slate-800 rounded-2xl flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`p-2 rounded-xl shrink-0 ${
                        isWithdrawal
                          ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {isWithdrawal ? (
                        <TrendingDown className="w-4 h-4" />
                      ) : (
                        <TrendingUp className="w-4 h-4" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-200 truncate">
                        {tx.description}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1.5">
                        <span>{dateStr}</span>
                        <span>•</span>
                        <span
                          className={`uppercase font-semibold ${
                            tx.status === 'completed'
                              ? 'text-emerald-400'
                              : tx.status === 'pending'
                              ? 'text-amber-400'
                              : 'text-rose-400'
                          }`}
                        >
                          {tx.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div
                      className={`text-xs font-bold font-mono ${
                        isWithdrawal ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                    >
                      {isWithdrawal ? '' : '+'}
                      {tx.amountCoins} Coins
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {isWithdrawal ? '-' : '+'}${Math.abs(tx.amountUsd).toFixed(2)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
