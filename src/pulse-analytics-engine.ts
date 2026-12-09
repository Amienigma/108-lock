/**
 * PulseAnalyticsEngine for 108 LOCK
 * Analyzes pulse patterns, weather correlations, and generates insights for the daily true object.
 */
export class PulseAnalyticsEngine {
  private pulses: any[] = [];
  private weatherData: any[] = [];

  recordPulse(intensity: number, timestamp = Date.now()) {
    this.pulses.push({ intensity, timestamp });
  }

  recordWeather(condition: string, temp: number) {
    this.weatherData.push({ condition, temp, timestamp: Date.now() });
  }

  getAveragePulse() {
    if (this.pulses.length === 0) return 0;
    return this.pulses.reduce((sum, p) => sum + p.intensity, 0) / this.pulses.length;
  }

  correlateWithWeather() {
    return this.pulses.map(p => {
      const weather = this.weatherData.find(w => Math.abs(w.timestamp - p.timestamp) < 3600000);
      return { pulse: p.intensity, weather: weather?.condition || 'unknown' };
    });
  }

  generateDailyInsight() {
    const avg = this.getAveragePulse();
    return {
      averageIntensity: avg,
      totalPulses: this.pulses.length,
      insight: avg > 0.7 ? 'High energy day' : 'Calm patterns observed',
      correlations: this.correlateWithWeather().slice(-5)
    };
  }

  getTrend() {
    if (this.pulses.length < 2) return 'insufficient data';
    const recent = this.pulses.slice(-10);
    const first = recent[0].intensity;
    const last = recent[recent.length - 1].intensity;
    return last > first ? 'increasing' : last < first ? 'decreasing' : 'stable';
  }

  exportData() {
    return JSON.stringify({ pulses: this.pulses, weather: this.weatherData });
  }

  clear() {
    this.pulses = [];
    this.weatherData = [];
  }

  // Additional methods
  filterByTime(start: number, end: number) {
    return this.pulses.filter(p => p.timestamp >= start && p.timestamp <= end);
  }

  getPeakPulse() {
    return this.pulses.reduce((max, p) => p.intensity > max.intensity ? p : max, { intensity: 0 });
  }

  generateReport() {
    return {
      ...this.generateDailyInsight(),
      trend: this.getTrend(),
      peak: this.getPeakPulse()
    };
  }
}

export default PulseAnalyticsEngine;
