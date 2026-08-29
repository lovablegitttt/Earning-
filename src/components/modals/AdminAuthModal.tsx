import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  ShieldCheck,
  Lock,
  X,
  KeyRound,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';

export const AdminAuthModal: React.FC = () => {
  const {
    showAdminAuthModal,
    setShowAdminAuthModal,
    unlockAdmin,
    setActiveView,
    adminPin,
  } = useApp();

  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState(false);

  if (!showAdminAuthModal) return null;

  const handleKeyClick = (digit: string) => {
    triggerHaptic('light');
    if (pinInput.length < 6) {
      const newPin = pinInput + digit;
      setPinInput(newPin);
      setError(false);

      if (newPin.length >= 4) {
        // Auto-check if matches
        const ok = unlockAdmin(newPin);
        if (ok) {
          triggerHaptic('success');
          setActiveView('admin');
        } else if (newPin.length >= 6) {
          triggerHaptic('error');
          setError(true);
        }
      }
    }
  };

  const handleBackspace = () => {
    triggerHaptic('light');
    setPinInput((prev) => prev.slice(0, -1));
    setError(false);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = unlockAdmin(pinInput);
    if (ok) {
      triggerHaptic('success');
      setActiveView('admin');
    } else {
      triggerHaptic('error');
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-[32px] max-w-sm w-full p-6 border border-amber-900/10 shadow-2xl space-y-4 relative">
        {/* Close Button */}
        <button
          onClick={() => {
            triggerHaptic('light');
            setShowAdminAuthModal(false);
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-1.5 pt-1">
          <div className="w-14 h-14 rounded-2xl bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center mx-auto text-amber-700 shadow-xs">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Owner Admin Gate
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Enter your Master PIN to manage Monetag ads, revenue, and payouts.
          </p>
        </div>

        {/* PIN Indicators */}
        <div className="flex justify-center items-center gap-3 my-2">
          {[0, 1, 2, 3].map((idx) => {
            const hasValue = pinInput.length > idx;
            return (
              <div
                key={idx}
                className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                  hasValue
                    ? 'bg-amber-500 border-amber-500 scale-110'
                    : 'border-slate-300 bg-slate-100'
                }`}
              />
            );
          })}
        </div>

        {error && (
          <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold text-center flex items-center justify-center gap-1.5 animate-bounce">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Incorrect PIN. Default is 8888.</span>
          </div>
        )}

        {/* Numeric Keypad */}
        <div className="grid grid-cols-3 gap-2.5 pt-2">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                if (k === 'C') {
                  setPinInput('');
                  setError(false);
                } else if (k === '⌫') {
                  handleBackspace();
                } else {
                  handleKeyClick(k);
                }
              }}
              className="py-3.5 rounded-2xl bg-[#FAF7EE] hover:bg-[#F2EBD9] border border-amber-200/70 text-slate-900 font-black text-lg shadow-xs active:scale-95 transition-all"
            >
              {k}
            </button>
          ))}
        </div>

        {/* Unlock Button */}
        <button
          type="button"
          onClick={handleManualSubmit}
          className="w-full py-3.5 gold-btn-gradient text-slate-950 font-black text-sm rounded-2xl shadow-sm flex items-center justify-center gap-2 active:scale-98"
        >
          <KeyRound className="w-4 h-4 text-slate-950" />
          <span>Unlock Owner Center</span>
        </button>

        <div className="text-center text-[10.5px] text-slate-400 font-medium">
          Owner access is restricted. Default PIN: <span className="font-mono font-bold text-amber-700">8888</span>
        </div>
      </div>
    </div>
  );
};
