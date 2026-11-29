/**
 * HapticEngine - Generates complex haptic patterns, pulses, and feedback
 * sequences for 108 Lock.
 */
export interface HapticPattern {
  id: string;
  name: string;
  pulses: { duration: number; intensity: number; delay: number }[];
  repeat: number;
}

export class HapticEngine {
  private patterns: Map<string, HapticPattern> = new Map();
  private isSupported = typeof navigator !== 'undefined' && 'vibrate' in navigator;

  constructor() {
    this.registerDefaults();
  }

  private registerDefaults() {
    this.addPattern({
      id: 'unlock',
      name: 'Unlock Success',
      pulses: [
        { duration: 50, intensity: 0.8, delay: 0 },
        { duration: 30, intensity: 0.5, delay: 80 }
      ],
      repeat: 1
    });
    this.addPattern({
      id: 'fail',
      name: 'Failed Attempt',
      pulses: [
        { duration: 100, intensity: 1.0, delay: 0 },
        { duration: 100, intensity: 1.0, delay: 150 }
      ],
      repeat: 1
    });
    this.addPattern({
      id: 'pulse',
      name: 'Ambient Pulse',
      pulses: [{ duration: 20, intensity: 0.3, delay: 0 }],
      repeat: 0 // infinite
    });
  }

  addPattern(pattern: HapticPattern) {
    this.patterns.set(pattern.id, pattern);
  }

  play(patternId: string) {
    if (!this.isSupported) return;
    const pattern = this.patterns.get(patternId);
    if (!pattern) return;

    const sequence: number[] = [];
    for (let r = 0; r < (pattern.repeat || 1); r++) {
      for (const pulse of pattern.pulses) {
        sequence.push(pulse.duration);
        if (pulse.delay) sequence.push(pulse.delay);
      }
    }
    navigator.vibrate(sequence);
  }

  stop() {
    if (this.isSupported) navigator.vibrate(0);
  }

  createCustomPattern(name: string, pulses: HapticPattern['pulses']): string {
    const id = `custom_${Date.now()}`;
    this.addPattern({ id, name, pulses, repeat: 1 });
    return id;
  }

  listPatterns() {
    return Array.from(this.patterns.values());
  }
}

export default HapticEngine;
