import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import { WHEEL_PRIZES } from '../../data/tasks';
import {
  Disc,
  Play,
  Sparkles,
  Coins,
  Trophy,
  RotateCw,
  Gift,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const SpinWheelView: React.FC = () => {
  const { availableSpins, spinWheel, addFreeSpinFromAd, showToast } = useApp();
  const [rotation, setRotation] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [lastWin, setLastWin] = useState<{ coins: number; label: string } | null>(null);

  const numSlices = WHEEL_PRIZES.length;
  const sliceAngle = 360 / numSlices;

  const handleSpin = () => {
    if (isSpinning) return;
    if (availableSpins <= 0) {
      showToast('No spins available! Watch an ad below for a free spin.', 'warning');
      return;
    }

    setIsSpinning(true);
    setLastWin(null);

    // Call state spin action to get prize
    const result = spinWheel();
    if (!result) {
      setIsSpinning(false);
      return;
    }

    // Determine target angle based on prize
    const prizeIdx = WHEEL_PRIZES.findIndex((p) => p.coins === result.prizeCoins);
    const targetSlice = prizeIdx >= 0 ? prizeIdx : 0;
    
    // Add multiple full rotations + target slice offset
    const fullSpins = 5 + Math.floor(Math.random() * 3);
    const targetDegree = 360 * fullSpins + (360 - targetSlice * sliceAngle - sliceAngle / 2);

    const newRotation = rotation + targetDegree;
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setLastWin({ coins: result.prizeCoins, label: result.prizeLabel });
      triggerHaptic('success');
      try {
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#38bdf8', '#f59e0b', '#ec4899', '#10b981'],
        });
      } catch {
        // Confetti fallback
      }
    }, 4000);
  };

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-lg text-center">
        <div className="inline-flex p-2.5 rounded-2xl bg-pink-500/20 text-pink-400 border border-pink-500/30 mb-2">
          <Disc className="w-6 h-6 animate-spin-slow" />
        </div>
        <h1 className="text-lg font-bold text-slate-100 mb-1">Lucky Monetag Spin Wheel</h1>
        <p className="text-xs text-slate-400 max-w-xs mx-auto">
          Spin every day or watch sponsored ads to win up to <span className="text-amber-400 font-bold">500 Jackpot Coins</span>!
        </p>

        <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 bg-slate-800/80 rounded-full border border-slate-700/60 text-xs text-slate-300 font-bold">
          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
          <span>Available Spins: <span className="text-pink-400 font-mono text-sm">{availableSpins}</span></span>
        </div>
      </div>

      {/* Interactive Wheel Container */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center relative overflow-hidden shadow-xl">
        {/* Pointer Needle */}
        <div className="absolute top-4 z-20 flex flex-col items-center">
          <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[20px] border-t-amber-400 filter drop-shadow-md" />
        </div>

        {/* SVG Wheel */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-2">
          <svg
            viewBox="0 0 300 300"
            className="w-full h-full rounded-full shadow-2xl shadow-cyan-950/60 border-4 border-slate-800"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning ? 'transform 4s cubic-bezier(0.15, 0.9, 0.25, 1)' : 'none',
            }}
          >
            {WHEEL_PRIZES.map((prize, idx) => {
              const startAngle = idx * sliceAngle;
              const endAngle = (idx + 1) * sliceAngle;
              const x1 = 150 + 140 * Math.cos((Math.PI * (startAngle - 90)) / 180);
              const y1 = 150 + 140 * Math.sin((Math.PI * (startAngle - 90)) / 180);
              const x2 = 150 + 140 * Math.cos((Math.PI * (endAngle - 90)) / 180);
              const y2 = 150 + 140 * Math.sin((Math.PI * (endAngle - 90)) / 180);
              const pathData = `M 150 150 L ${x1} ${y1} A 140 140 0 0 1 ${x2} ${y2} Z`;

              // Text position
              const midAngle = startAngle + sliceAngle / 2;
              const textX = 150 + 90 * Math.cos((Math.PI * (midAngle - 90)) / 180);
              const textY = 150 + 90 * Math.sin((Math.PI * (midAngle - 90)) / 180);

              return (
                <g key={prize.id}>
                  <path d={pathData} fill={prize.color} stroke="#0f172a" strokeWidth="2" />
                  <text
                    x={textX}
                    y={textY}
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${midAngle + 90}, ${textX}, ${textY})`}
                  >
                    {prize.label}
                  </text>
                </g>
              );
            })}
            {/* Center Cap */}
            <circle cx="150" cy="150" r="28" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text
              x="150"
              y="150"
              fill="#38bdf8"
              fontSize="12"
              fontWeight="900"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              SPIN
            </text>
          </svg>
        </div>

        {/* Win Alert Announcement */}
        {lastWin && (
          <div className="mt-3 p-3 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2 animate-bounce">
            <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Congratulations! You won +{lastWin.coins} Coins!</span>
          </div>
        )}

        {/* Spin CTA Button */}
        <div className="w-full mt-4 space-y-2">
          <button
            id="btn-trigger-spin"
            disabled={isSpinning || availableSpins <= 0}
            onClick={handleSpin}
            className={`w-full py-3.5 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
              isSpinning || availableSpins <= 0
                ? 'bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed'
                : 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 hover:from-pink-400 hover:to-indigo-500 text-white shadow-pink-500/25 active:scale-98'
            }`}
          >
            <RotateCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'Spinning...' : `SPIN WHEEL (${availableSpins} Left)`}</span>
          </button>

          {/* Watch Ad to Get Free Spin Button */}
          <button
            id="btn-get-ad-spin"
            onClick={addFreeSpinFromAd}
            className="w-full py-2.5 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 text-cyan-300 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
            <span>Watch Monetag Ad for +1 Free Spin</span>
          </button>
        </div>
      </div>
    </div>
  );
};
