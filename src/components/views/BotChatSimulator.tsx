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
      text: `👋 Welcome to <b>PayPlus Bot</b>, ${user.first_name}!\n\n💰 Earn real cash and crypto rewards by watching high-paying video ads & completing tasks powered by Monetag.\n\n🎁 <b>Welcome Bonus:</b> $0.40 has been added to your balance!`,
      timestamp: nowTime(),
      buttons: [
        {
          label: '🚀 Open PayPlus App',
          action: () => {
            triggerHaptic('medium');
            setActiveView('earn');
          },
          isWebApp: true,
        },
        {
          label: '🎬 Watch Monetag Ad ($0.30)',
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
          text: `👋 Hey ${user.first_name}! Tap below to launch your Mini App or watch video ads instantly:`,
          timestamp: nowTime(),
          buttons: [
            {
              label: '🚀 Open PayPlus App',
              action: () => setActiveView('earn'),
              isWebApp: true,
            },
            {
              label: '👥 Invite Friends ($0.75 each)',
              action: () => setActiveView('friends'),
            },
          ],
        };
        break;

      case '/earn':
        botResponse = {
          id: `msg_b_${Date.now()}`,
          sender: 'bot',
          text: `⚡ <b>Instant Earning Options:</b>\n\n1. Watch Monetag Video Ad (+$0.30)\n2. Complete Partner Telegram Tasks\n3. Spin Daily Bonus Wheel`,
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

      case '/wallet':
      case '/balance':
        botResponse = {
          id: `msg_b_${Date.now()}`,
          sender: 'bot',
          text: `💳 <b>Your Current Balance:</b>\n\n• <b>$${balanceUsd.toFixed(2)} USD</b> (${balanceCoins.toLocaleString()} Coins)\n\nCashout anytime to USDT TRC20, PayPal, Mobile Top-Up, or TON Wallet!`,
          timestamp: nowTime(),
          buttons: [
            {
              label: '💼 Open Wallet & Cashout',
              action: () => setActiveView('wallet'),
            },
          ],
        };
        break;

      case '/invite':
        botResponse = {
          id: `msg_b_${Date.now()}`,
          sender: 'bot',
          text: `👥 <b>Referral Program:</b>\n\nShare your link with friends. You earn:\n• $0.75 per friend joined\n• 15% Lifetime ad commission!`,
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
        text: `👋 Welcome to <b>PayPlus Bot</b>, ${user.first_name}!\n\n💰 Earn real cash and crypto rewards by watching video ads & completing tasks powered by Monetag.`,
        timestamp: nowTime(),
        buttons: [
          {
            label: '🚀 Open PayPlus App',
            action: () => setActiveView('earn'),
            isWebApp: true,
          },
        ],
      },
    ]);
  };

  return (
    <div className="flex flex-col h-[640px] bg-white border border-amber-900/10 rounded-[32px] overflow-hidden soft-card-shadow animate-in fade-in duration-300">
      {/* Bot Chat Header */}
      <div className="px-5 py-3.5 bg-[#FAF7EE] border-b border-amber-200/70 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center text-amber-700 font-bold shadow-xs">
              <Bot className="w-5 h-5" />
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 absolute bottom-0 right-0 border-2 border-white" />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-extrabold text-sm text-slate-900">PayPlus Bot</h3>
              <span className="px-1.5 py-0.2 bg-amber-100 text-amber-800 font-extrabold text-[9px] rounded-full uppercase border border-amber-200">
                bot
              </span>
            </div>
            <p className="text-[11px] text-emerald-600 font-medium">online &bull; monetag ad verified</p>
          </div>
        </div>

        <button
          onClick={handleResetChat}
          className="p-2 rounded-xl bg-white border border-amber-200 text-slate-500 hover:text-slate-900 transition-colors shadow-xs"
          title="Restart Bot Simulation"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Command Bar */}
      <div className="px-3 py-2 bg-[#FAF7EE]/60 border-b border-amber-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
        <button
          onClick={() => handleCommand('/start')}
          className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-800 border border-amber-200 font-mono font-bold rounded-lg shrink-0 transition-colors shadow-xs"
        >
          /start
        </button>
        <button
          onClick={() => handleCommand('/earn')}
          className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-800 border border-amber-200 font-mono font-bold rounded-lg shrink-0 transition-colors shadow-xs"
        >
          /earn
        </button>
        <button
          onClick={() => handleCommand('/balance')}
          className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-800 border border-amber-200 font-mono font-bold rounded-lg shrink-0 transition-colors shadow-xs"
        >
          /balance
        </button>
        <button
          onClick={() => handleCommand('/invite')}
          className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-800 border border-amber-200 font-mono font-bold rounded-lg shrink-0 transition-colors shadow-xs"
        >
          /invite
        </button>
      </div>

      {/* Chat Messages Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF7EE]/30">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-[20px] p-3.5 text-xs shadow-xs ${
                  isUser
                    ? 'dark-navy-btn text-white rounded-tr-none'
                    : 'bg-white border border-amber-900/10 text-slate-800 rounded-tl-none'
                }`}
              >
                <div
                  className="leading-relaxed whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: msg.text }}
                />
                <div
                  className={`text-[9px] text-right mt-1.5 font-mono ${
                    isUser ? 'text-slate-300' : 'text-slate-400'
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
                      className={`w-full py-2.5 px-3 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-98 ${
                        btn.isWebApp
                          ? 'gold-btn-gradient text-slate-950 shadow-amber-500/20'
                          : 'bg-white hover:bg-slate-50 text-slate-800 border border-amber-200'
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
      <form onSubmit={handleSend} className="p-3 bg-white border-t border-amber-200/70 flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Send a message or command (e.g. /earn)..."
          className="flex-1 bg-[#FAF7EE] border border-amber-200 rounded-2xl px-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-400"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="p-2.5 rounded-2xl gold-btn-gradient text-slate-950 font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
        >
          <Send className="w-4 h-4 text-slate-950" />
        </button>
      </form>
    </div>
  );
};
