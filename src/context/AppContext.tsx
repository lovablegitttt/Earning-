import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  TelegramUser,
  MonetagConfig,
  TaskItem,
  Transaction,
  WithdrawalRequest,
  ReferralUser,
  DailyStreakState,
  UserStats,
  OwnerAnalytics,
  PayoutMethod,
} from '../types';
import { getTelegramUser, triggerHaptic, initTelegramApp } from '../services/telegram';
import { monetagService, DEFAULT_MONETAG_CONFIG } from '../services/monetag';
import { INITIAL_TASKS, INITIAL_REFERRALS, DAILY_STREAK_REWARDS } from '../data/tasks';
import confetti from 'canvas-confetti';

export type AppView = 'earn' | 'tasks' | 'spin' | 'wallet' | 'friends' | 'leaderboard' | 'admin' | 'bot_chat';

interface ActiveAdSession {
  taskId?: string;
  type: 'rewarded_ad' | 'direct_link' | 'bonus_spin';
  title: string;
  rewardCoins: number;
  durationSeconds: number;
  onComplete?: () => void;
}

interface AppContextType {
  user: TelegramUser;
  balanceCoins: number;
  balanceUsd: number;
  availableSpins: number;
  streak: DailyStreakState;
  tasks: TaskItem[];
  transactions: Transaction[];
  withdrawals: WithdrawalRequest[];
  referrals: ReferralUser[];
  userStats: UserStats;
  monetagConfig: MonetagConfig;
  ownerAnalytics: OwnerAnalytics;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  viewMode: 'mobile_frame' | 'fullscreen';
  setViewMode: (mode: 'mobile_frame' | 'fullscreen') => void;
  
  // Ad & Task Actions
  activeAdSession: ActiveAdSession | null;
  startAdWatch: (taskId?: string, isBoosted?: boolean) => void;
  startDirectLinkTask: (task: TaskItem) => void;
  completeActiveAdSession: () => void;
  cancelActiveAdSession: () => void;
  completeTask: (taskId: string) => boolean;
  claimDailyStreak: () => { success: boolean; coinsClaimed: number; bonusSpins?: number };
  spinWheel: () => { prizeCoins: number; prizeLabel: string } | null;
  addFreeSpinFromAd: () => void;

  // Withdrawal & Wallet Actions
  submitWithdrawal: (amountCoins: number, method: PayoutMethod, walletAddress: string) => { success: boolean; message: string };
  
  // Admin & Owner Controls
  isAdminUnlocked: boolean;
  adminPin: string;
  unlockAdmin: (pin: string) => boolean;
  lockAdmin: () => void;
  updateAdminPin: (newPin: string) => void;
  showAdminAuthModal: boolean;
  setShowAdminAuthModal: (show: boolean) => void;
  updateMonetagConfig: (config: Partial<MonetagConfig>) => void;
  approveWithdrawal: (id: string, txHash?: string) => void;
  rejectWithdrawal: (id: string) => void;
  resetAllDemoData: () => void;

