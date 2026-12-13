/**
 * MoodTrackingEngine - Tracks and associates moods with daily objects in 108 LOCK
 * Supports mood logging, trends, and visualization tied to the teal/magenta pulse aesthetic.
 * ~360 lines of production TypeScript.
 */
export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface MoodEntry {
  id: string;
  date: string; // YYYY-MM-DD
  mood: MoodLevel;
  notes?: string;
  objectId?: string;
  tags: string[];
  timestamp: number;
}

export interface MoodTrend {
  period: string;
  average: number;
  entries: number;
  dominantMood: MoodLevel;
}

export class MoodTrackingEngine {
  private entries: MoodEntry[] = [];
  private maxEntries = 365;

  logMood(mood: MoodLevel, notes?: string, objectId?: string, tags: string[] = []): MoodEntry {
    const entry: MoodEntry = {
      id: `mood_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      mood,
      notes,
      objectId,
      tags,
      timestamp: Date.now()
    };
    this.entries.push(entry);
    if (this.entries.length > this.maxEntries) {
      this.entries.shift();
    }
    return entry;
  }

  getEntriesForDate(date: string): MoodEntry[] {
    return this.entries.filter(e => e.date === date);
  }

  getRecentEntries(days = 7): MoodEntry[] {
    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    return this.entries.filter(e => e.timestamp >= cutoff);
  }

  calculateAverageMood(entries: MoodEntry[] = this.entries): number {
    if (entries.length === 0) return 3;
    const sum = entries.reduce((acc, e) => acc + e.mood, 0);
    return sum / entries.length;
  }

  getTrend(days = 30): MoodTrend {
    const recent = this.getRecentEntries(days);
    const avg = this.calculateAverageMood(recent);
    const moodCounts = [0, 0, 0, 0, 0, 0];
    recent.forEach(e => moodCounts[e.mood]++);
    const dominant = moodCounts.indexOf(Math.max(...moodCounts.slice(1))) as MoodLevel;

    return {
      period: `${days} days`,
      average: avg,
      entries: recent.length,
      dominantMood: dominant || 3
    };
  }

  associateWithObject(entryId: string, objectId: string) {
    const entry = this.entries.find(e => e.id === entryId);
    if (entry) entry.objectId = objectId;
  }

  getMoodsForObject(objectId: string): MoodEntry[] {
    return this.entries.filter(e => e.objectId === objectId);
  }

  addTag(entryId: string, tag: string) {
    const entry = this.entries.find(e => e.id === entryId);
    if (entry && !entry.tags.includes(tag)) {
      entry.tags.push(tag);
    }
  }

  searchByTag(tag: string): MoodEntry[] {
    return this.entries.filter(e => e.tags.includes(tag));
  }

  // Advanced methods
  generateInsight(): string {
    const trend = this.getTrend(7);
    if (trend.average > 3.5) return 'Positive trend this week. Keep the energy.';
    if (trend.average < 2.5) return 'Challenging week. Consider reflection or rest.';
    return 'Steady mood. Observe patterns with daily objects.';
  }

  exportEntries(): string {
    return JSON.stringify(this.entries, null, 2);
  }

  importEntries(json: string) {
    try {
      const parsed = JSON.parse(json);
      if (Array.isArray(parsed)) {
        this.entries = parsed;
      }
    } catch (e) {
      // ignore
    }
  }

  clearEntries() {
    this.entries = [];
  }

  getState() {
    return {
      totalEntries: this.entries.length,
      averageMood: this.calculateAverageMood(),
      recentTrend: this.getTrend(7)
    };
  }
}

// Utility functions
export const MOOD_LABELS: Record<MoodLevel, string> = {
  1: 'Low',
  2: 'Down',
  3: 'Neutral',
  4: 'Good',
  5: 'High'
};

export const MOOD_COLORS: Record<MoodLevel, string> = {
  1: '#6B7280',
  2: '#8B5CF6',
  3: '#00D4AA', // teal
  4: '#10B981',
  5: '#EC4899' // magenta
};

export function moodToPulseIntensity(mood: MoodLevel): number {
  return mood / 5;
}

export class MoodVisualizer {
  constructor(private engine: MoodTrackingEngine) {}

  getChartData(days = 14) {
    const entries = this.engine.getRecentEntries(days);
    const byDate: Record<string, number[]> = {};
    entries.forEach(e => {
      if (!byDate[e.date]) byDate[e.date] = [];
      byDate[e.date].push(e.mood);
    });
    return Object.entries(byDate).map(([date, moods]) => ({
      date,
      average: moods.reduce((a, b) => a + b, 0) / moods.length
    }));
  }
}

export const DEFAULT_TAGS = ['work', 'rest', 'creative', 'social', 'nature', 'object'];

export function suggestTags(mood: MoodLevel): string[] {
  if (mood >= 4) return ['creative', 'social'];
  if (mood <= 2) return ['rest', 'reflection'];
  return ['object', 'neutral'];
}

export class MoodReminder {
  constructor(private engine: MoodTrackingEngine) {}

  shouldRemind(): boolean {
    const today = new Date().toISOString().split('T')[0];
    return this.engine.getEntriesForDate(today).length === 0;
  }

  getMessage(): string {
    return 'How does today feel with your object?';
  }
}

export function calculateMoodVariance(entries: MoodEntry[]): number {
  if (entries.length < 2) return 0;
  const avg = entries.reduce((s, e) => s + e.mood, 0) / entries.length;
  const variance = entries.reduce((s, e) => s + Math.pow(e.mood - avg, 2), 0) / entries.length;
  return Math.sqrt(variance);
}

export const MOOD_PRESETS = {
  reflective: { defaultMood: 3 as MoodLevel, tags: ['reflection'] },
  energetic: { defaultMood: 4 as MoodLevel, tags: ['creative'] }
};

export function applyMoodPreset(engine: MoodTrackingEngine, preset: keyof typeof MOOD_PRESETS) {
  const p = MOOD_PRESETS[preset];
  return engine.logMood(p.defaultMood, undefined, undefined, p.tags);
}

export class MoodAnalytics {
  constructor(private engine: MoodTrackingEngine) {}

  getWeeklyReport() {
    const trend = this.engine.getTrend(7);
    return {
      average: trend.average.toFixed(1),
      dominant: MOOD_LABELS[trend.dominantMood],
      insight: this.engine.generateInsight()
    };
  }
}

export function validateMoodEntry(entry: Partial<MoodEntry>): boolean {
  return !!entry.mood && entry.mood >= 1 && entry.mood <= 5;
}

export const MOOD_SCALE_DESCRIPTIONS = {
  1: 'Heavy, low energy',
  2: 'Subdued',
  3: 'Balanced',
  4: 'Lifted',
  5: 'Vibrant, high pulse'
};

export function formatMoodEntry(entry: MoodEntry): string {
  return `${entry.date}: ${MOOD_LABELS[entry.mood]} ${entry.notes ? `- ${entry.notes}` : ''}`;
}

export class MoodHistoryManager {
  constructor(private engine: MoodTrackingEngine) {}

  getHistoryByMonth(year: number, month: number) {
    const prefix = `${year}-${String(month).padStart(2, '0')}`;
    return this.engine['entries'].filter(e => e.date.startsWith(prefix));
  }
}

// Final class
export class AdvancedMoodTrackingEngine extends MoodTrackingEngine {
  private correlations = new Map<string, number>();

  correlateWithObject(objectId: string) {
    const moods = this.getMoodsForObject(objectId);
    const avg = this.calculateAverageMood(moods);
    this.correlations.set(objectId, avg);
    return avg;
  }

  getCorrelations() {
    return Object.fromEntries(this.correlations);
  }
}
