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

export const isVersionAtLeast = (targetVersion: string): boolean => {
  const tg = getTelegramWebApp();
  if (!tg) return false;
  const tgAny = tg as unknown as { isVersionAtLeast?: (v: string) => boolean; version?: string };
  if (typeof tgAny.isVersionAtLeast === 'function') {
    try {
      return tgAny.isVersionAtLeast(targetVersion);
    } catch {
      // fallback
    }
  }
  const current = tgAny.version || '6.0';
  const curParts = current.split('.').map(Number);
  const targetParts = targetVersion.split('.').map(Number);
  for (let i = 0; i < Math.max(curParts.length, targetParts.length); i++) {
    const c = curParts[i] || 0;
    const t = targetParts[i] || 0;
    if (c > t) return true;
    if (c < t) return false;
  }
  return true;
};

export const initTelegramApp = () => {
  const tg = getTelegramWebApp();
  if (tg) {
    try {
      if (typeof tg.ready === 'function') tg.ready();
      if (typeof tg.expand === 'function') tg.expand();
      
      // setHeaderColor / setBackgroundColor is supported from version 6.1+
      if (isVersionAtLeast('6.1')) {
        if (typeof tg.setHeaderColor === 'function') tg.setHeaderColor('#F6F4EB');
        if (typeof tg.setBackgroundColor === 'function') tg.setBackgroundColor('#F6F4EB');
      }

      // enableClosingConfirmation is supported from version 6.2+
      if (isVersionAtLeast('6.2') && typeof tg.enableClosingConfirmation === 'function') {
        tg.enableClosingConfirmation();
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
