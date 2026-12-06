// Интеграция с Telegram Mini App (WebApp)
export const tg = typeof window !== 'undefined' ? window.Telegram?.WebApp : null;
export const inTelegram = Boolean(tg && tg.initData);

export function initTelegram() {
  if (!inTelegram) return;
  document.documentElement.classList.add('tg');
  try {
    tg.ready();
    tg.expand();
    tg.setHeaderColor?.('#ffffff');
    tg.setBackgroundColor?.('#ffffff');
    tg.setBottomBarColor?.('#ffffff');
    tg.disableVerticalSwipes?.();
  } catch { /* старые версии клиента */ }
}

export const haptic = (kind) => {
  try {
    if (!inTelegram) return;
    if (kind === 'ok') tg.HapticFeedback.notificationOccurred('success');
    else if (kind === 'bad') tg.HapticFeedback.notificationOccurred('error');
    else tg.HapticFeedback.impactOccurred('light');
  } catch { /* ignore */ }
};
