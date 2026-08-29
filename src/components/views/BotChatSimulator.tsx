import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import {
  Bot,
  Send,
  Sparkles,
  Coins,
  ArrowUpRight,
  ExternalLink,
  Users,
  Play,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  buttons?: Array<{ label: string; action: () => void; isWebApp?: boolean }>;
}

export const BotChatSimulator: React.FC = () => {
  const { user, balanceCoins, balanceUsd, setActiveView, startAdWatch, setShowWithdrawModal } = useApp();
  const [inputText, setInputText] = useState('');

  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_1',
      sender: 'bot',
      text: `👋 Welcome to <b>Monetag Earn Bot</b>, ${user.first_name}!\n\n💰 Earn real cash and crypto rewards by watching high-paying sponsored ads & completing quick tasks powered by Monetag.\n\n🎁 <b>Welcome Bonus:</b> 350 Coins ($0.35 USD) have been added to your vault!`,
      timestamp: nowTime(),
      buttons: [
        {
          label: '🚀 Open Mini App',
          action: () => {
            triggerHaptic('medium');
            setActiveView('earn');
          },
          isWebApp: true,
        },
        {
          label: '🎬 Watch Monetag Ad',
          action: () => {
            triggerHaptic('medium');
            startAdWatch();
          },
        },
      ],
    },
  ]);

  const handleCommand = (cmd: string) => {
    triggerHaptic('light');
    const userMsg: ChatMessage = {
      id: `msg_u_${Date.now()}`,
      sender: 'user',
      text: cmd,
      timestamp: nowTime(),
    };

    let botResponse: ChatMessage;

    switch (cmd.toLowerCase()) {
      case '/start':
        botResponse = {
          id: `msg_b_${Date.now()}`,
          sender: 'bot',
          text: `👋 Hey ${user.first_name}! Tap below to launch your Mini App or watch rewarded ads instantly:`,
          timestamp: nowTime(),
          buttons: [
            {
              label: '🚀 Open Monetag Earn App',
              action: () => setActiveView('earn'),
              isWebApp: true,
            },
            {
              label: '👥 Invite Friends (+15%)',
              action: () => setActiveView('friends'),
            },
          ],
        };
        break;

      case '/earn':
        botResponse = {
          id: `msg_b_${Date.now()}`,
          sender: 'bot',
          text: `⚡ <b>Instant Earning Options:</b>\n\n1. Watch Monetag Rewarded Video (+50 Coins)\n2. Spin Lucky Wheel\n3. Complete Smartlink Quests`,
          timestamp: nowTime(),
          buttons: [
            {
              label: '🎬 Watch Video Ad Now',
              action: () => startAdWatch(),
            },
            {
              label: '🎡 Spin Daily Wheel',
              action: () => setActiveView('spin'),
            },
          ],
        };
        break;

      case '/balance':
        botResponse = {
          id: `msg_b_${Date.now()}`,
          sender: 'bot',
          text: `💳 <b>Your Current Vault Balance:</b>\n\n• <b>${balanceCoins.toLocaleString()} Coins</b> (≈ $${balanceUsd.toFixed(2)} USD)\n• Est. Crypto: ~${(balanceUsd / 5.5).toFixed(3)} TON\n\nCashout anytime to TON, USDT, or Telegram Stars!`,
          timestamp: nowTime(),
          buttons: [
            {
              label: '💼 Open Wallet & Cashout',
              action: () => setShowWithdrawModal(true),
            },
          ],
        };
        break;

      case '/invite':
        botResponse = {
          id: `msg_b_${Date.now()}`,
          sender: 'bot',
          text: `👥 <b>Referral Program:</b>\n\nShare your link with friends. You earn:\n• +100 Coins instantly\n• 15% Lifetime commission on every ad they watch!`,
          timestamp: nowTime(),
          buttons: [
            {
              label: '🔗 Get Invite Link',
              action: () => setActiveView('friends'),
            },
          ],
        };
        break;

      default:
        botResponse = {
          id: `msg_b_${Date.now()}`,
          sender: 'bot',
          text: `🤖 Available bot commands:\n/start - Launch Mini App\n/earn - Watch ads & earn\n/balance - Check earnings\n/invite - Referral link & share`,
          timestamp: nowTime(),
        };
    }

    setMessages((prev) => [...prev, userMsg, botResponse]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    handleCommand(inputText.trim());
    setInputText('');
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'msg_1',
        sender: 'bot',
        text: `👋 Welcome to <b>Monetag Earn Bot</b>, ${user.first_name}!\n\n💰 Earn real cash and crypto rewards by watching high-paying sponsored ads & completing quick tasks powered by Monetag.`,
        timestamp: nowTime(),
        buttons: [
          {
            label: '🚀 Open Mini App',
            action: () => setActiveView('earn'),
            isWebApp: true,
          },
        ],
      },
    ]);
  };

  return (
    <div className="flex flex-col h-[640px] bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in duration-300">
      {/* Bot Chat Header */}
      <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-cyan-950/50">
              <Bot className="w-5 h-5" />
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 absolute bottom-0 right-0 border-2 border-slate-900" />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-sm text-slate-100">Monetag Earn Bot</h3>
              <span className="px-1.5 py-0.2 bg-cyan-500/20 text-cyan-400 font-extrabold text-[9px] rounded-full uppercase border border-cyan-500/30">
                bot
              </span>
            </div>
            <p className="text-[11px] text-emerald-400 font-mono">online &bull; ad monetization ready</p>
          </div>
        </div>

        <button
          onClick={handleResetChat}
          className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          title="Restart Bot Simulation"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Command Bar */}
      <div className="px-3 py-2 bg-slate-900/60 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
        <button
          onClick={() => handleCommand('/start')}
          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-mono font-bold rounded-lg shrink-0 transition-colors"
        >
          /start
        </button>
        <button
          onClick={() => handleCommand('/earn')}
          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-mono font-bold rounded-lg shrink-0 transition-colors"
        >
          /earn
        </button>
        <button
          onClick={() => handleCommand('/balance')}
          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-mono font-bold rounded-lg shrink-0 transition-colors"
        >
          /balance
        </button>
        <button
          onClick={() => handleCommand('/invite')}
          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-mono font-bold rounded-lg shrink-0 transition-colors"
        >
          /invite
        </button>
      </div>

      {/* Chat Messages Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs shadow-md ${
                  isUser
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-tr-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}
              >
                <div
                  className="leading-relaxed whitespace-pre-line"
                  dangerouslySetWarningContent={undefined}
                  dangerouslySetInnerHTML={{ __html: msg.text }}
                />
                <div
                  className={`text-[9px] text-right mt-1.5 font-mono ${
                    isUser ? 'text-cyan-200' : 'text-slate-500'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {/* Bot Inline Keyboard Buttons */}
              {msg.buttons && (
                <div className="mt-1.5 flex flex-col gap-1.5 w-full max-w-[85%]">
                  {msg.buttons.map((btn, idx) => (
                    <button
                      key={idx}
                      onClick={btn.action}
                      className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-98 ${
                        btn.isWebApp
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-extrabold shadow-cyan-500/20'
                          : 'bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-700/80'
                      }`}
                    >
                      {btn.isWebApp && <Sparkles className="w-3.5 h-3.5 text-slate-950" />}
                      <span>{btn.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Chat Input Box */}
      <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Send a message or command (e.g. /earn)..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="p-2.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
