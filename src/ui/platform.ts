// Полный экран и особенности iOS. Safari на iPhone не умеет requestFullscreen для страницы:
// там помогает только ярлык на экране «Домой», о чём и рассказываем честно.

export const touch = () => matchMedia('(pointer: coarse)').matches || new URLSearchParams(location.search).has('touch');
export const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isStandalone = () => matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || (navigator as { standalone?: boolean }).standalone === true;

type Doc = Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void; webkitFullscreenEnabled?: boolean };
type Root = HTMLElement & { webkitRequestFullscreen?: () => void };

export const canFullscreen = () => !!(document.fullscreenEnabled || (document as Doc).webkitFullscreenEnabled);
export const isFullscreen = () => !!(document.fullscreenElement || (document as Doc).webkitFullscreenElement);

/** Вызывать только из обработчика касания или клика: иначе браузер откажет. */
export async function enterFullscreen() {
  if (!canFullscreen() || isFullscreen()) return;
  const root = document.documentElement as Root;
  try {
    if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' });
    else root.webkitRequestFullscreen?.();
    await (screen.orientation as unknown as { lock?: (o: string) => Promise<void> }).lock?.('landscape');
  } catch { /* браузер отказал или не умеет блокировать поворот — играем как есть */ }
}

export function toggleFullscreen() {
  if (!isFullscreen()) return void enterFullscreen();
  const doc = document as Doc;
  if (document.exitFullscreen) void document.exitFullscreen();
  else doc.webkitExitFullscreen?.();
}
