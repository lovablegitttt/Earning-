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
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/50 border border-slate-800 rounded-3xl p-5 shadow-xl text-center">
        <div className="inline-flex p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 mb-2">
          <Trophy className="w-6 h-6" />
        </div>
        <h1 className="text-lg font-bold text-slate-100 mb-1">Weekly Hall of Fame</h1>
        <p className="text-xs text-slate-400 max-w-xs mx-auto">
          Top earners share an additional weekly jackpot pool from Monetag ad revenues!
        </p>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-2 mt-4">
          <button
            onClick={() => setTab('earners')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              tab === 'earners'
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Top Earners
          </button>
          <button
            onClick={() => setTab('referrals')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              tab === 'referrals'
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Top Recruiters
          </button>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-3 gap-2 items-end pt-2">
        {/* Rank 2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 text-center flex flex-col items-center">
          <div className="w-7 h-7 rounded-full bg-slate-400 text-slate-950 font-black text-xs flex items-center justify-center mb-1">
            2
          </div>
          <div className="text-[11px] font-bold text-slate-200 truncate w-full">{topEarners[1].name}</div>
          <div className="text-[10px] text-amber-400 font-mono font-bold mt-1">
            {topEarners[1].coinsEarned.toLocaleString()}
          </div>
        </div>

        {/* Rank 1 */}
        <div className="bg-slate-900 border-2 border-amber-500/60 rounded-3xl p-4 text-center flex flex-col items-center shadow-lg shadow-amber-500/15 -mt-2">
          <Crown className="w-5 h-5 text-amber-400 mb-1" />
          <div className="w-9 h-9 rounded-full bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center mb-1 shadow-md">
            1
          </div>
          <div className="text-xs font-extrabold text-slate-100 truncate w-full">{topEarners[0].name}</div>
          <div className="text-xs text-amber-400 font-mono font-black mt-1">
            {topEarners[0].coinsEarned.toLocaleString()}
          </div>
        </div>

        {/* Rank 3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 text-center flex flex-col items-center">
          <div className="w-7 h-7 rounded-full bg-amber-700 text-amber-100 font-black text-xs flex items-center justify-center mb-1">
            3
          </div>
          <div className="text-[11px] font-bold text-slate-200 truncate w-full">{topEarners[2].name}</div>
          <div className="text-[10px] text-amber-400 font-mono font-bold mt-1">
            {topEarners[2].coinsEarned.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Full Leaderboard List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4">
        <div className="space-y-2">
          {topEarners.map((item) => (
            <div
              key={item.rank}
              className="p-3 bg-slate-850/60 border border-slate-800 rounded-2xl flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 font-bold text-xs text-slate-400 text-center font-mono">
                  #{item.rank}
                </span>

                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-200 truncate">{item.name}</div>
                  <div className="text-[10px] text-slate-400 font-mono">@{item.username}</div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-xs font-bold text-amber-400 font-mono flex items-center justify-end gap-1">
                  <Coins className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{item.coinsEarned.toLocaleString()}</span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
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
