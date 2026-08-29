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

    const result = spinWheel();
    if (!result) {
      setIsSpinning(false);
      return;
    }

    const prizeIdx = WHEEL_PRIZES.findIndex((p) => p.coins === result.prizeCoins);
    const targetSlice = prizeIdx >= 0 ? prizeIdx : 0;
    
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
          colors: ['#eab308', '#f59e0b', '#3b82f6', '#10b981'],
        });
      } catch {
        // Confetti fallback
      }
    }, 4000);
  };

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-white rounded-[28px] p-5 border border-amber-900/10 soft-card-shadow text-center space-y-1">
        <div className="w-12 h-12 rounded-2xl bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center text-amber-700 mx-auto shadow-xs">
          <Disc className="w-6 h-6 animate-spin-slow" />
        </div>
        <h1 className="text-xl font-black text-slate-900 tracking-tight">
          Lucky Bonus Spin Wheel
        </h1>
        <p className="text-xs text-slate-500 font-medium max-w-xs mx-auto">
          Spin daily or watch ads to win up to <span className="text-amber-700 font-black">500 Bonus Coins</span>!
        </p>

        <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 bg-[#FAF7EE] rounded-full border border-amber-200/80 text-xs text-slate-700 font-bold">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Available Spins: <span className="text-amber-700 font-black font-mono">{availableSpins}</span></span>
        </div>
      </div>

      {/* Interactive Wheel Container */}
      <div className="bg-white rounded-[28px] p-6 border border-amber-900/10 soft-card-shadow flex flex-col items-center justify-center relative overflow-hidden">
        {/* Pointer Needle */}
        <div className="absolute top-4 z-20 flex flex-col items-center">
          <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[20px] border-t-amber-500 filter drop-shadow-md" />
        </div>

        {/* SVG Wheel */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-2">
          <svg
            viewBox="0 0 300 300"
            className="w-full h-full rounded-full shadow-lg border-4 border-[#FAF7EE]"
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

              const midAngle = startAngle + sliceAngle / 2;
              const textX = 150 + 90 * Math.cos((Math.PI * (midAngle - 90)) / 180);
              const textY = 150 + 90 * Math.sin((Math.PI * (midAngle - 90)) / 180);

              return (
                <g key={prize.id}>
                  <path d={pathData} fill={prize.color} stroke="#ffffff" strokeWidth="2" />
                  <text
                    x={textX}
                    y={textY}
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="900"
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
            <circle cx="150" cy="150" r="28" fill="#FAF7EE" stroke="#E5C158" strokeWidth="3" />
            <text
              x="150"
              y="150"
              fill="#5C4511"
              fontSize="11"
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
          <div className="mt-3 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 font-extrabold text-xs flex items-center gap-2 animate-bounce">
            <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Congratulations! You won +{lastWin.coins} Coins!</span>
          </div>
        )}

        {/* Spin CTA Button */}
        <div className="w-full mt-4 space-y-2">
          <button
            id="btn-trigger-spin"
            disabled={isSpinning || availableSpins <= 0}
            onClick={handleSpin}
            className={`w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 ${
              isSpinning || availableSpins <= 0
                ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                : 'gold-btn-gradient text-slate-950 shadow-amber-500/20'
            }`}
          >
            <RotateCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'Spinning...' : `SPIN WHEEL (${availableSpins} Left)`}</span>
          </button>

          {/* Watch Ad to Get Free Spin Button */}
          <button
            id="btn-get-ad-spin"
            onClick={addFreeSpinFromAd}
            className="w-full py-3 bg-[#FAF7EE] hover:bg-[#F2EBD9] border border-amber-200/80 text-amber-900 font-black text-xs rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-xs"
          >
            <Play className="w-3.5 h-3.5 fill-amber-700 text-amber-700" />
            <span>Watch Video Ad for +1 Free Spin</span>
          </button>
        </div>
      </div>
    </div>
  );
};
