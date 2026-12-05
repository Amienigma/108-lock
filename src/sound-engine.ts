/**
 * SoundEngine - Audio feedback, ambient sounds, and pulse audio for 108 LOCK
 * Handles UI sounds, weather ambience, and magenta pulse audio cues.
 */

export interface SoundConfig {
  volume: number;
  enabled: boolean;
  ambientVolume: number;
}

export class SoundEngine {
  private audioContext: AudioContext | null = null;
  private config: SoundConfig;
  private oscillators: Map<string, OscillatorNode> = new Map();
  private gainNodes: Map<string, GainNode> = new Map();

  constructor() {
    this.config = {
      volume: 0.5,
      enabled: true,
      ambientVolume: 0.2
    };
  }

  /**
   * Initialize audio context (must be called after user gesture)
   */
  init(): boolean {
    if (typeof AudioContext === 'undefined' && typeof (window as any).webkitAudioContext === 'undefined') {
      return false;
    }
    this.audioContext = new (AudioContext || (window as any).webkitAudioContext)();
    return true;
  }

  /**
   * Play a short UI click sound
   */
  playClick(): void {
    if (!this.config.enabled || !this.audioContext) return;
    this._playTone(800, 0.05, 'sine', 0.3);
  }

  /**
   * Play lock/unlock sound
   */
  playLock(): void {
    if (!this.config.enabled || !this.audioContext) return;
    this._playTone(400, 0.1, 'triangle', 0.4);
    setTimeout(() => this._playTone(600, 0.15, 'sine', 0.3), 100);
  }

  /**
   * Play pulse sound (magenta pulse theme)
   */
  playPulse(): void {
    if (!this.config.enabled || !this.audioContext) return;
    this._playTone(220, 0.3, 'sine', 0.2);
  }

  /**
   * Start ambient weather sound (simplified)
   */
  startAmbient(type: 'rain' | 'wind' | 'night' = 'night'): void {
    if (!this.audioContext || !this.config.enabled) return;
    this.stopAmbient();

    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.type = 'sine';
    osc.frequency.value = type === 'rain' ? 200 : type === 'wind' ? 150 : 80;
    gain.gain.value = this.config.ambientVolume * this.config.volume;

    osc.connect(gain);
    gain.connect(this.audioContext.destination);
    osc.start();

    this.oscillators.set('ambient', osc);
    this.gainNodes.set('ambient', gain);
  }

  /**
   * Stop ambient sound
   */
  stopAmbient(): void {
    const osc = this.oscillators.get('ambient');
    if (osc) {
      osc.stop();
      this.oscillators.delete('ambient');
    }
  }

  /**
   * Play success/error feedback
   */
  playFeedback(success: boolean): void {
    if (!this.config.enabled || !this.audioContext) return;
    if (success) {
      this._playTone(523, 0.1, 'sine', 0.3); // C5
      setTimeout(() => this._playTone(659, 0.15, 'sine', 0.25), 100); // E5
    } else {
      this._playTone(200, 0.2, 'sawtooth', 0.2);
    }
  }

  private _playTone(frequency: number, duration: number, type: OscillatorType, volume: number): void {
    if (!this.audioContext) return;

    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.value = volume * this.config.volume;

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.start();
    osc.stop(this.audioContext.currentTime + duration);
  }

  /**
   * Set master volume
   */
  setVolume(volume: number): void {
    this.config.volume = Math.max(0, Math.min(1, volume));
    // Update active ambient
    const ambientGain = this.gainNodes.get('ambient');
    if (ambientGain) {
      ambientGain.gain.value = this.config.ambientVolume * this.config.volume;
    }
  }

  /**
   * Enable/disable sounds
   */
  setEnabled(enabled: boolean): void {
    this.config.enabled = enabled;
    if (!enabled) this.stopAmbient();
  }

  /**
   * Get current config
   */
  getConfig(): SoundConfig {
    return { ...this.config };
  }

  /**
   * Cleanup
   */
  destroy(): void {
    this.stopAmbient();
    this.oscillators.forEach(osc => {
      try { osc.stop(); } catch (e) { /* already stopped */ }
    });
    this.oscillators.clear();
    this.gainNodes.clear();
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }
}

export default SoundEngine;
