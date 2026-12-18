/**
 * DailyReflectionAdvancedEngine
 * Advanced daily reflection and insight generation for 108 LOCK.
 * Supports journaling prompts, mood correlation, streak analysis, and export.
 */

export interface ReflectionEntry {
  date: string;
  mood: number;
  notes: string;
  objects: string[];
  insights: string[];
}

export class DailyReflectionAdvancedEngine {
  private entries: ReflectionEntry[] = [];
  private prompts = [
    "What one object defined your day?",
    "How did the weather influence your mood?",
    "What moment felt most true today?",
    "What would you lock away from this day?"
  ];

  addEntry(entry: Omit<ReflectionEntry, 'insights'>) {
    const insights = this.generateInsights(entry);
    this.entries.push({ ...entry, insights });
  }

  generateInsights(entry: Omit<ReflectionEntry, 'insights'>): string[] {
    const insights: string[] = [];
    if (entry.mood > 7) insights.push('High energy day detected');
    if (entry.mood < 4) insights.push('Consider rest and reflection');
    if (entry.objects.length > 0) insights.push(`Key object: ${entry.objects[0]}`);
    return insights;
  }

  getStreak(): number {
    if (this.entries.length === 0) return 0;
    let streak = 1;
    const sorted = [...this.entries].sort((a, b) => b.date.localeCompare(a.date));
    for (let i = 1; i < sorted.length; i++) {
      const prev = new Date(sorted[i - 1].date);
      const curr = new Date(sorted[i].date);
      const diff = (prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24);
      if (diff === 1) streak++;
      else break;
    }
    return streak;
  }

  getMoodTrend(days = 7): { average: number; trend: string } {
    const recent = this.entries.slice(-days);
    if (recent.length === 0) return { average: 0, trend: 'none' };
    const avg = recent.reduce((s, e) => s + e.mood, 0) / recent.length;
    const first = recent[0].mood;
    const last = recent[recent.length - 1].mood;
    const trend = last > first ? 'improving' : last < first ? 'declining' : 'stable';
    return { average: avg, trend };
  }

  getPrompt(): string {
    return this.prompts[Math.floor(Math.random() * this.prompts.length)];
  }

  exportEntries(): string {
    return JSON.stringify(this.entries, null, 2);
  }

  clear() {
    this.entries = [];
  }

  getStats() {
    return {
      totalEntries: this.entries.length,
      currentStreak: this.getStreak(),
      moodTrend: this.getMoodTrend()
    };
  }
}

export default DailyReflectionAdvancedEngine;
