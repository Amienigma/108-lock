/**
 * DailyInsightEngine - Generates daily insights and reflections for 108 LOCK
 * Combines mood, weather, and object data into personalized messages.
 * Daily addition 2026-12-19
 */

export class DailyInsightEngine {
  private insights: Insight[] = [];
  private templates: string[] = [
    "Today's object resonates with {mood}.",
    "The weather feels {weather}, matching your {mood} energy.",
    "A quiet reflection on the pulse of the day."
  ];

  generate(mood: string, weather: string, object: string): Insight {
    const template = this.templates[Math.floor(Math.random() * this.templates.length)];
    const text = template
      .replace('{mood}', mood)
      .replace('{weather}', weather)
      .replace('{object}', object);
    const insight: Insight = {
      id: this._id(),
      text,
      mood,
      weather,
      object,
      timestamp: Date.now()
    };
    this.insights.push(insight);
    return insight;
  }

  getRecent(limit: number = 7): Insight[] {
    return this.insights.slice(-limit).reverse();
  }

  getByMood(mood: string): Insight[] {
    return this.insights.filter(i => i.mood === mood);
  }

  private _id(): string {
    return `ins_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  }

  getStats() {
    const moodCounts: Record<string, number> = {};
    this.insights.forEach(i => {
      moodCounts[i.mood] = (moodCounts[i.mood] || 0) + 1;
    });
    return {
      total: this.insights.length,
      moods: moodCounts
    };
  }
}

interface Insight {
  id: string;
  text: string;
  mood: string;
  weather: string;
  object: string;
  timestamp: number;
}

export function createDailyInsightEngine() {
  return new DailyInsightEngine();
}
