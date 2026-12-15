/**
 * DailyReflectionEngine - Tracks daily objects, mood, and reflective insights for 108 LOCK
 */
export class DailyReflectionEngine {
  private entries: Map<string, any> = new Map(); // date -> entry
  private currentDate: string;

  constructor() {
    this.currentDate = new Date().toISOString().slice(0, 10);
  }

  recordObject(object: string, mood: number, notes?: string) {
    const date = this.currentDate;
    const entry = this.entries.get(date) || { objects: [], moods: [], notes: [] };
    entry.objects.push({ object, ts: Date.now() });
    entry.moods.push(mood);
    if (notes) entry.notes.push(notes);
    this.entries.set(date, entry);
  }

  getToday() {
    return this.entries.get(this.currentDate) || null;
  }

  getStreak(): number {
    let streak = 0;
    let d = new Date();
    while (true) {
      const key = d.toISOString().slice(0, 10);
      if (this.entries.has(key)) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  averageMood(days = 7): number {
    const recent: number[] = [];
    for (let i = 0; i < days; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const entry = this.entries.get(key);
      if (entry?.moods?.length) {
        recent.push(...entry.moods);
      }
    }
    if (!recent.length) return 0;
    return recent.reduce((a, b) => a + b, 0) / recent.length;
  }

  generateInsight(): string {
    const avg = this.averageMood();
    const streak = this.getStreak();
    if (streak > 5) return `Consistent practice for ${streak} days. Average mood ${avg.toFixed(1)}/10.`;
    if (avg > 7) return 'Recent objects are bringing high energy. Keep noticing them.';
    return 'Every day has one true object. Look for it today.';
  }

  export() {
    return Object.fromEntries(this.entries);
  }

  import(data: Record<string, any>) {
    this.entries = new Map(Object.entries(data));
  }
}
