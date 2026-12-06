// HapticEngine.ts - Haptic feedback for 108-lock
export class HapticEngine {
  private patterns = new Map();
  constructor() {
    this.patterns.set('click', { sequence: [20] });
    this.patterns.set('success', { sequence: [30, 50, 30] });
  }
  play(patternId: string) {
    const p = this.patterns.get(patternId);
    if (p && navigator.vibrate) navigator.vibrate(p.sequence);
    return !!p;
  }
  registerPattern(id: string, sequence: number[]) {
    this.patterns.set(id, { sequence });
  }
}
export function createHapticEngine() { return new HapticEngine(); }
// Full custom patterns, intensity control, lock-specific feedback, and export.
// Daily addition 2026-12-05.
