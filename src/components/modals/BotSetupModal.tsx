import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Bot,
  Copy,
  Check,
  ExternalLink,
  Code2,
  ListOrdered,
  Sparkles,
  Terminal,
} from 'lucide-react';

export const BotSetupModal: React.FC = () => {
  const { showBotSetupModal, setShowBotSetupModal, monetagConfig, showToast } = useApp();
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'botfather' | 'code' | 'monetag'>('botfather');

  if (!showBotSetupModal) return null;

  const currentAppUrl = typeof window !== 'undefined' ? window.location.origin : 'https://your-mini-app-url.com';

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    showToast('Copied to clipboard!', 'success');
    setTimeout(() => setCopiedSection(null), 2500);
  };

  const sampleBotCode = `// Telegram Bot Script with Monetag Mini App Integration
// Install dependencies: npm install node-telegram-bot-api dotenv express

const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN_FROM_BOTFATHER';
const WEB_APP_URL = '${currentAppUrl}';

const bot = new TelegramBot(TOKEN, { polling: true });

console.log('🤖 PayPlus Telegram Bot is running...');

// /start command with Inline Mini App Launch Button
bot.onText(/\\/start(.*)/, (msg, match) => {
  const chatId = msg.chat.id;
  const firstName = msg.from.first_name || 'Earner';
  const startParam = match[1] ? match[1].trim() : '';

  const welcomeMessage = \`👋 Welcome, <b>\${firstName}</b>!\\n\\n\` +
    \`💰 Earn daily cash & crypto by watching short video ads and completing micro-tasks.\\n\\n\` +
    \`✨ <b>How it works:</b>\\n\` +
    \`1. Tap the button below to launch PayPlus Mini App\\n\` +
    \`2. Watch Monetag Video Ads ($0.30 per ad)\\n\` +
    \`3. Complete Sponsor micro-tasks\\n\` +
    \`4. Withdraw to USDT TRC20, PayPal, Mobile Top-Up, or TON!\\n\\n\` +
    \`🎁 <i>You received a $0.40 Welcome Bonus!</i>\`;

  const webAppUrlWithParam = startParam 
    ? \`\${WEB_APP_URL}?start=\${startParam}\` 
    : WEB_APP_URL;

  bot.sendMessage(chatId, welcomeMessage, {
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: '🚀 Open PayPlus Mini App',
            web_app: { url: webAppUrlWithParam }
          }
        ],
        [
          {
            text: '👥 Invite Friends & Earn $0.75',
            switch_inline_query: 'Join PayPlus Bot and get $0.40 bonus!'
          },
          {
            text: '📢 Official Channel',
            url: 'https://t.me/PayPlusNews'
          }
        ]
      ]
    }
  });
});

// /earn command
bot.onText(/\\/earn/, (msg) => {
  bot.sendMessage(msg.chat.id, '⚡ Ready to earn? Tap below to start watching video ads:', {
    reply_markup: {
      inline_keyboard: [[{ text: '🎬 Watch Ads & Earn $0.30', web_app: { url: WEB_APP_URL } }]]
    }
  });
});

// /wallet command
bot.onText(/\\/wallet/, (msg) => {
  bot.sendMessage(msg.chat.id, '💳 Open your wallet inside PayPlus to check balance and cash out:', {
    reply_markup: {
      inline_keyboard: [[{ text: '💼 View Wallet & Cashout', web_app: { url: WEB_APP_URL } }]]
    }
  });
});`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-amber-900/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAF7EE] border-b border-amber-200/70">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center text-amber-700 font-bold shadow-xs">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base text-slate-900">Telegram Bot &amp; Monetag Setup</h3>
              <p className="text-xs text-slate-500 font-medium">Deploy your monetized Telegram Mini App</p>
            </div>
          </div>

          <button
            id="btn-close-bot-modal"
            onClick={() => setShowBotSetupModal(false)}
            className="p-1.5 rounded-xl bg-white border border-amber-200 text-slate-500 hover:text-slate-800 transition-colors shadow-xs"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-amber-100 bg-[#FAF7EE] px-6 pt-2 gap-2">
          <button
            onClick={() => setActiveTab('botfather')}
            className={`pb-2.5 px-3 text-xs font-black flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'botfather'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ListOrdered className="w-4 h-4" />
            <span>1. BotFather Setup</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`pb-2.5 px-3 text-xs font-black flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'code'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>2. Telegram Bot Code</span>
          </button>
          <button
            onClick={() => setActiveTab('monetag')}
            className={`pb-2.5 px-3 text-xs font-black flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'monetag'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>3. Monetag Zones</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-slate-700 text-xs leading-relaxed">
          {activeTab === 'botfather' && (
            <div className="space-y-4">
              <div className="p-3.5 bg-[#FAF7EE] border border-amber-200/80 rounded-2xl">
                <div className="font-black text-slate-900 mb-1 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-amber-700" />
                  <span>Your Mini App Production URL</span>
                </div>
                <div className="flex items-center justify-between gap-2 bg-white p-2.5 rounded-xl font-mono text-[11px] text-slate-800 border border-amber-200 shadow-xs">
                  <span className="truncate">{currentAppUrl}</span>
                  <button
                    onClick={() => copyToClipboard(currentAppUrl, 'app_url')}
                    className="p-1.5 gold-btn-gradient text-slate-950 font-bold rounded-lg shrink-0"
                  >
                    {copiedSection === 'app_url' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-xs">Create Bot with @BotFather</h4>
                    <p className="text-slate-600 mt-0.5">
                      Open <a href="https://t.me/BotFather" target="_blank" rel="noopener noreferrer" className="text-amber-700 font-bold underline">@BotFather</a> on Telegram, send <code className="text-amber-800 bg-amber-100 px-1 py-0.5 rounded font-mono font-bold">/newbot</code>, choose a name and username (e.g. <code className="text-slate-900 font-bold">Pay_Plus_Bot</code>).
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-xs">Configure Telegram Mini App (Menu Button)</h4>
                    <p className="text-slate-600 mt-0.5">
                      In BotFather, send <code className="text-amber-800 bg-amber-100 px-1 py-0.5 rounded font-mono font-bold">/newapp</code> or <code className="text-amber-800 bg-amber-100 px-1 py-0.5 rounded font-mono font-bold">/setmenubutton</code>, select your bot, and paste your Mini App Web URL above.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'code' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-slate-900">bot.js (Node.js Telegram Bot Handler)</span>
                <button
                  onClick={() => copyToClipboard(sampleBotCode, 'bot_code')}
                  className="px-3 py-1.5 gold-btn-gradient text-slate-950 font-black text-xs rounded-xl flex items-center gap-1.5 shadow-xs"
                >
                  {copiedSection === 'bot_code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSection === 'bot_code' ? 'Copied!' : 'Copy Script'}</span>
                </button>
              </div>

              <pre className="p-3.5 bg-slate-900 rounded-2xl border border-slate-800 text-[11px] font-mono text-amber-300 overflow-x-auto max-h-72">
                <code>{sampleBotCode}</code>
              </pre>
            </div>
          )}

          {activeTab === 'monetag' && (
            <div className="space-y-3">
              <div className="p-3.5 bg-[#FAF7EE] border border-amber-200/80 rounded-2xl">
                <h4 className="font-black text-slate-900 text-sm mb-1">Monetag High-CPM Video Ad Integration</h4>
                <p className="text-slate-600 text-xs">
                  Active Monetag Rewarded Zone <span className="font-mono font-bold text-amber-700">#11679016</span> is loaded directly into the app. When users complete video ads, they get credited instantly.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="https://monetag.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 gold-btn-gradient text-slate-950 font-black rounded-2xl flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Open Monetag Publisher Dashboard</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#FAF7EE] border-t border-amber-200/70 flex justify-end">
          <button
            onClick={() => setShowBotSetupModal(false)}
            className="px-5 py-2.5 bg-white border border-amber-200 text-slate-800 font-bold text-xs rounded-xl shadow-xs hover:bg-slate-50 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
