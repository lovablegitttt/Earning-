import { TelegramUser } from '../types';

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        ready: () => void;
        expand: () => void;
        close: () => void;
        isExpanded: boolean;
        viewportHeight: number;
        viewportStableHeight: number;
        headerColor: string;
        backgroundColor: string;
        setHeaderColor: (color: string) => void;
        setBackgroundColor: (color: string) => void;
        enableClosingConfirmation: () => void;
        disableClosingConfirmation: () => void;
        initData: string;
        initDataUnsafe?: {
          query_id?: string;
          user?: {
            id: number;
            first_name: string;
            last_name?: string;
            username?: string;
            language_code?: string;
            is_premium?: boolean;
            photo_url?: string;
          };
          start_param?: string;
          auth_date?: number;
          hash?: string;
        };
        MainButton: {
          text: string;
          color: string;
          textColor: string;
          isVisible: boolean;
          isActive: boolean;
          isProgressVisible: boolean;
          setText: (text: string) => void;
          onClick: (callback: () => void) => void;
          offClick: (callback: () => void) => void;
          show: () => void;
          hide: () => void;
          enable: () => void;
          disable: () => void;
          showProgress: (leaveActive?: boolean) => void;
          hideProgress: () => void;
        };
        BackButton: {
          isVisible: boolean;
          onClick: (callback: () => void) => void;
          offClick: (callback: () => void) => void;
          show: () => void;
          hide: () => void;
        };
        HapticFeedback: {
          impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
          notificationOccurred: (type: 'error' | 'success' | 'warning') => void;
          selectionChanged: () => void;
        };
        openLink: (url: string, options?: { try_instant_view?: boolean }) => void;
        openTelegramLink: (url: string) => void;
        showPopup: (params: { title?: string; message: string; buttons?: Array<{ id?: string; type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive'; text?: string }> }, callback?: (buttonId: string) => void) => void;
        showAlert: (message: string, callback?: () => void) => void;
        showConfirm: (message: string, callback?: (confirmed: boolean) => void) => void;
      };
    };
  }
}

export const isTelegramWebAppAvailable = (): boolean => {
  return typeof window !== 'undefined' && !!window.Telegram?.WebApp?.initData;
};

export const getTelegramWebApp = () => {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    return window.Telegram.WebApp;
  }
  return null;
};

export const initTelegramApp = () => {
  const tg = getTelegramWebApp();
  if (tg) {
    try {
      if (typeof tg.ready === 'function') tg.ready();
      if (typeof tg.expand === 'function') tg.expand();
      if (typeof tg.setHeaderColor === 'function') tg.setHeaderColor('#090d16');
      if (typeof tg.setBackgroundColor === 'function') tg.setBackgroundColor('#090d16');
      
      const versionStr = (tg as unknown as { version?: string })?.version;
      const version = versionStr ? parseFloat(versionStr) : 6.0;

      // enableClosingConfirmation is supported from version 6.2+
      if (version >= 6.2 && typeof tg.enableClosingConfirmation === 'function') {
        tg.enableClosingConfirmation();
      }

      // Polyfill CloudStorage with localStorage for clients under v6.9 to prevent unsupported version console errors
      const tgAny = tg as unknown as Record<string, unknown>;
      if (version < 6.9 || !tgAny.CloudStorage) {
        tgAny.CloudStorage = {
          setItem: (key: string, value: string, cb?: (err: Error | null, success?: boolean) => void) => {
            try {
              localStorage.setItem(`tg_cloud_${key}`, value);
              if (cb) cb(null, true);
            } catch (err) {
              if (cb) cb(err as Error, false);
            }
          },
          getItem: (key: string, cb?: (err: Error | null, value?: string) => void) => {
            try {
              const val = localStorage.getItem(`tg_cloud_${key}`) || '';
              if (cb) cb(null, val);
            } catch (err) {
              if (cb) cb(err as Error, '');
            }
          },
          getItems: (keys: string[], cb?: (err: Error | null, values?: Record<string, string>) => void) => {
            try {
              const res: Record<string, string> = {};
              keys.forEach((k) => {
                res[k] = localStorage.getItem(`tg_cloud_${k}`) || '';
              });
              if (cb) cb(null, res);
            } catch (err) {
              if (cb) cb(err as Error, {});
            }
          },
          removeItem: (key: string, cb?: (err: Error | null, success?: boolean) => void) => {
            try {
              localStorage.removeItem(`tg_cloud_${key}`);
              if (cb) cb(null, true);
            } catch (err) {
              if (cb) cb(err as Error, false);
            }
          },
          removeItems: (keys: string[], cb?: (err: Error | null, success?: boolean) => void) => {
            try {
              keys.forEach((k) => localStorage.removeItem(`tg_cloud_${k}`));
              if (cb) cb(null, true);
            } catch (err) {
              if (cb) cb(err as Error, false);
            }
          },
          getKeys: (cb?: (err: Error | null, keys?: string[]) => void) => {
            try {
              const keys: string[] = [];
              for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.startsWith('tg_cloud_')) {
                  keys.push(k.replace('tg_cloud_', ''));
                }
              }
              if (cb) cb(null, keys);
            } catch (err) {
              if (cb) cb(err as Error, []);
            }
          },
        };
      }
    } catch (e) {
      console.warn('Telegram WebApp init notice:', e);
    }
  }
};

export const triggerHaptic = (type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error') => {
  const tg = getTelegramWebApp();
  if (tg?.HapticFeedback) {
    try {
      if (type === 'success' || type === 'warning' || type === 'error') {
        tg.HapticFeedback.notificationOccurred(type);
      } else {
        tg.HapticFeedback.impactOccurred(type);
      }
    } catch {
      // Haptics not available in current environment
    }
  }
};

export const getTelegramUser = (): TelegramUser => {
  const tg = getTelegramWebApp();
  if (tg?.initDataUnsafe?.user) {
    const u = tg.initDataUnsafe.user;
    return {
      id: u.id,
      first_name: u.first_name || 'User',
      last_name: u.last_name || '',
      username: u.username || `tg_${u.id}`,
      language_code: u.language_code || 'en',
      photo_url: u.photo_url,
      is_premium: u.is_premium || false,
    };
  }

  // Realistic mock Telegram user for browser testing & simulator preview
  const savedMockId = localStorage.getItem('tg_mock_user_id');
  const mockId = savedMockId ? parseInt(savedMockId, 10) : Math.floor(100000000 + Math.random() * 900000000);
  if (!savedMockId) {
    localStorage.setItem('tg_mock_user_id', mockId.toString());
  }

  return {
    id: mockId,
    first_name: 'Alex',
    last_name: 'Crypto',
    username: 'alex_earner',
    language_code: 'en',
    is_premium: true,
  };
};

export const getStartParam = (): string | null => {
  const tg = getTelegramWebApp();
  if (tg?.initDataUnsafe?.start_param) {
    return tg.initDataUnsafe.start_param;
  }
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('tgWebAppStartParam') || urlParams.get('start');
};

export const openExternalLink = (url: string) => {
  const tg = getTelegramWebApp();
  if (tg?.openLink) {
    tg.openLink(url);
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};

export const shareToTelegram = (text: string, url: string) => {
  const encodedText = encodeURIComponent(text);
  const encodedUrl = encodeURIComponent(url);
  const shareLink = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;

  const tg = getTelegramWebApp();
  if (tg?.openTelegramLink) {
    tg.openTelegramLink(shareLink);
  } else {
    window.open(shareLink, '_blank');
  }
};
