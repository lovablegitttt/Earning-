import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Trophy,
  Award,
  Medal,
  Crown,
  Coins,
  Users,
  Flame,
} from 'lucide-react';

interface LeaderboardUser {
  rank: number;
  name: string;
  username: string;
  coinsEarned: number;
  adsWatched: number;
  referrals: number;
}

export const LeaderboardView: React.FC = () => {
  const { user, balanceCoins, userStats } = useApp();
  const [tab, setTab] = useState<'earners' | 'referrals'>('earners');

  const topEarners: LeaderboardUser[] = [
    { rank: 1, name: 'Satoshi_N', username: 'satoshix', coinsEarned: 18450, adsWatched: 240, referrals: 38 },
    { rank: 2, name: 'Elena Rostova', username: 'elena_ton', coinsEarned: 14200, adsWatched: 195, referrals: 24 },
    { rank: 3, name: 'CryptoKnight', username: 'cknight_99', coinsEarned: 11800, adsWatched: 160, referrals: 19 },
    { rank: 4, name: 'Alexandre M.', username: 'alex_earner', coinsEarned: 8900, adsWatched: 120, referrals: 14 },
    { rank: 5, name: 'Chen Wei', username: 'chen_crypto', coinsEarned: 6750, adsWatched: 92, referrals: 9 },
    { rank: 6, name: 'Viktor K.', username: 'viktor_k', coinsEarned: 5200, adsWatched: 74, referrals: 7 },
  ];

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* Leaderboard Header */}
      <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow text-center space-y-1">
        <div className="w-12 h-12 rounded-2xl bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center text-amber-700 mx-auto shadow-xs">
          <Trophy className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-black text-slate-900 tracking-tight">
          Weekly Hall of Fame
        </h1>
        <p className="text-xs text-slate-500 font-medium max-w-xs mx-auto">
          Top earners share an additional weekly jackpot pool from Monetag ad revenues!
        </p>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-2 pt-2">
          <button
            onClick={() => setTab('earners')}
            className={`px-4 py-1.5 rounded-xl text-xs font-black transition-all ${
              tab === 'earners'
                ? 'gold-btn-gradient text-slate-950 shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            Top Earners
          </button>
          <button
            onClick={() => setTab('referrals')}
            className={`px-4 py-1.5 rounded-xl text-xs font-black transition-all ${
              tab === 'referrals'
                ? 'gold-btn-gradient text-slate-950 shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            Top Recruiters
          </button>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-3 gap-2 items-end pt-2">
        {/* Rank 2 */}
        <div className="bg-white rounded-[24px] p-3.5 border border-amber-900/10 soft-card-shadow text-center flex flex-col items-center">
          <div className="w-7 h-7 rounded-full bg-slate-300 text-slate-900 font-black text-xs flex items-center justify-center mb-1 shadow-xs">
            2
          </div>
          <div className="text-[11px] font-bold text-slate-900 truncate w-full">{topEarners[1].name}</div>
          <div className="text-[11px] text-amber-700 font-mono font-black mt-1">
            ${(topEarners[1].coinsEarned / 1000).toFixed(2)}
          </div>
        </div>

        {/* Rank 1 */}
        <div className="bg-white rounded-[28px] p-4 border-2 border-amber-400 text-center flex flex-col items-center shadow-md -mt-2">
          <Crown className="w-5 h-5 text-amber-500 mb-1" />
          <div className="w-9 h-9 rounded-full bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center mb-1 shadow-xs">
            1
          </div>
          <div className="text-xs font-extrabold text-slate-900 truncate w-full">{topEarners[0].name}</div>
          <div className="text-xs text-amber-700 font-mono font-black mt-1">
            ${(topEarners[0].coinsEarned / 1000).toFixed(2)}
          </div>
        </div>

        {/* Rank 3 */}
        <div className="bg-white rounded-[24px] p-3.5 border border-amber-900/10 soft-card-shadow text-center flex flex-col items-center">
          <div className="w-7 h-7 rounded-full bg-amber-200 text-amber-900 font-black text-xs flex items-center justify-center mb-1 shadow-xs">
            3
          </div>
          <div className="text-[11px] font-bold text-slate-900 truncate w-full">{topEarners[2].name}</div>
          <div className="text-[11px] text-amber-700 font-mono font-black mt-1">
            ${(topEarners[2].coinsEarned / 1000).toFixed(2)}
          </div>
        </div>
      </div>

      {/* Full Leaderboard List */}
      <div className="bg-white rounded-[28px] p-4 border border-amber-900/10 soft-card-shadow">
        <div className="space-y-2">
          {topEarners.map((item) => (
            <div
              key={item.rank}
              className="p-3 bg-[#FAF7EE] border border-amber-100 rounded-2xl flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 font-black text-xs text-slate-500 text-center font-mono">
                  #{item.rank}
                </span>

                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">{item.name}</div>
                  <div className="text-[10px] text-slate-500 font-mono">@{item.username}</div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-xs font-black text-amber-700 font-mono flex items-center justify-end gap-1">
                  <span>${(item.coinsEarned / 1000).toFixed(2)}</span>
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  {item.adsWatched} ads &bull; {item.referrals} friends
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
