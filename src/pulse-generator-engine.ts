/**
 * PulseGeneratorEngine for 108-LOCK
 * Generates pulse sequences, weather-synced animations, and haptic patterns.
 * 2026-12-02 daily code addition.
 */

export class PulseGeneratorEngine {
  private bpm = 60;
  private intensity = 0.5;

  setBPM(bpm: number) {
    this.bpm = Math.max(30, Math.min(180, bpm));
  }

  setIntensity(intensity: number) {
    this.intensity = Math.max(0, Math.min(1, intensity));
  }

  generatePulse(duration: number): number[] {
    const samples = [];
    const freq = this.bpm / 60;
    for (let t = 0; t < duration; t += 0.01) {
      samples.push(Math.sin(2 * Math.PI * freq * t) * this.intensity);
    }
    return samples;
  }

  syncToWeather(temp: number) {
    this.intensity = Math.min(1, temp / 40);
  }

  getParams() {
    return { bpm: this.bpm, intensity: this.intensity };
  }
}
