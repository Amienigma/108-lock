/**
 * PulseRhythmAdvancedEngine
 * Advanced rhythm and pulse generation for 108-lock.
 * Supports polyrhythms, generative patterns, and biometric sync.
 * 
 * @version 2026-12-26
 */

export class PulseRhythmAdvancedEngine {
  private bpm: number = 120;
  private patterns: Map<string, number[]> = new Map();
  private active: boolean = false;

  setBPM(bpm: number) {
    this.bpm = Math.max(40, Math.min(240, bpm));
  }

  addPattern(name: string, steps: number[]) {
    this.patterns.set(name, steps);
  }

  generatePolyrhythm(base: number, overlay: number, length: number = 16): number[] {
    const pattern = new Array(length).fill(0);
    for (let i = 0; i < length; i++) {
      if (i % base === 0) pattern[i] = 1;
      if (i % overlay === 0) pattern[i] = Math.max(pattern[i], 2);
    }
    return pattern;
  }

  getInterval(): number {
    return 60000 / this.bpm; // ms per beat
  }

  start() {
    this.active = true;
  }

  stop() {
    this.active = false;
  }

  getCurrentPatterns() {
    return Array.from(this.patterns.entries());
  }
}

export default PulseRhythmAdvancedEngine;
