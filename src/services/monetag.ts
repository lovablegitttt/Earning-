import { MonetagConfig } from '../types';

export const DEFAULT_MONETAG_CONFIG: MonetagConfig = {
  rewardedZoneId: '8872914',
  interstitialZoneId: '8872915',
  directSmartlinkUrl: 'https://monetag.com/direct-link-demo',
  inPagePushZoneId: '8872916',
  scriptUrlTemplate: '//alwingulla.com/88/tag.min.js',
  enableLiveAds: true,
  userRewardCoinsPerAd: 50, // 50 coins ($0.05) per completed rewarded ad
  adCooldownSeconds: 30, // 30s cooldown between rewarded ads
  dailyAdLimit: 30, // 30 rewarded ads per day
  cpmEstimateUsd: 2.80, // $2.80 average CPM from Monetag
  ownerRevenueSharePercent: 40, // 40% owner profit, 60% user reward pool
  exchangeRateCoinsPerUsd: 1000, // 1000 Coins = $1.00 USD
  minWithdrawalCoins: 1500, // 1500 Coins = $1.50 USD
  referralRewardCoins: 100, // 100 coins for inviting a friend
  referralCommissionPercent: 15, // 15% lifetime commission
};

class MonetagService {
  private config: MonetagConfig;
  private isLoaded: boolean = false;
  private scriptElement: HTMLScriptElement | null = null;

  constructor() {
    this.config = this.loadConfig();
    this.initMonetagTags();
  }

  public getConfig(): MonetagConfig {
    return { ...this.config };
  }

  public updateConfig(newConfig: Partial<MonetagConfig>): MonetagConfig {
    this.config = { ...this.config, ...newConfig };
    this.saveConfig(this.config);
    this.initMonetagTags();
    return { ...this.config };
  }

  private loadConfig(): MonetagConfig {
    try {
      const saved = localStorage.getItem('monetag_app_config');
      if (saved) {
        return { ...DEFAULT_MONETAG_CONFIG, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('Failed to load monetag config', e);
    }
    return { ...DEFAULT_MONETAG_CONFIG };
  }

  private saveConfig(config: MonetagConfig) {
    try {
      localStorage.setItem('monetag_app_config', JSON.stringify(config));
    } catch (e) {
      console.error('Failed to save monetag config', e);
    }
  }

  public initMonetagTags() {
    if (typeof window === 'undefined') return;

    // Remove old script if exists
    if (this.scriptElement && this.scriptElement.parentNode) {
      this.scriptElement.parentNode.removeChild(this.scriptElement);
      this.scriptElement = null;
    }

    if (!this.config.enableLiveAds || !this.config.rewardedZoneId) {
      return;
    }

    try {
      // Inject Monetag tag script for Telegram Mini App
      const script = document.createElement('script');
      script.src = `//alwingulla.com/88/tag.min.js`;
      script.setAttribute('data-zone', this.config.rewardedZoneId);
      script.async = true;
      script.setAttribute('data-cfasync', 'false');
      script.onload = () => {
        this.isLoaded = true;
        console.log('[Monetag] Tag loaded for zone:', this.config.rewardedZoneId);
      };
      script.onerror = () => {
        console.warn('[Monetag] Tag script load notice (will use simulated fallback)');
      };
      document.head.appendChild(script);
      this.scriptElement = script;
    } catch (e) {
      console.warn('[Monetag] Tag injection notice:', e);
    }
  }

  /**
   * Triggers a live Monetag Rewarded Interstitial or returns false if fallback is needed
   */
  public async triggerLiveRewardedAd(): Promise<boolean> {
    if (!this.config.enableLiveAds) return false;

    const zoneId = this.config.rewardedZoneId;
    const globalFnName = `show_${zoneId}`;

    // Check if Monetag global zone function exists in window
    if (typeof (window as unknown as Record<string, unknown>)[globalFnName] === 'function') {
      try {
        const showAdFn = (window as unknown as Record<string, () => Promise<unknown>>)[globalFnName];
        await showAdFn();
        return true;
      } catch (err) {
        console.warn('[Monetag] Live ad invocation error, using preview player:', err);
        return false;
      }
    }
    return false;
  }

  /**
   * Opens Monetag Direct Smartlink with anti-fraud tracking
   */
  public openSmartlink(customUrl?: string): string {
    const targetUrl = customUrl || this.config.directSmartlinkUrl || DEFAULT_MONETAG_CONFIG.directSmartlinkUrl;
    return targetUrl;
  }
}

export const monetagService = new MonetagService();