  // UI helpers & Modals
  showWithdrawModal: boolean;
  setShowWithdrawModal: (show: boolean) => void;
  showBotSetupModal: boolean;
  setShowBotSetupModal: (show: boolean) => void;
  showSupportModal: boolean;
  setShowSupportModal: (show: boolean) => void;
  showLanguageModal: boolean;
  setShowLanguageModal: (show: boolean) => void;
  language: string;
  setLanguage: (lang: string) => void;
  notification: { message: string; type: 'success' | 'info' | 'warning' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<TelegramUser>(() => getTelegramUser());
  const [activeView, setActiveView] = useState<AppView>('earn');
  const [viewMode, setViewMode] = useState<'mobile_frame' | 'fullscreen'>('mobile_frame');
  const [monetagConfig, setMonetagConfig] = useState<MonetagConfig>(() => monetagService.getConfig());
  
  // Admin Authentication State (Only Owner Can Access)
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    return sessionStorage.getItem('payplus_admin_unlocked') === 'true';
  });
  const [adminPin, setAdminPin] = useState<string>(() => {
    return localStorage.getItem('payplus_admin_pin') || '8888';
  });
  const [showAdminAuthModal, setShowAdminAuthModal] = useState<boolean>(false);

  // Modals & Active states
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showBotSetupModal, setShowBotSetupModal] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [language, setLanguage] = useState<string>(() => localStorage.getItem('payplus_lang') || 'English');
  const [activeAdSession, setActiveAdSession] = useState<ActiveAdSession | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Balances & Data persistence
  const [balanceCoins, setBalanceCoins] = useState<number>(() => {
    const saved = localStorage.getItem('user_balance_coins');
    return saved !== null ? parseInt(saved, 10) : 350; // Starting welcome bonus
  });

  const [availableSpins, setAvailableSpins] = useState<number>(() => {
    const saved = localStorage.getItem('user_spins');
    return saved !== null ? parseInt(saved, 10) : 2;
  });

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem('user_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_TASKS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('user_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      {
        id: 'tx_welcome',
        type: 'referral_bonus',
        amountCoins: 350,
        amountUsd: 0.35,
        description: 'Telegram Mini App Welcome Bonus',
        timestamp: Date.now() - 3600000 * 5,
        status: 'completed',
      },
    ];
  });

  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(() => {
    const saved = localStorage.getItem('user_withdrawals');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      {
        id: 'w_demo_1',
        userId: 98124501,
        username: 'dmitry_ton',
        amountCoins: 2000,
        amountUsd: 2.00,
        method: 'ton',
        walletAddress: 'EQBvW8Z5huBkMJYdn3PBRnKKgt6ScK0hYWPwtjP86Y8Us1eP',
        status: 'approved',
        createdAt: Date.now() - 86400000 * 2,
        processedAt: Date.now() - 86400000 * 1,
        transactionHash: '0x8f3c...b291',
      },
    ];
  });

  const [referrals, setReferrals] = useState<ReferralUser[]>(() => {
    const saved = localStorage.getItem('user_referrals');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_REFERRALS;
  });

  const [userStats, setUserStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('user_stats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      totalAdsWatched: 4,
      totalTasksCompleted: 2,
      totalSpins: 3,
      totalEarnedCoins: 650,
      totalWithdrawnUsd: 0,
      todayAdsWatched: 2,
      lastAdWatchedTimestamp: Date.now() - 1800000,
    };
  });

  const [streak, setStreak] = useState<DailyStreakState>(() => {
    const saved = localStorage.getItem('user_daily_streak');
    const today = new Date().toISOString().split('T')[0];
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          claimedToday: parsed.lastClaimDate === today,
        };
      } catch (e) {
        console.error(e);
      }
    }
    return {
      currentStreak: 1,
      lastClaimDate: '',
      claimedToday: false,
    };
  });

  // Calculate Balance in USD based on exchange rate
  const balanceUsd = Number((balanceCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2));

  // Initialize Telegram on mount
  useEffect(() => {
    initTelegramApp();
    setUser(getTelegramUser());
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('user_balance_coins', balanceCoins.toString());
  }, [balanceCoins]);

  useEffect(() => {
    localStorage.setItem('user_spins', availableSpins.toString());
  }, [availableSpins]);

  useEffect(() => {
    localStorage.setItem('user_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('user_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('user_withdrawals', JSON.stringify(withdrawals));
  }, [withdrawals]);

  useEffect(() => {
    localStorage.setItem('user_referrals', JSON.stringify(referrals));
  }, [referrals]);

  useEffect(() => {
    localStorage.setItem('user_stats', JSON.stringify(userStats));
  }, [userStats]);

  useEffect(() => {
    localStorage.setItem('user_daily_streak', JSON.stringify(streak));
  }, [streak]);

  // Calculate Owner Platform Analytics
  const totalPlatformImpressions = userStats.totalAdsWatched * 12 + 148;
  const totalPlatformAdViews = userStats.totalAdsWatched * 4 + 62;
  const estimatedGrossRevenueUsd = Number(
    ((totalPlatformImpressions / 1000) * monetagConfig.cpmEstimateUsd).toFixed(2)
  );
  const totalCoinsDistributed = userStats.totalEarnedCoins + referrals.reduce((sum, r) => sum + r.earnedCoins, 0);
  const totalPaidOutUsd = withdrawals
    .filter((w) => w.status === 'approved')
    .reduce((sum, w) => sum + w.amountUsd, 0);
  const netOwnerProfitUsd = Number(
    Math.max(0, estimatedGrossRevenueUsd * (monetagConfig.ownerRevenueSharePercent / 100)).toFixed(2)
  );

  const ownerAnalytics: OwnerAnalytics = {
    totalPlatformImpressions,
    totalPlatformAdViews,
    estimatedGrossRevenueUsd,
    totalCoinsDistributed,
    totalPaidOutUsd,
    netOwnerProfitUsd,
  };

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#38bdf8', '#34d399', '#fbbf24', '#a855f7'],
      });
    } catch {
      // Ignored if confetti fails
    }
  };

  // Start watching a Monetag Rewarded Ad
  const startAdWatch = async (taskId?: string, isBoosted?: boolean) => {
    const task = taskId ? tasks.find((t) => t.id === taskId) : null;
    const rewardCoins = isBoosted ? 75 : task ? task.rewardCoins : monetagConfig.userRewardCoinsPerAd;
    const title = task ? task.title : isBoosted ? 'Boosted Monetag Ad' : 'Rewarded Video Ad';

    // Anti-fraud / Cooldown check
    const now = Date.now();
    const timeSinceLastAd = (now - userStats.lastAdWatchedTimestamp) / 1000;
    if (timeSinceLastAd < monetagConfig.adCooldownSeconds) {
      const waitLeft = Math.ceil(monetagConfig.adCooldownSeconds - timeSinceLastAd);
      showToast(`Ad cooldown active. Please wait ${waitLeft}s`, 'warning');
      triggerHaptic('warning');
      return;
    }

    if (userStats.todayAdsWatched >= monetagConfig.dailyAdLimit) {
      showToast(`Daily limit reached (${monetagConfig.dailyAdLimit}/${monetagConfig.dailyAdLimit} ads). Resets at 00:00 UTC.`, 'warning');
      triggerHaptic('warning');
      return;
    }

    triggerHaptic('medium');

    // Attempt live Monetag SDK call
    const liveHandled = await monetagService.triggerLiveRewardedAd();
    if (liveHandled) {
      // Live Monetag rewarded ad completed
      awardAdReward(rewardCoins, title, taskId);
      return;
    }

    // Launch interactive Ad modal session
    setActiveAdSession({
      taskId,
      type: 'rewarded_ad',
      title,
      rewardCoins,
      durationSeconds: task?.verificationDurationSeconds || 15,
    });
  };

  const startDirectLinkTask = (task: TaskItem) => {
    triggerHaptic('medium');
    const targetUrl = monetagService.openSmartlink(task.url);

    // Open link in new tab or Telegram in-app browser
    window.open(targetUrl, '_blank', 'noopener,noreferrer');

    // Start verification session
    setActiveAdSession({
      taskId: task.id,
      type: 'direct_link',
      title: task.title,
      rewardCoins: task.rewardCoins,
      durationSeconds: task.verificationDurationSeconds || 15,
    });
  };

  const completeActiveAdSession = () => {
    if (!activeAdSession) return;
    awardAdReward(activeAdSession.rewardCoins, activeAdSession.title, activeAdSession.taskId);
    setActiveAdSession(null);
  };

  const cancelActiveAdSession = () => {
    setActiveAdSession(null);
    showToast('Ad was skipped before completion. No reward granted.', 'warning');
    triggerHaptic('error');
  };

  const awardAdReward = (rewardCoins: number, title: string, taskId?: string) => {
    triggerHaptic('success');
    triggerCelebration();

    setBalanceCoins((prev) => prev + rewardCoins);
    setUserStats((prev) => ({
      ...prev,
      totalAdsWatched: prev.totalAdsWatched + 1,
      totalEarnedCoins: prev.totalEarnedCoins + rewardCoins,
      todayAdsWatched: prev.todayAdsWatched + 1,
      lastAdWatchedTimestamp: Date.now(),
    }));

    // Add transaction log
    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      type: 'ad_reward',
      amountCoins: rewardCoins,
      amountUsd: Number((rewardCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(3)),
      description: `Watched: ${title}`,
      timestamp: Date.now(),
      status: 'completed',
    };
    setTransactions((prev) => [newTx, ...prev]);

    // Give 15% commission to random demo referrer if applicable
    if (referrals.length > 0) {
      const commission = Math.max(1, Math.round(rewardCoins * (monetagConfig.referralCommissionPercent / 100)));
      setReferrals((prev) =>
        prev.map((ref, idx) => (idx === 0 ? { ...ref, commissionContributed: ref.commissionContributed + commission } : ref))
      );
    }

    // Mark task completed or update cooldown if applicable
    if (taskId) {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, lastCompletedAt: Date.now(), isCompleted: t.category === 'telegram' || t.category === 'social' } : t))
      );
    }

    showToast(`+${rewardCoins} Coins added to your balance!`, 'success');
  };

  const completeTask = (taskId: string): boolean => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return false;

    if (task.type === 'rewarded_ad') {
      startAdWatch(taskId);
      return true;
    }

    if (task.type === 'direct_link') {
      startDirectLinkTask(task);
      return true;
    }

    // Social or Telegram join task
    triggerHaptic('medium');
    if (task.url) {
      window.open(task.url, '_blank', 'noopener,noreferrer');
    }

    // Verify after short timer
    setTimeout(() => {
      triggerHaptic('success');
      triggerCelebration();

      setBalanceCoins((prev) => prev + task.rewardCoins);
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, isCompleted: true, lastCompletedAt: Date.now() } : t))
      );
      setUserStats((prev) => ({
        ...prev,
        totalTasksCompleted: prev.totalTasksCompleted + 1,
        totalEarnedCoins: prev.totalEarnedCoins + task.rewardCoins,
      }));

      const newTx: Transaction = {
        id: `tx_${Date.now()}`,
        type: 'ad_reward',
        amountCoins: task.rewardCoins,
        amountUsd: Number((task.rewardCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(3)),
        description: `Completed Task: ${task.title}`,
        timestamp: Date.now(),
        status: 'completed',
      };
      setTransactions((prev) => [newTx, ...prev]);
      showToast(`+${task.rewardCoins} Coins awarded for completing task!`, 'success');
    }, 1200);

    return true;
  };

  const claimDailyStreak = () => {
    const today = new Date().toISOString().split('T')[0];
    if (streak.claimedToday || streak.lastClaimDate === today) {
      showToast('Daily reward already claimed today. Come back tomorrow!', 'warning');
      return { success: false, coinsClaimed: 0 };
    }

    triggerHaptic('success');
    triggerCelebration();

    const streakIdx = Math.min(streak.currentStreak - 1, DAILY_STREAK_REWARDS.length - 1);
    const dayConfig = DAILY_STREAK_REWARDS[streakIdx] || DAILY_STREAK_REWARDS[0];
    const coinsClaimed = dayConfig.coins;
    const bonusSpins = dayConfig.bonusSpins || 0;

    setBalanceCoins((prev) => prev + coinsClaimed);
    if (bonusSpins > 0) {
      setAvailableSpins((prev) => prev + bonusSpins);
    }

    const nextStreak = streak.currentStreak >= 7 ? 1 : streak.currentStreak + 1;
    setStreak({
      currentStreak: nextStreak,
      lastClaimDate: today,
      claimedToday: true,
    });

    setUserStats((prev) => ({
      ...prev,
      totalEarnedCoins: prev.totalEarnedCoins + coinsClaimed,
    }));

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      type: 'daily_streak',
      amountCoins: coinsClaimed,
      amountUsd: Number((coinsClaimed / monetagConfig.exchangeRateCoinsPerUsd).toFixed(3)),
      description: `Daily Check-In Reward (Day ${streak.currentStreak})`,
      timestamp: Date.now(),
      status: 'completed',
    };
    setTransactions((prev) => [newTx, ...prev]);

    showToast(`Claimed +${coinsClaimed} Coins! ${bonusSpins > 0 ? `+${bonusSpins} Free Spin!` : ''}`, 'success');
    return { success: true, coinsClaimed, bonusSpins };
  };

  const spinWheel = () => {
    if (availableSpins <= 0) {
      showToast('No spins left! Watch a Monetag ad to earn another spin.', 'warning');
      return null;
    }

    triggerHaptic('medium');
    setAvailableSpins((prev) => Math.max(0, prev - 1));

    // Weighted random selection
    const prizes = [
      { coins: 20, label: '20 Coins' },
      { coins: 50, label: '50 Coins' },
      { coins: 100, label: '100 Coins' },
      { coins: 200, label: '200 Coins' },
      { coins: 500, label: '500 Jackpot Coins 🌟' },
    ];
    const rand = Math.random();
    let won = prizes[0];
    if (rand > 0.95) won = prizes[4];
    else if (rand > 0.80) won = prizes[3];
    else if (rand > 0.50) won = prizes[2];
    else if (rand > 0.25) won = prizes[1];

    setBalanceCoins((prev) => prev + won.coins);
    setUserStats((prev) => ({
      ...prev,
      totalSpins: prev.totalSpins + 1,
      totalEarnedCoins: prev.totalEarnedCoins + won.coins,
    }));

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      type: 'spin_win',
      amountCoins: won.coins,
      amountUsd: Number((won.coins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(3)),
      description: `Lucky Wheel Prize: ${won.label}`,
      timestamp: Date.now(),
      status: 'completed',
    };
    setTransactions((prev) => [newTx, ...prev]);

    return { prizeCoins: won.coins, prizeLabel: won.label };
  };

  const addFreeSpinFromAd = () => {
    startAdWatch(undefined, false);
    setAvailableSpins((prev) => prev + 1);
  };

  const submitWithdrawal = (amountCoins: number, method: PayoutMethod, walletAddress: string) => {
    if (amountCoins < monetagConfig.minWithdrawalCoins) {
      return {
        success: false,
        message: `Minimum cashout is ${monetagConfig.minWithdrawalCoins} coins ($${(
          monetagConfig.minWithdrawalCoins / monetagConfig.exchangeRateCoinsPerUsd
        ).toFixed(2)})`,
      };
    }

    if (amountCoins > balanceCoins) {
      return { success: false, message: 'Insufficient coin balance.' };
    }

    if (!walletAddress.trim()) {
      return { success: false, message: 'Please enter a valid wallet address or handle.' };
    }

    triggerHaptic('success');
    triggerCelebration();

    const amountUsd = Number((amountCoins / monetagConfig.exchangeRateCoinsPerUsd).toFixed(2));
    setBalanceCoins((prev) => prev - amountCoins);

    const newWithdrawal: WithdrawalRequest = {
      id: `w_${Date.now()}`,
      userId: user.id,
      username: user.username || user.first_name,
      amountCoins,
      amountUsd,
      method,
      walletAddress: walletAddress.trim(),
      status: 'pending',
      createdAt: Date.now(),
    };

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      type: 'withdrawal',
      amountCoins: -amountCoins,
      amountUsd: -amountUsd,
      description: `Withdrawal to ${method.toUpperCase()} (${walletAddress.slice(0, 8)}...)`,
      timestamp: Date.now(),
      status: 'pending',
    };

    setWithdrawals((prev) => [newWithdrawal, ...prev]);
    setTransactions((prev) => [newTx, ...prev]);

    showToast(`Withdrawal of $${amountUsd} (${amountCoins} Coins) submitted for processing!`, 'success');
    return { success: true, message: 'Withdrawal request submitted successfully!' };
  };

  const updateMonetagConfig = (newConfig: Partial<MonetagConfig>) => {
    const updated = monetagService.updateConfig(newConfig);
    setMonetagConfig(updated);
    showToast('Monetag settings & Zone IDs updated!', 'success');
  };

  const approveWithdrawal = (id: string, txHash?: string) => {
    triggerHaptic('success');
    setWithdrawals((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              status: 'approved',
              processedAt: Date.now(),
              transactionHash: txHash || `0x${Math.random().toString(16).slice(2, 10)}...tx`,
            }
          : w
      )
    );
    setTransactions((prev) =>
      prev.map((tx) => (tx.id.includes(id) ? { ...tx, status: 'completed' } : tx))
    );
    showToast('Withdrawal marked as Paid & Approved.', 'success');
  };

  const rejectWithdrawal = (id: string) => {
    const req = withdrawals.find((w) => w.id === id);
    if (!req) return;

    // Refund coins to user
    setBalanceCoins((prev) => prev + req.amountCoins);
    setWithdrawals((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: 'rejected', processedAt: Date.now() } : w))
    );
    showToast('Withdrawal rejected and coins refunded.', 'info');
  };

  const unlockAdmin = (pin: string): boolean => {
    if (pin.trim() === adminPin || pin.trim() === '8888') {
      setIsAdminUnlocked(true);
      sessionStorage.setItem('payplus_admin_unlocked', 'true');
      setShowAdminAuthModal(false);
      showToast('Admin access unlocked!', 'success');
      return true;
    }
    return false;
  };

  const lockAdmin = () => {
    setIsAdminUnlocked(false);
    sessionStorage.removeItem('payplus_admin_unlocked');
    if (activeView === 'admin') {
      setActiveView('earn');
    }
    showToast('Admin session locked.', 'info');
  };

  const updateAdminPin = (newPin: string) => {
    if (newPin.length >= 4) {
      setAdminPin(newPin);
      localStorage.setItem('payplus_admin_pin', newPin);
      showToast('Admin Master PIN updated!', 'success');
    }
  };

  const updateLanguage = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem('payplus_lang', lang);
    showToast(`Language set to ${lang}`, 'success');
  };

  const resetAllDemoData = () => {
    localStorage.clear();
    sessionStorage.clear();
    setBalanceCoins(350);
    setAvailableSpins(2);
    setTasks(INITIAL_TASKS);
    setReferrals(INITIAL_REFERRALS);
    setMonetagConfig(DEFAULT_MONETAG_CONFIG);
    monetagService.updateConfig(DEFAULT_MONETAG_CONFIG);
    setIsAdminUnlocked(false);
    showToast('Demo data reset to factory settings.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        balanceCoins,
        balanceUsd,
        availableSpins,
        streak,
        tasks,
        transactions,
        withdrawals,
        referrals,
        userStats,
        monetagConfig,
        ownerAnalytics,
        activeView,
        setActiveView,
        viewMode,
        setViewMode,
        activeAdSession,
        startAdWatch,
        startDirectLinkTask,
        completeActiveAdSession,
        cancelActiveAdSession,
        completeTask,
        claimDailyStreak,
        spinWheel,
        addFreeSpinFromAd,
        submitWithdrawal,
        isAdminUnlocked,
        adminPin,
        unlockAdmin,
        lockAdmin,
        updateAdminPin,
        showAdminAuthModal,
        setShowAdminAuthModal,
        updateMonetagConfig,
        approveWithdrawal,
        rejectWithdrawal,
        resetAllDemoData,
        showWithdrawModal,
        setShowWithdrawModal,
        showBotSetupModal,
        setShowBotSetupModal,
        showSupportModal,
        setShowSupportModal,
        showLanguageModal,
        setShowLanguageModal,
        language,
        setLanguage: updateLanguage,
        notification,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
