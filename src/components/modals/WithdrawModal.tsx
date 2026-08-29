import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PayoutMethod } from '../../types';
import {
  X,
  Wallet,
  ArrowRight,
  Coins,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

export const WithdrawModal: React.FC = () => {
  const {
    balanceCoins,
    monetagConfig,
    showWithdrawModal,
    setShowWithdrawModal,
    submitWithdrawal,
  } = useApp();

  const [selectedMethod, setSelectedMethod] = useState<PayoutMethod>('ton');
  const [withdrawCoins, setWithdrawCoins] = useState<number>(monetagConfig.minWithdrawalCoins);
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!showWithdrawModal) return null;

  const minCoins = monetagConfig.minWithdrawalCoins;
  const minUsd = (minCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2);
  const calculatedUsd = (withdrawCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2);
  
  // Approximate TON conversion ($5.50 / TON)
  const approxTon = (Number(calculatedUsd) / 5.5).toFixed(3);
  // Approximate Stars (1 Star ~ $0.02)
  const approxStars = Math.round(Number(calculatedUsd) * 50);

  const methods: { id: PayoutMethod; name: string; icon: string; network: string; note: string }[] = [
    { id: 'ton', name: 'TON Network', icon: '💎', network: 'The Open Network', note: 'Instant to Tonkeeper/Telegram Wallet' },
    { id: 'usdt_trc20', name: 'USDT (TRC-20)', icon: '💵', network: 'Tron Network', note: 'Global stablecoin payout' },
    { id: 'telegram_stars', name: 'Telegram Stars', icon: '⭐', network: 'Telegram In-App', note: 'Used for Telegram Bot gifts & premium' },
    { id: 'payeer', name: 'Payeer', icon: '🅿️', network: 'USD / EUR Account', note: 'Instant global e-wallet' },
    { id: 'binance_pay', name: 'Binance Pay', icon: '🟡', network: 'Binance UID / Pay ID', note: 'Zero-fee Binance transfer' },
  ];

  const handleMaxCoins = () => {
    setWithdrawCoins(balanceCoins);
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (withdrawCoins < minCoins) {
      setErrorMsg(`Minimum cashout is ${minCoins} Coins ($${minUsd})`);
      return;
    }

    if (withdrawCoins > balanceCoins) {
      setErrorMsg(`Insufficient balance. You have ${balanceCoins} Coins.`);
      return;
    }

    if (!walletAddress.trim()) {
      setErrorMsg('Please enter your recipient address or username.');
      return;
    }

    const res = submitWithdrawal(withdrawCoins, selectedMethod, walletAddress);
    if (res.success) {
      setShowWithdrawModal(false);
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl shadow-cyan-950/50 flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-850 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-100">Withdraw Earnings</h3>
              <p className="text-xs text-slate-400">Cash out coins earned from Monetag ads</p>
            </div>
          </div>

          <button
            id="btn-close-withdraw-modal"
            onClick={() => setShowWithdrawModal(false)}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4">
          {/* Current Balance Pill */}
          <div className="p-3.5 bg-slate-800/60 border border-slate-700/60 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-amber-400 fill-amber-400/20" />
              <div>
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Available to Withdraw</div>
                <div className="font-bold text-slate-100 text-sm">
                  {balanceCoins.toLocaleString()} Coins{' '}
                  <span className="text-slate-400 font-normal">
                    ≈ ${(balanceCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2)} USD
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleMaxCoins}
              className="px-2.5 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 text-xs font-bold rounded-lg transition-colors"
            >
              USE MAX
            </button>
          </div>

          {/* Select Payment Method */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Choose Payout Method
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {methods.map((m) => {
                const isSelected = selectedMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id)}
                    className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all ${
                      isSelected
                        ? 'bg-cyan-950/40 border-cyan-500/80 shadow-sm shadow-cyan-500/20 text-slate-100'
                        : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-xl shrink-0">{m.icon}</span>
                    <div className="min-w-0">
                      <div className="font-bold text-xs flex items-center justify-between">
                        <span>{m.name}</span>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">{m.note}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Withdraw Amount (Coins)
              </label>
              <span className="text-[11px] text-slate-400">
                Min: {minCoins} Coins (${minUsd})
              </span>
            </div>

            <div className="relative">
              <input
                id="input-withdraw-coins"
                type="number"
                min={minCoins}
                max={balanceCoins}
                value={withdrawCoins}
                onChange={(e) => setWithdrawCoins(Number(e.target.value))}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-2xl px-4 py-3 text-slate-100 font-bold text-base focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                placeholder="2000"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-cyan-400">
                ≈ ${calculatedUsd} USD
              </div>
            </div>

            {/* Estimated Crypto/Stars value */}
            <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-400 px-1">
              <span>You will receive approx:</span>
              <span className="text-emerald-400 font-bold">
                {selectedMethod === 'ton' && `~${approxTon} TON`}
                {selectedMethod === 'usdt_trc20' && `$${calculatedUsd} USDT`}
                {selectedMethod === 'telegram_stars' && `${approxStars} Stars ⭐`}
                {selectedMethod === 'payeer' && `$${calculatedUsd} USD`}
                {selectedMethod === 'binance_pay' && `$${calculatedUsd} USDT`}
              </span>
            </div>
          </div>

          {/* Wallet Address / Recipient Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Recipient Address / Account
            </label>
            <input
              id="input-wallet-address"
              type="text"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              placeholder={
                selectedMethod === 'ton'
                  ? 'EQBvW8Z5... (TON Wallet Address or @handle)'
                  : selectedMethod === 'usdt_trc20'
                  ? 'T... (TRC-20 Address)'
                  : selectedMethod === 'telegram_stars'
                  ? '@your_telegram_username'
                  : selectedMethod === 'payeer'
                  ? 'P1000000 (Payeer Account ID)'
                  : 'Binance UID or Pay ID'
              }
              className="w-full bg-slate-800/80 border border-slate-700 rounded-2xl px-4 py-3 text-slate-100 text-sm font-mono focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            />
          </div>

          {/* Error notice */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Information Notice */}
          <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-700/40 text-[11px] text-slate-400 flex items-start gap-2">
            <HelpCircle className="w-4 h-4 shrink-0 text-cyan-400 mt-0.5" />
            <span>
              Payouts are funded directly by Monetag ad revenue. Requests are reviewed and processed to your designated address within 1-24 hours.
            </span>
          </div>

          {/* Submit Button */}
          <button
            id="btn-submit-payout"
            type="submit"
            disabled={balanceCoins < minCoins}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
              balanceCoins < minCoins
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
                : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-cyan-500/25 active:scale-98'
            }`}
          >
            <span>Submit Withdrawal Request</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
