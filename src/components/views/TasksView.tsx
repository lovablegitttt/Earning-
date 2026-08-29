import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TaskCategory, TaskItem } from '../../types';
import { triggerHaptic } from '../../services/telegram';
import {
  Megaphone,
  Bot,
  Youtube,
  ExternalLink,
  CheckCircle2,
  Coins,
  ArrowRight,
  Sparkles,
  Share2,
  Send,
  Flame,
} from 'lucide-react';

export const TasksView: React.FC = () => {
  const { tasks, completeTask, userStats, monetagConfig } = useApp();

  const handleStartTask = (taskId: string) => {
    triggerHaptic('medium');
    completeTask(taskId);
  };

  const getTaskIcon = (task: TaskItem) => {
    if (task.type === 'join_channel' || task.category === 'telegram') {
      return <Megaphone className="w-5 h-5 text-amber-700" />;
    }
    if (task.type === 'direct_link' || task.category === 'directlink') {
      return <ExternalLink className="w-5 h-5 text-amber-700" />;
    }
    if (task.iconName === 'Tv' || task.iconName === 'Share2') {
      return <Youtube className="w-5 h-5 text-amber-700" />;
    }
    return <Bot className="w-5 h-5 text-amber-700" />;
  };

  const completedCount = tasks.filter((t) => t.isCompleted).length;

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* 1. Header Title (Exact matching IMG_8485.png) */}
      <div className="text-center pt-1 pb-1">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-1.5">
          <span>Complete Tasks &amp; Earn Rewards</span>
        </h1>
        <p className="text-xs text-slate-600 font-medium mt-0.5">
          Follow sponsors, join partner Telegram channels and claim instant rewards
        </p>
      </div>

      {/* 2. Tasks List (Cards matching IMG_8485.png) */}
      <div className="space-y-3">
        {tasks.map((task, idx) => {
          const isDone = task.isCompleted;
          const rewardUsd = (task.rewardCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2);
          
          // Simulated progress bar for card categories
          const totalReq = idx === 0 ? 4 : idx === 1 ? 10 : 1;
          const currentProgress = isDone ? totalReq : (idx === 1 ? 1 : 0);

          return (
            <div
              key={task.id}
              className={`bg-white rounded-[26px] p-4 border border-amber-900/10 soft-card-shadow transition-all ${
                isDone ? 'opacity-80 bg-slate-50/70' : 'hover:border-amber-300'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                {/* Left: Icon & Info */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center shrink-0">
                    {getTaskIcon(task)}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="font-extrabold text-sm text-slate-900 truncate">
                        {task.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">
                      Earn ${rewardUsd} {task.description.toLowerCase().includes('bot') ? 'per bot' : task.description.toLowerCase().includes('channel') ? 'per channel' : 'for completing'}
                    </p>
                  </div>
                </div>

                {/* Right: Action Button */}
                <div className="shrink-0">
                  {isDone ? (
                    <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-black flex items-center gap-1 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Done</span>
                    </div>
                  ) : (
                    <button
                      id={`btn-task-${task.id}`}
                      onClick={() => handleStartTask(task.id)}
                      className="px-4 py-2 rounded-xl gold-btn-gradient text-slate-950 font-black text-xs shadow-xs active:scale-95 transition-all flex items-center gap-1"
                    >
                      <span>
                        {task.category === 'telegram'
                          ? 'Join'
                          : task.category === 'directlink'
                          ? 'Explore'
                          : 'Start'}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Bar under card */}
              <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1">
                <div className="flex justify-between items-center text-[10.5px] font-semibold text-slate-500">
                  <span>Progress</span>
                  <span className="font-mono font-bold text-slate-700">
                    {currentProgress} / {totalReq}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all duration-300"
                    style={{ width: `${(currentProgress / totalReq) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
