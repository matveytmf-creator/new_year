/** Клавиатура, мышь и сенсор сводятся к одному состоянию ввода. */
export class Input {
  private keys = new Set<string>();
  joy = { x: 0, y: 0 };
  touchSprint = false;
  runToggle = false;
  lookX = 0;
  lookY = 0;
  enabled = false;
  onKey: (code: string) => void = () => {};
  onClick: () => void = () => {};
  private listeners: (() => void)[] = [];

  constructor(private canvas: HTMLElement) {
    const listen = (target: EventTarget, type: string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
      target.addEventListener(type, fn, opts);
      this.listeners.push(() => target.removeEventListener(type, fn, opts));
    };
    listen(window, 'keydown', (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (!e.repeat) this.onKey(e.code);
      this.keys.add(e.code);
      if (this.enabled && (e.code === 'Space' || e.code.startsWith('Arrow'))) e.preventDefault();
    });
    listen(window, 'keyup', (e: KeyboardEvent) => this.keys.delete(e.code));
    listen(window, 'blur', () => this.keys.clear());
    listen(document, 'mousemove', (e: MouseEvent) => {
      if (document.pointerLockElement === this.canvas && this.enabled) {
        this.lookX += e.movementX;
        this.lookY += e.movementY;
      }
    });
    // Сенсор (и мышь без захвата указателя): свайп по правой части экрана вращает камеру.
    let drag: { id: number; x: number; y: number } | null = null;
    listen(canvas, 'pointerdown', (e: PointerEvent) => {
      if (!this.enabled) return;
      if (e.pointerType === 'mouse') {
        if (document.pointerLockElement === this.canvas) return this.onClick();
        this.lock();
      }
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    });
    listen(window, 'pointermove', (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id || document.pointerLockElement) return;
      const k = e.pointerType === 'mouse' ? 1 : 2.2;
      this.lookX += (e.clientX - drag.x) * k;
      this.lookY += (e.clientY - drag.y) * k;
      drag.x = e.clientX;
      drag.y = e.clientY;
    });
    const end = (e: PointerEvent) => { if (drag?.id === e.pointerId) drag = null; };
    listen(window, 'pointerup', end);
    listen(window, 'pointercancel', end);
  }

  lock() {
    if (matchMedia('(pointer: coarse)').matches) return;
    try { void (this.canvas.requestPointerLock() as unknown as Promise<void> | undefined)?.catch(() => {}); } catch { /* свайп мышью остаётся */ }
  }

  has(...codes: string[]) { return codes.some((c) => this.keys.has(c)); }

  /** Вектор движения: x — вправо, y — вперёд. */
  move() {
    let x = this.joy.x, y = this.joy.y;
    if (this.has('KeyW', 'ArrowUp')) y += 1;
    if (this.has('KeyS', 'ArrowDown')) y -= 1;
    if (this.has('KeyD', 'ArrowRight')) x += 1;
    if (this.has('KeyA', 'ArrowLeft')) x -= 1;
    const len = Math.hypot(x, y);
    return len > 1 ? { x: x / len, y: y / len } : { x, y };
  }

  get sprint() { return this.touchSprint || this.has('ShiftLeft', 'ShiftRight'); }

  takeLook() {
    const look = { x: this.lookX, y: this.lookY };
    this.lookX = this.lookY = 0;
    return look;
  }

  clear() {
    this.keys.clear();
    this.joy = { x: 0, y: 0 };
    this.touchSprint = false;
    this.takeLook();
  }

  dispose() { this.listeners.forEach((off) => off()); }
}
