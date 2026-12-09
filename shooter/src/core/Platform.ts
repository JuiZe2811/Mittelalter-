/** Geräteerkennung: Touch/Mobil, iOS, Qualitäts-Heuristik. */
const ua = navigator.userAgent || '';
export const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isAndroid = /Android/i.test(ua);
export const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
export const isCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
/** Primär Touch-Gerät (Smartphone/Tablet) */
export const isMobile = isIOS || isAndroid || (hasTouch && isCoarse);
export const hasFinePointer = window.matchMedia?.('(pointer: fine)').matches ?? !isMobile;

export function gpuName(gl: WebGLRenderingContext | WebGL2RenderingContext): string {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
  } catch { return ''; }
}

export function requestFullscreen(el: HTMLElement = document.documentElement): void {
  try {
    const anyEl = el as HTMLElement & { webkitRequestFullscreen?: () => Promise<void> };
    if (document.fullscreenElement) return;
    const p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: 'hide' } as FullscreenOptions) : anyEl.webkitRequestFullscreen?.();
    (p as Promise<void> | undefined)?.catch?.(() => {});
  } catch { /* ignorieren */ }
}

export async function lockLandscape(): Promise<void> {
  try {
    const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
    await o.lock?.('landscape');
  } catch { /* nur im Vollbild erlaubt */ }
}

export function vibrate(ms: number | number[]): void {
  try { navigator.vibrate?.(ms); } catch { /* ignore */ }
}
