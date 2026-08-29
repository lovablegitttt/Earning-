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

console.log('🤖 Monetag Earn Telegram Bot is running...');

// /start command with Inline Mini App Launch Button
bot.onText(/\\/start(.*)/, (msg, match) => {
  const chatId = msg.chat.id;
  const firstName = msg.from.first_name || 'Earner';
  const startParam = match[1] ? match[1].trim() : '';

  const welcomeMessage = \`👋 Welcome, <b>\${firstName}</b>!\\n\\n\` +
    \`💰 Earn daily crypto & cash rewards by watching sponsored ads and completing quick tasks.\\n\\n\` +
    \`✨ <b>How it works:</b>\\n\` +
    \`1. Tap the button below to launch the Mini App\\n\` +
    \`2. Watch Monetag Rewarded Ads\\n\` +
    \`3. Spin the Daily Wheel for bonus coins\\n\` +
    \`4. Withdraw to TON, USDT, or Telegram Stars!\\n\\n\` +
    \`🎁 <i>You received a 350 Coins Welcome Bonus!</i>\`;

  const webAppUrlWithParam = startParam 
    ? \`\${WEB_APP_URL}?start=\${startParam}\` 
    : WEB_APP_URL;

  bot.sendMessage(chatId, welcomeMessage, {
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: '🚀 Open Monetag Earn App',
            web_app: { url: webAppUrlWithParam }
          }
        ],
        [
          {
            text: '👥 Invite Friends & Earn 15%',
            switch_inline_query: 'Join Monetag Earn Bot and get 350 Coins bonus!'
          },
          {
            text: '📢 Official Channel',
            url: 'https://t.me/telegram'
          }
        ]
      ]
    }
  });
});

// /earn command
bot.onText(/\\/earn/, (msg) => {
  bot.sendMessage(msg.chat.id, '⚡ Ready to earn? Tap below to start watching ads:', {
    reply_markup: {
      inline_keyboard: [[{ text: '🎬 Watch Ads & Earn Coins', web_app: { url: WEB_APP_URL } }]]
    }
  });
});

// /balance command
bot.onText(/\\/balance/, (msg) => {
  bot.sendMessage(msg.chat.id, '💳 Open your wallet inside the Mini App to check balance and withdraw:', {
    reply_markup: {
      inline_keyboard: [[{ text: '💼 View Wallet & Cashout', web_app: { url: WEB_APP_URL } }]]
    }
  });
});`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl shadow-cyan-950/50 flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-850 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-100">Telegram Bot & Monetag Setup</h3>
              <p className="text-xs text-slate-400">Launch your own monetized bot on Telegram</p>
            </div>
          </div>

          <button
            id="btn-close-bot-modal"
            onClick={() => setShowBotSetupModal(false)}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900 px-5 pt-2 gap-2">
          <button
            onClick={() => setActiveTab('botfather')}
            className={`pb-2.5 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'botfather'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ListOrdered className="w-4 h-4" />
            <span>1. BotFather Setup</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`pb-2.5 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'code'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>2. Telegram Bot Code</span>
          </button>
          <button
            onClick={() => setActiveTab('monetag')}
            className={`pb-2.5 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'monetag'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>3. Monetag Zones</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1 text-slate-300 text-xs leading-relaxed">
          {activeTab === 'botfather' && (
            <div className="space-y-4">
              <div className="p-3 bg-cyan-950/30 border border-cyan-500/30 rounded-2xl">
                <div className="font-bold text-cyan-300 mb-1 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4" />
                  <span>Your Mini App Production URL</span>
                </div>
                <div className="flex items-center justify-between gap-2 bg-slate-900/90 p-2.5 rounded-xl font-mono text-[11px] text-slate-200 border border-slate-700">
                  <span className="truncate">{currentAppUrl}</span>
                  <button
                    onClick={() => copyToClipboard(currentAppUrl, 'app_url')}
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg shrink-0 transition-colors"
                  >
                    {copiedSection === 'app_url' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-100 text-xs">Create Bot with @BotFather</h4>
                    <p className="text-slate-400 mt-0.5">
                      Open <a href="https://t.me/BotFather" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">@BotFather</a> on Telegram, send <code className="text-pink-400 bg-slate-800 px-1 py-0.5 rounded">/newbot</code>, choose a name and username (e.g. <code className="text-cyan-300">MyMonetagEarnBot</code>).
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-100 text-xs">Configure Telegram Mini App (Menu Button)</h4>
                    <p className="text-slate-400 mt-0.5">
                      In BotFather, send <code className="text-pink-400 bg-slate-800 px-1 py-0.5 rounded">/newapp</code> or <code className="text-pink-400 bg-slate-800 px-1 py-0.5 rounded">/setmenubutton</code>, select your bot, and paste your Mini App Web URL above.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-100 text-xs">Set Bot Commands</h4>
                    <p className="text-slate-400 mt-0.5">
                      In BotFather, send <code className="text-pink-400 bg-slate-800 px-1 py-0.5 rounded">/setcommands</code> and paste:
                    </p>
                    <div className="bg-slate-850 p-2.5 rounded-xl font-mono text-[11px] text-slate-300 border border-slate-700 mt-1">
                      start - Launch Monetag Earn Mini App<br />
                      earn - Watch Rewarded Ads & Earn<br />
                      balance - Check Coins & Withdraw<br />
                      invite - Referral Link & Commissions<br />
                      help - Support & Earning Guide
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'code' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-200">bot.js (Node.js Telegram Bot Handler)</span>
                <button
                  onClick={() => copyToClipboard(sampleBotCode, 'bot_code')}
                  className="px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
                >
                  {copiedSection === 'bot_code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSection === 'bot_code' ? 'Copied!' : 'Copy Script'}</span>
                </button>
              </div>

              <pre className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-[11px] font-mono text-cyan-300 overflow-x-auto max-h-72">
                <code>{sampleBotCode}</code>
              </pre>
            </div>
          )}

          {activeTab === 'monetag' && (
            <div className="space-y-3">
              <div className="p-3.5 bg-slate-800/60 border border-slate-700/60 rounded-2xl">
                <h4 className="font-bold text-slate-100 text-sm mb-1">How Monetag Monetizes Your Telegram Mini App</h4>
                <p className="text-slate-400 text-xs">
                  Monetag is one of the highest-paying ad networks for Telegram Mini App traffic. By placing Rewarded Interstitial zones and Direct SmartLinks inside the app, you earn up to $2.00 - $12.00+ CPM depending on user geography.
                </p>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-slate-850 border border-slate-800 rounded-xl flex items-start gap-2.5">
                  <span className="text-lg">🎬</span>
                  <div>
                    <div className="font-bold text-slate-200">Rewarded Interstitial Zone</div>
                    <div className="text-slate-400 text-[11px]">
                      Configured Zone ID: <span className="text-cyan-400 font-mono font-bold">#{monetagConfig.rewardedZoneId}</span>. Users willingly watch 15-30s videos to earn coins. Highest engagement & CPM!
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-850 border border-slate-800 rounded-xl flex items-start gap-2.5">
                  <span className="text-lg">🔗</span>
                  <div>
                    <div className="font-bold text-slate-200">Direct SmartLink Quests</div>
                    <div className="text-slate-400 text-[11px]">
                      Smartlinks route users to top-bidding advertisers. Users complete task countdowns and earn higher coin rewards.
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-850 border border-slate-800 rounded-xl flex items-start gap-2.5">
                  <span className="text-lg">💰</span>
                  <div>
                    <div className="font-bold text-slate-200">Revenue Split (Win-Win)</div>
                    <div className="text-slate-400 text-[11px]">
                      Current Owner margin: <span className="text-emerald-400 font-bold">{monetagConfig.ownerRevenueSharePercent}%</span>. The remaining {100 - monetagConfig.ownerRevenueSharePercent}% is distributed to active users in crypto/coins.
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://monetag.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold rounded-2xl flex items-center justify-center gap-2 shadow-md shadow-cyan-500/25"
                >
                  <span>Open Monetag Publisher Dashboard</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-850 border-t border-slate-800 flex justify-end">
          <button
            onClick={() => setShowBotSetupModal(false)}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
