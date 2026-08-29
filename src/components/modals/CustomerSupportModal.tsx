import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  MessageCircle,
  X,
  Send,
  HelpCircle,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export const CustomerSupportModal: React.FC = () => {
  const { showSupportModal, setShowSupportModal, showToast } = useApp();
  const [ticketMessage, setTicketMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!showSupportModal) return null;

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketMessage.trim()) return;
    triggerHaptic('success');
    setSubmitted(true);
    showToast('Support ticket sent to moderators!', 'success');
    setTimeout(() => {
      setSubmitted(false);
      setTicketMessage('');
      setShowSupportModal(false);
    }, 2000);
  };

  const faqs = [
    {
      q: 'How do I earn money on PayPlus?',
      a: 'Watch full video ads in the Ads tab, complete micro-tasks, and invite friends to earn 15% revenue share.',
    },
    {
      q: 'What is the minimum withdrawal?',
      a: 'Minimum payout is $10.00 directly to USDT TRC20, PayPal, Mobile Top-Up, or TON Wallet.',
    },
    {
      q: 'When do I get paid after requesting a withdrawal?',
      a: 'Withdrawals are processed automatically by the owner within 1-24 hours.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-[32px] max-w-md w-full p-6 border border-amber-900/10 shadow-2xl space-y-4 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            triggerHaptic('light');
            setShowSupportModal(false);
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-1 pt-1">
          <div className="w-13 h-13 rounded-2xl bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center mx-auto text-amber-700 shadow-xs">
            <MessageCircle className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Customer Support &amp; Help Desk
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            We are available 24/7 to assist with ads, tasks, and payouts.
          </p>
        </div>

        {/* Telegram Direct Support Link */}
        <a
          href="https://t.me/PayPlusSupport"
          target="_blank"
          rel="noreferrer"
          className="block p-3.5 rounded-2xl bg-[#FAF7EE] border border-amber-200 hover:border-amber-300 transition-all flex items-center justify-between text-slate-900 shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold text-sm">
              ✈️
            </div>
            <div>
              <div className="text-xs font-black text-slate-900">Official Telegram Support</div>
              <div className="text-[10.5px] text-slate-500">@PayPlusSupport · Fast response</div>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-slate-400" />
        </a>

        {/* FAQ Section */}
        <div className="space-y-2 pt-1">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>Frequently Asked Questions</span>
          </h3>

          <div className="space-y-2">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl">
                <div className="text-xs font-bold text-slate-900 mb-1">{faq.q}</div>
                <div className="text-[11px] text-slate-600 leading-snug">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Support Ticket Submission */}
        <form onSubmit={handleSubmitTicket} className="space-y-2 pt-1">
          <label className="text-[11px] font-bold text-slate-700 block">
            Send Message to Support Team
          </label>
          <textarea
            rows={3}
            value={ticketMessage}
            onChange={(e) => setTicketMessage(e.target.value)}
            placeholder="Describe your question or issue with video ads / withdrawals..."
            className="w-full bg-[#FAF7EE] border border-slate-200/80 rounded-2xl p-3 text-xs text-slate-900 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          />

          <button
            type="submit"
            disabled={submitted || !ticketMessage.trim()}
            className="w-full py-3.5 gold-btn-gradient text-slate-950 font-black text-sm rounded-2xl shadow-xs flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {submitted ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Ticket Submitted!</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-slate-950 fill-slate-950" />
                <span>Submit Ticket</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
