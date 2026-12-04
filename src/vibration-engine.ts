/**
 * VibrationEngine - Haptic and vibration pattern system for 108 LOCK
 * Supports custom patterns, intensity control, and ambient feedback.
 */

export interface VibrationPattern {
  id: string;
  name: string;
  pattern: number[]; // alternating vibrate/pause ms
  intensity: number; // 0-1
  repeat: number;
}

export class VibrationEngine {
  private patterns: Map<string, VibrationPattern> = new Map();
  private enabled = true;
  private currentIntensity = 0.8;

  constructor() {
    this.initializeDefaults();
  }

  private initializeDefaults() {
    const defaults: VibrationPattern[] = [
      { id: 'pulse', name: 'Magenta Pulse', pattern: [100, 50, 100, 50, 200], intensity: 0.7, repeat: 1 },
      { id: 'lock', name: 'Lock Confirm', pattern: [50, 30, 50], intensity: 0.9, repeat: 1 },
      { id: 'alert', name: 'Alert', pattern: [200, 100, 200, 100, 200], intensity: 1.0, repeat: 2 },
      { id: 'soft', name: 'Soft Tick', pattern: [30], intensity: 0.4, repeat: 1 },
      { id: 'heartbeat', name: 'Heartbeat', pattern: [80, 120, 80, 400], intensity: 0.6, repeat: 3 }
    ];
    defaults.forEach(p => this.patterns.set(p.id, p));
  }

  addPattern(pattern: VibrationPattern): void {
    this.patterns.set(pattern.id, pattern);
  }

  getPattern(id: string): VibrationPattern | undefined {
    return this.patterns.get(id);
  }

  listPatterns(): VibrationPattern[] {
    return Array.from(this.patterns.values());
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  setIntensity(intensity: number): void {
    this.currentIntensity = Math.max(0, Math.min(1, intensity));
  }

  play(id: string): boolean {
    if (!this.enabled) return false;
    const pattern = this.patterns.get(id);
    if (!pattern) return false;
    this.executePattern(pattern);
    return true;
  }

  private executePattern(pattern: VibrationPattern): void {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      const scaled = pattern.pattern.map((v, i) => 
        i % 2 === 0 ? Math.round(v * pattern.intensity * this.currentIntensity) : v
      );
      for (let r = 0; r < pattern.repeat; r++) {
        navigator.vibrate(scaled);
      }
    }
  }

  startAmbient(id: string, interval = 2000): () => void {
    const timer = setInterval(() => this.play(id), interval);
    return () => clearInterval(timer);
  }

  createSequence(segments: { duration: number; intensity: number }[]): number[] {
    const pattern: number[] = [];
    for (const seg of segments) {
      pattern.push(Math.round(seg.duration * seg.intensity));
      pattern.push(50);
    }
    return pattern;
  }

  isSupported(): boolean {
    return typeof navigator !== 'undefined' && 'vibrate' in navigator;
  }

  static intensityProfiles = {
    subtle: 0.3,
    normal: 0.7,
    strong: 1.0
  };

  applyProfile(name: keyof typeof VibrationEngine.intensityProfiles): void {
    this.currentIntensity = VibrationEngine.intensityProfiles[name];
  }
}

export default VibrationEngine;
