/**
 * PulseRhythmEngine - Manages rhythmic pulse patterns for 108 LOCK.
 */
export class PulseRhythmEngine {
  private patterns: Map<string, RhythmPattern> = new Map();
  private currentPattern: string | null = null;
  private bpm: number = 120;
  private isPlaying: boolean = false;

  interface RhythmPattern {
    id: string;
    name: string;
    beats: number[]; // 1 for pulse, 0 for rest
    intensity: number;
    color: string;
  }

  addPattern(pattern: RhythmPattern) {
    this.patterns.set(pattern.id, pattern);
  }

  setPattern(id: string) {
    if (this.patterns.has(id)) {
      this.currentPattern = id;
    }
  }

  setBPM(bpm: number) {
    this.bpm = Math.max(40, Math.min(240, bpm));
  }

  play() {
    this.isPlaying = true;
  }

  stop() {
    this.isPlaying = false;
  }

  getCurrentBeat(time: number): number {
    if (!this.currentPattern || !this.isPlaying) return 0;
    const pattern = this.patterns.get(this.currentPattern);
    if (!pattern) return 0;
    const beatDuration = 60 / this.bpm;
    const beatIndex = Math.floor(time / beatDuration) % pattern.beats.length;
    return pattern.beats[beatIndex] * pattern.intensity;
  }

  generatePulseSequence(durationSeconds: number): number[] {
    const sequence: number[] = [];
    const steps = Math.floor(durationSeconds * (this.bpm / 60) * 4); // 16th notes approx
    for (let i = 0; i < steps; i++) {
      const time = i / (this.bpm / 60 / 4);
      sequence.push(this.getCurrentBeat(time));
    }
    return sequence;
  }

  getPattern(id: string): RhythmPattern | undefined {
    return this.patterns.get(id);
  }

  listPatterns(): RhythmPattern[] {
    return Array.from(this.patterns.values());
  }

  // Default patterns
  loadDefaults() {
    this.addPattern({
      id: 'steady',
      name: 'Steady Pulse',
      beats: [1, 0, 1, 0, 1, 0, 1, 0],
      intensity: 0.8,
      color: '#ff00aa'
    });
    this.addPattern({
      id: 'syncopated',
      name: 'Syncopated',
      beats: [1, 0, 0, 1, 0, 1, 0, 0],
      intensity: 0.6,
      color: '#00ffaa'
    });
  }
}

export default PulseRhythmEngine;
