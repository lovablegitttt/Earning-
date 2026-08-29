import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PayoutMethod } from '../../types';
import { triggerHaptic } from '../../services/telegram';
import {
  CreditCard,
  Send,
  History,
  TrendingDown,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  ShieldCheck,
  Smartphone,
  Coins,
} from 'lucide-react';

export const WalletView: React.FC = () => {
  const {
    balanceCoins,
    balanceUsd,
    monetagConfig,
    transactions,
    withdrawals,
    submitWithdrawal,
    showToast,
  } = useApp();

  const [selectedMethod, setSelectedMethod] = useState<PayoutMethod>('usdt_trc20');
  const [amountInput, setAmountInput] = useState<string>('10.00');
  const [addressInput, setAddressInput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const minWithdrawalUsd = (monetagConfig.minWithdrawalCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2);

  const methods: { id: PayoutMethod; label: string; icon: string; subtitle: string; placeholder: string; helper: string }[] = [
    {
      id: 'usdt_trc20',
      label: 'USDT TRC20',
      icon: '💵',
      subtitle: 'Instant crypto',
      placeholder: 'e.g. TXyz...abc',
      helper: 'Enter your USDT TRC20 wallet address',
    },
    {
      id: 'paypal',
      label: 'PayPal',
      icon: '🅿️',
      subtitle: 'Email account',
      placeholder: 'e.g. user@gmail.com',
      helper: 'Enter your verified PayPal email address',
    },
    {
      id: 'mobile_topup',
      label: 'Mobile Top-Up',
      icon: '📱',
      subtitle: 'Recharge phone',
      placeholder: 'e.g. +1 555 123 4567',
      helper: 'Enter mobile phone number with country code',
    },
    {
      id: 'ton',
      label: 'TON Wallet',
      icon: '💎',
      subtitle: 'Tonkeeper / TG',
      placeholder: 'e.g. EQBvW8...Us1eP',
      helper: 'Enter your Telegram TON wallet address',
    },
  ];

  const currentMethodConfig = methods.find((m) => m.id === selectedMethod) || methods[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const amountNum = parseFloat(amountInput);
    if (isNaN(amountNum) || amountNum <= 0) {
      setErrorMsg('Please enter a valid cashout amount.');
      return;
    }

    if (amountNum > balanceUsd) {
      setErrorMsg(`Insufficient balance. You currently have $${balanceUsd.toFixed(2)}.`);
      return;
    }

    if (amountNum < Number(minWithdrawalUsd)) {
      setErrorMsg(`Minimum cashout is $${minWithdrawalUsd}.`);
      return;
    }

    if (!addressInput.trim()) {
      setErrorMsg(`Please enter your ${currentMethodConfig.label} destination details.`);
      return;
    }

    const coinsToDeduct = Math.round(amountNum * monetagConfig.exchangeRateCoinsPerUsd);
    const result = submitWithdrawal(coinsToDeduct, selectedMethod, addressInput);
    if (result.success) {
      setAddressInput('');
    } else {
      setErrorMsg(result.message);
    }
  };

  const setMaxAmount = () => {
    setAmountInput(balanceUsd.toFixed(2));
  };

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* 1. Main Withdrawal Form Card (Exact matching IMG_8483.png) */}
      <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow space-y-4">
        {/* Payment Method Selector */}
        <div>
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <CreditCard className="w-4 h-4 text-amber-600" />
            <span>Payment Method</span>
          </label>

          <div className="grid grid-cols-2 gap-2">
            {methods.map((method) => {
              const isSelected = selectedMethod === method.id;

              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => {
                    triggerHaptic('light');
                    setSelectedMethod(method.id);
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                    isSelected
                      ? 'bg-[#FAF7EE] border-amber-400 shadow-xs ring-1 ring-amber-400'
                      : 'bg-white border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-amber-100/70 flex items-center justify-center text-base shrink-0">
                    {method.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {method.label}
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      {method.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Amount Input */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-[11px] font-black text-slate-700 uppercase tracking-wider">
              AMOUNT
            </label>
            <button
              type="button"
              onClick={setMaxAmount}
              className="text-[11px] font-bold text-amber-700 hover:text-amber-800 underline"
            >
              Set Max
            </button>
          </div>

          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
              $
            </span>
            <input
              type="number"
              step="0.01"
              min={minWithdrawalUsd}
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder="Enter amount (e.g. 10.00)"
              className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-2xl pl-8 pr-4 py-3 text-sm font-extrabold text-slate-900 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
            />
          </div>

          <div className="text-[10.5px] text-slate-500 font-medium">
            Available balance: ${balanceUsd.toFixed(2)} · Min ${minWithdrawalUsd}
          </div>
        </div>

        {/* Wallet Address Input */}
        <div className="space-y-1">
          <label className="text-[11px] font-black text-slate-700 uppercase tracking-wider">
            WALLET ADDRESS / ACCOUNT
          </label>

          <input
            type="text"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            placeholder={currentMethodConfig.placeholder}
            className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-2xl px-4 py-3 text-xs font-mono text-slate-900 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          />

          <div className="text-[10.5px] text-slate-500 font-medium">
            {currentMethodConfig.helper}
          </div>
        </div>

        {/* Error notification if any */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Submit Request Button (Dark Navy Gradient) */}
        <button
          id="btn-submit-withdrawal"
          type="button"
          onClick={handleSubmit}
          className="w-full py-4 dark-navy-btn hover:opacity-95 text-white font-black text-sm rounded-2xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          <Send className="w-4 h-4 text-white fill-white" />
          <span>Submit Withdrawal Request</span>
        </button>
      </div>

      {/* 2. Payouts History & Status */}
      <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <History className="w-4 h-4 text-amber-600" />
          <span>Withdrawal History</span>
        </h3>

        {withdrawals.length === 0 ? (
          <div className="py-6 text-center text-xs text-slate-400 font-medium">
            No withdrawal requests submitted yet.
          </div>
        ) : (
          <div className="space-y-2.5">
            {withdrawals.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-[#FAF7EE] border border-amber-100 rounded-2xl flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      item.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-700'
                        : item.status === 'pending'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {item.status === 'approved' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : item.status === 'pending' ? (
                      <Clock className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {item.method.toUpperCase()} (${item.amountUsd.toFixed(2)})
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono truncate">
                      {item.walletAddress}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                      item.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : item.status === 'pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
