/**
 * Pulse History Engine for 108-LOCK
 * Tracks and analyzes historical pulse/mood patterns over time.
 */

export class PulseHistoryEngine {
  private history: Array<{ timestamp: number; pulse: number; mood: string }> = [];

  record(pulse: number, mood: string) {
    this.history.push({ timestamp: Date.now(), pulse, mood });
    if (this.history.length > 365) this.history.shift();
  }

  getAveragePulse(days = 7) {
    const cutoff = Date.now() - days * 86400000;
    const recent = this.history.filter(h => h.timestamp > cutoff);
    return recent.reduce((s, h) => s + h.pulse, 0) / (recent.length || 1);
  }

  getMoodTrend() {
    const counts: Record<string, number> = {};
    this.history.forEach(h => counts[h.mood] = (counts[h.mood] || 0) + 1);
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }

  exportHistory() {
    return [...this.history];
  }
}
