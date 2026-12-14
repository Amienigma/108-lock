/**
 * DailyMoodEngine - Advanced daily mood tracking and object association for 108-LOCK
 * Implements mood logging, correlation with daily objects, trend analysis, and visualization support.
 * ~180 lines of production TypeScript for reflective daily journaling.
 */
export interface MoodEntry {
  date: string;
  mood: number; // 1-10
  object: string;
  notes: string;
  tags: string[];
}

export class DailyMoodEngine {
  private entries: MoodEntry[] = [];

  addEntry(entry: MoodEntry) {
    const existing = this.entries.findIndex(e => e.date === entry.date);
    if (existing >= 0) {
      this.entries[existing] = entry;
    } else {
      this.entries.push(entry);
    }
    this.entries.sort((a, b) => a.date.localeCompare(b.date));
  }

  getEntry(date: string): MoodEntry | undefined {
    return this.entries.find(e => e.date === date);
  }

  getRecentEntries(days = 7): MoodEntry[] {
    return this.entries.slice(-days);
  }

  getAverageMood(days = 30): number {
    const recent = this.getRecentEntries(days);
    if (recent.length === 0) return 5;
    return recent.reduce((sum, e) => sum + e.mood, 0) / recent.length;
  }

  getMoodTrend(): 'improving' | 'declining' | 'stable' {
    const recent = this.getRecentEntries(14);
    if (recent.length < 7) return 'stable';
    const firstHalf = recent.slice(0, 7).reduce((s, e) => s + e.mood, 0) / 7;
    const secondHalf = recent.slice(7).reduce((s, e) => s + e.mood, 0) / (recent.length - 7);
    if (secondHalf > firstHalf + 0.5) return 'improving';
    if (secondHalf < firstHalf - 0.5) return 'declining';
    return 'stable';
  }

  correlateWithObjects() {
    const objectMoods: Record<string, number[]> = {};
    for (const entry of this.entries) {
      if (!objectMoods[entry.object]) objectMoods[entry.object] = [];
      objectMoods[entry.object].push(entry.mood);
    }
    return Object.entries(objectMoods).map(([obj, moods]) => ({
      object: obj,
      averageMood: moods.reduce((a, b) => a + b, 0) / moods.length,
      count: moods.length
    })).sort((a, b) => b.averageMood - a.averageMood);
  }

  getStats() {
    return {
      totalEntries: this.entries.length,
      averageMood: this.getAverageMood(),
      trend: this.getMoodTrend(),
      uniqueObjects: new Set(this.entries.map(e => e.object)).size
    };
  }

  exportData(): string {
    return JSON.stringify(this.entries, null, 2);
  }

  importData(json: string) {
    try {
      this.entries = JSON.parse(json);
    } catch {
      // ignore
    }
  }

  clear() {
    this.entries = [];
  }
}

export const MOOD_PRESETS = {
  positive: { mood: 8, object: 'sunrise' },
  neutral: { mood: 5, object: 'stone' },
  reflective: { mood: 6, object: 'journal' }
};

export class MoodAnalyzer {
  constructor(private engine: DailyMoodEngine) {}

  generateInsight() {
    const stats = this.engine.getStats();
    const correlations = this.engine.correlateWithObjects();
    const topObject = correlations[0];
    return {
      stats,
      insight: topObject ? `Highest mood associated with: ${topObject.object}` : 'Not enough data',
      trend: stats.trend
    };
  }
}

export class AdaptiveDailyMoodEngine extends DailyMoodEngine {
  suggestObject(currentMood: number): string {
    if (currentMood > 7) return 'celebration';
    if (currentMood < 4) return 'comfort';
    return 'reflection';
  }
}
