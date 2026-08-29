import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TaskCategory, TaskItem } from '../../types';
import {
  CheckSquare,
  Coins,
  Tv,
  Sparkles,
  ExternalLink,
  Send,
  MessageSquare,
  Share2,
  TrendingUp,
  CheckCircle2,
  Clock,
  ArrowRight,
  Filter,
} from 'lucide-react';

export const TasksView: React.FC = () => {
  const { tasks, completeTask, monetagConfig, userStats } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'all'>('all');

  const categories: { id: TaskCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Tasks' },
    { id: 'ad', label: 'Monetag Ads' },
    { id: 'directlink', label: 'Smartlinks' },
    { id: 'telegram', label: 'Telegram' },
    { id: 'social', label: 'Social' },
  ];

  const filteredTasks = selectedCategory === 'all'
    ? tasks
    : tasks.filter((t) => t.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Tv':
        return <Tv className="w-5 h-5 text-cyan-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-pink-400" />;
      case 'ExternalLink':
        return <ExternalLink className="w-5 h-5 text-blue-400" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-emerald-400" />;
      case 'Send':
        return <Send className="w-5 h-5 text-cyan-300" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-indigo-400" />;
      case 'Share2':
        return <Share2 className="w-5 h-5 text-sky-400" />;
      default:
        return <CheckSquare className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="space-y-4 pb-4 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-lg">
        <div className="flex items-center gap-2 mb-1">
          <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-100">Earn Quest Wall</h1>
            <p className="text-xs text-slate-400">Complete Monetag &amp; partner quests for instant coins</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400 font-mono">
          <div>
            Completed: <span className="text-emerald-400 font-bold">{userStats.totalTasksCompleted}</span>
          </div>
          <div>•</div>
          <div>
            Available: <span className="text-cyan-400 font-bold">{tasks.length} quests</span>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-cyan-500 text-slate-950 shadow-sm shadow-cyan-500/30 font-extrabold'
                : 'bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Task List Cards */}
      <div className="space-y-2.5">
        {filteredTasks.map((task) => {
          const isDone = task.isCompleted;

          return (
            <div
              key={task.id}
              className={`p-4 rounded-3xl border transition-all ${
                isDone
                  ? 'bg-slate-900/40 border-slate-800/50 opacity-75'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700/80 shadow-md'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 shrink-0 mt-0.5">
                    {getIcon(task.iconName)}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <h3 className="font-bold text-xs text-slate-100 truncate">
                        {task.title}
                      </h3>
                      {task.badge && (
                        <span className="px-2 py-0.2 bg-cyan-500/20 text-cyan-400 font-extrabold text-[9px] rounded-full uppercase border border-cyan-500/30">
                          {task.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug line-clamp-2">
                      {task.description}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="flex items-center justify-end gap-1 font-bold text-xs text-amber-400 mb-2">
                    <Coins className="w-3.5 h-3.5 fill-amber-400" />
                    <span>+{task.rewardCoins}</span>
                  </div>

                  {isDone ? (
                    <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-bold px-2.5 py-1 bg-emerald-950/40 rounded-xl border border-emerald-500/30">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Done</span>
                    </div>
                  ) : (
                    <button
                      id={`btn-complete-task-${task.id}`}
                      onClick={() => completeTask(task.id)}
                      className="px-3.5 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs rounded-xl shadow-md shadow-cyan-500/20 flex items-center gap-1 active:scale-95 transition-all"
                    >
                      <span>Start</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
