import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PayoutMethod } from '../../types';
import { triggerHaptic } from '../../services/telegram';
import {
  X,
  Wallet,
  ArrowRight,
  Coins,
  AlertCircle,
  HelpCircle,
  CreditCard,
  CheckCircle2,
} from 'lucide-react';

export const WithdrawModal: React.FC = () => {
  const {
    balanceCoins,
    balanceUsd,
    monetagConfig,
    showWithdrawModal,
    setShowWithdrawModal,
    submitWithdrawal,
  } = useApp();

  const [selectedMethod, setSelectedMethod] = useState<PayoutMethod>('usdt_trc20');
  const [withdrawAmountUsd, setWithdrawAmountUsd] = useState<string>('10.00');
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!showWithdrawModal) return null;

  const minUsd = (monetagConfig.minWithdrawalCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2);

  const methods: { id: PayoutMethod; name: string; icon: string; subtitle: string; placeholder: string }[] = [
    { id: 'usdt_trc20', name: 'USDT TRC20', icon: '💵', subtitle: 'Tether Crypto', placeholder: 'e.g. TXyz...abc' },
    { id: 'paypal', name: 'PayPal', icon: '🅿️', subtitle: 'Global Account', placeholder: 'e.g. user@gmail.com' },
    { id: 'mobile_topup', name: 'Mobile Top-Up', icon: '📱', subtitle: 'Phone Recharge', placeholder: 'e.g. +1 555 123 4567' },
    { id: 'ton', name: 'TON Network', icon: '💎', subtitle: 'Telegram Wallet', placeholder: 'e.g. EQBvW8...Us1eP' },
  ];

  const handleMax = () => {
    setWithdrawAmountUsd(balanceUsd.toFixed(2));
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const numAmount = parseFloat(withdrawAmountUsd);
    if (isNaN(numAmount) || numAmount <= 0) {
      setErrorMsg('Please enter a valid amount.');
      return;
    }

    if (numAmount < Number(minUsd)) {
      setErrorMsg(`Minimum cashout is $${minUsd}`);
      return;
    }

    if (numAmount > balanceUsd) {
      setErrorMsg(`Insufficient balance. You currently have $${balanceUsd.toFixed(2)}.`);
      return;
    }

    if (!walletAddress.trim()) {
      setErrorMsg('Please enter your recipient address or account.');
      return;
    }

    const coinsToDeduct = Math.round(numAmount * monetagConfig.exchangeRateCoinsPerUsd);
    const res = submitWithdrawal(coinsToDeduct, selectedMethod, walletAddress);
    if (res.success) {
      setShowWithdrawModal(false);
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white border border-amber-900/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#FAF7EE] border-b border-amber-200/70">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center font-bold shadow-xs">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base text-slate-900">Request Withdrawal</h3>
              <p className="text-xs text-slate-500 font-medium">Instant payout from Monetag ad rewards</p>
            </div>
          </div>

          <button
            id="btn-close-withdraw-modal"
            onClick={() => setShowWithdrawModal(false)}
            className="p-1.5 rounded-xl bg-white border border-amber-200 text-slate-500 hover:text-slate-800 transition-colors shadow-xs"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4">
          {/* Current Balance Pill */}
          <div className="p-3.5 bg-[#FAF7EE] border border-amber-200/80 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-amber-600" />
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">Available Balance</div>
                <div className="font-black text-slate-900 text-sm font-mono">
                  ${balanceUsd.toFixed(2)}{' '}
                  <span className="text-slate-500 font-normal text-xs">
                    ({balanceCoins.toLocaleString()} Coins)
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleMax}
              className="px-2.5 py-1 gold-btn-gradient text-slate-950 text-xs font-black rounded-lg shadow-xs"
            >
              USE MAX
            </button>
          </div>

          {/* Select Payment Method */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
              Choose Payment Method
            </label>
            <div className="grid grid-cols-2 gap-2">
              {methods.map((m) => {
                const isSelected = selectedMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic('light');
                      setSelectedMethod(m.id);
                    }}
                    className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all ${
                      isSelected
                        ? 'bg-[#FAF7EE] border-amber-400 font-bold shadow-xs'
                        : 'bg-white border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-lg shrink-0">{m.icon}</span>
                    <div className="min-w-0">
                      <div className="font-black text-xs text-slate-900 truncate">
                        {m.name}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">{m.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-black text-slate-700 uppercase tracking-wider">
                Withdraw Amount (USD)
              </label>
              <span className="text-[11px] text-slate-500">
                Min: ${minUsd}
              </span>
            </div>

            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                $
              </span>
              <input
                id="input-withdraw-coins"
                type="number"
                step="0.01"
                min={minUsd}
                max={balanceUsd}
                value={withdrawAmountUsd}
                onChange={(e) => setWithdrawAmountUsd(e.target.value)}
                className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-2xl pl-8 pr-4 py-3 text-slate-900 font-black text-base focus:outline-none focus:border-amber-400"
                placeholder="10.00"
              />
            </div>
          </div>

          {/* Wallet Address / Recipient Input */}
          <div>
            <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
              Recipient Address / Account
            </label>
            <input
              id="input-wallet-address"
              type="text"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              placeholder="Enter destination wallet or account email..."
              className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-2xl px-4 py-3 text-slate-900 text-xs font-mono focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Error notice */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Information Notice */}
          <div className="p-3 rounded-2xl bg-[#FAF7EE] border border-amber-200/70 text-[11px] text-slate-600 flex items-start gap-2">
            <HelpCircle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
            <span>
              Payouts are verified and sent within 1-24 hours directly from Monetag ad revenues.
            </span>
          </div>

          {/* Submit Button */}
          <button
            id="btn-submit-payout"
            type="submit"
            disabled={balanceUsd < Number(minUsd)}
            className={`w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 ${
              balanceUsd < Number(minUsd)
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'gold-btn-gradient text-slate-950 shadow-amber-500/20'
            }`}
          >
            <span>Submit Withdrawal Request</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </form>
      </div>
    </div>
  );
};
