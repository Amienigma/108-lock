/**
 * MoodAnalyticsAdvancedEngine - Advanced mood tracking, analysis, and prediction
 * for 108 Lock.
 */

export interface MoodEntry {
  timestamp: number;
  mood: number; // 1-10
  tags: string[];
  notes: string;
  factors?: Record<string, number>;
}

export class MoodAnalyticsAdvancedEngine {
  private entries: MoodEntry[] = [];
  private maxEntries = 365;

  addEntry(mood: number, tags: string[] = [], notes = '', factors: Record<string, number> = {}) {
    const entry: MoodEntry = {
      timestamp: Date.now(),
      mood: Math.max(1, Math.min(10, mood)),
      tags,
      notes,
      factors
    };
    this.entries.push(entry);
    if (this.entries.length > this.maxEntries) {
      this.entries.shift();
    }
  }

  getAverageMood(days = 7): number {
    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    const recent = this.entries.filter(e => e.timestamp > cutoff);
    if (recent.length === 0) return 5;
    return recent.reduce((sum, e) => sum + e.mood, 0) / recent.length;
  }

  getMoodTrend(days = 14): 'up' | 'down' | 'stable' {
    const half = days / 2;
    const avg1 = this.getAverageMood(half);
    const avg2 = this.getAverageMood(days) * 2 - avg1; // approximate second half
    if (avg2 - avg1 > 0.5) return 'up';
    if (avg1 - avg2 > 0.5) return 'down';
    return 'stable';
  }

  getTagCorrelations() {
    const correlations: Record<string, { count: number; avgMood: number }> = {};
    this.entries.forEach(entry => {
      entry.tags.forEach(tag => {
        if (!correlations[tag]) correlations[tag] = { count: 0, avgMood: 0 };
        correlations[tag].count++;
        correlations[tag].avgMood += entry.mood;
      });
    });
    Object.keys(correlations).forEach(tag => {
      correlations[tag].avgMood /= correlations[tag].count;
    });
    return correlations;
  }

  predictNextMood(): number {
    const recent = this.entries.slice(-7);
    if (recent.length === 0) return 5;
    const avg = recent.reduce((s, e) => s + e.mood, 0) / recent.length;
    const trend = this.getMoodTrend(7);
    let prediction = avg;
    if (trend === 'up') prediction += 0.5;
    if (trend === 'down') prediction -= 0.5;
    return Math.max(1, Math.min(10, prediction));
  }

  generateInsights(): string[] {
    const insights: string[] = [];
    const avg = this.getAverageMood(30);
    insights.push(`30-day average mood: ${avg.toFixed(1)}/10`);
    const trend = this.getMoodTrend(30);
    insights.push(`Overall trend: ${trend}`);
    const corrs = this.getTagCorrelations();
    const topPositive = Object.entries(corrs)
      .filter(([_, data]) => data.count > 3 && data.avgMood > avg + 1)
      .sort((a, b) => b[1].avgMood - a[1].avgMood)
      .slice(0, 3);
    if (topPositive.length) {
      insights.push(`Positive associations: ${topPositive.map(([t]) => t).join(', ')}`);
    }
    return insights;
  }

  exportData() {
    return this.entries;
  }

  importData(data: MoodEntry[]) {
    this.entries = data.slice(-this.maxEntries);
  }
}

export default MoodAnalyticsAdvancedEngine;

/*
 * For 108 Lock:
 * - Daily mood logging with tags
 * - Trend visualization and insights
 * - Factor correlation for self-reflection
 * - Predictive elements for habit building
 */

// End of MoodAnalyticsAdvancedEngine.
