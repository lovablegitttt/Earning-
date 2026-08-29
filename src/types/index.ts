export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  photo_url?: string;
  is_premium?: boolean;
}

export interface MonetagConfig {
  rewardedZoneId: string;
  interstitialZoneId: string;
  directSmartlinkUrl: string;
  inPagePushZoneId: string;
  scriptUrlTemplate: string;
  enableLiveAds: boolean;
  userRewardCoinsPerAd: number;
  adCooldownSeconds: number;
  dailyAdLimit: number;
  cpmEstimateUsd: number; // e.g. $2.50 per 1000 impressions
  ownerRevenueSharePercent: number; // e.g. 40% owner, 60% user reward pool
  exchangeRateCoinsPerUsd: number; // e.g. 1000 coins = $1.00 USD
  minWithdrawalCoins: number; // e.g. 2000 coins ($2.00)
  referralRewardCoins: number; // Instant reward for inviter
  referralCommissionPercent: number; // e.g. 15% of referee's ad earnings
}

export type TaskCategory = 'ad' | 'directlink' | 'social' | 'telegram' | 'special';

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  rewardCoins: number;
  category: TaskCategory;
  type: 'rewarded_ad' | 'direct_link' | 'join_channel' | 'follow_twitter' | 'daily_claim';
  url?: string;
  cooldownSeconds?: number;
  lastCompletedAt?: number;
  isCompleted?: boolean;
  iconName: string;
  badge?: string;
  verificationDurationSeconds?: number;
}

export interface Transaction {
  id: string;
  type: 'ad_reward' | 'directlink_reward' | 'spin_win' | 'daily_streak' | 'referral_bonus' | 'referral_commission' | 'withdrawal';
  amountCoins: number;
  amountUsd: number;
  description: string;
  timestamp: number;
  status: 'completed' | 'pending' | 'rejected';
}

export type PayoutMethod = 'usdt_trc20' | 'paypal' | 'mobile_topup' | 'ton' | 'telegram_stars' | 'payeer';

export interface WithdrawalRequest {
  id: string;
  userId: number;
  username: string;
  amountCoins: number;
  amountUsd: number;
  method: PayoutMethod;
  walletAddress: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: number;
  processedAt?: number;
  transactionHash?: string;
}

export interface ReferralUser {
  id: number;
  name: string;
  username?: string;
  joinedAt: number;
  earnedCoins: number;
  commissionContributed: number;
}

export interface DailyStreakState {
  currentStreak: number;
  lastClaimDate: string; // YYYY-MM-DD
  claimedToday: boolean;
}

export interface UserStats {
  totalAdsWatched: number;
  totalTasksCompleted: number;
  totalSpins: number;
  totalEarnedCoins: number;
  totalWithdrawnUsd: number;
  todayAdsWatched: number;
  lastAdWatchedTimestamp: number;
}

export interface OwnerAnalytics {
  totalPlatformImpressions: number;
  totalPlatformAdViews: number;
  estimatedGrossRevenueUsd: number;
  totalCoinsDistributed: number;
  totalPaidOutUsd: number;
  netOwnerProfitUsd: number;
}
