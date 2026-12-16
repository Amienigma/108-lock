/**
 * DailyHabitEngine for 108 LOCK
 * Tracks daily habits, streaks, and object associations with the 'one true object from the day'.
 * Integrates with teal weather and magenta pulse aesthetics.
 */

export interface Habit {
  id: string;
  name: string;
  streak: number;
  lastCompleted: number;
  objectAssociation?: string;
}

export class DailyHabitEngine {
  private habits: Map<string, Habit> = new Map();
  private todayObject: string | null = null;

  addHabit(id: string, name: string) {
    this.habits.set(id, {
      id,
      name,
      streak: 0,
      lastCompleted: 0
    });
  }

  completeHabit(id: string) {
    const habit = this.habits.get(id);
    if (habit) {
      const now = Date.now();
      const oneDay = 86400000;
      if (now - habit.lastCompleted < oneDay * 2) {
        habit.streak++;
      } else {
        habit.streak = 1;
      }
      habit.lastCompleted = now;
      if (this.todayObject) habit.objectAssociation = this.todayObject;
    }
  }

  setTodayObject(object: string) {
    this.todayObject = object;
  }

  getStreaks(): Habit[] {
    return Array.from(this.habits.values()).sort((a, b) => b.streak - a.streak);
  }

  getLongestStreak(): Habit | null {
    const streaks = this.getStreaks();
    return streaks.length > 0 ? streaks[0] : null;
  }

  resetStreak(id: string) {
    const habit = this.habits.get(id);
    if (habit) habit.streak = 0;
  }
}

export function createDailyHabitEngine() {
  const engine = new DailyHabitEngine();
  engine.addHabit('pulse', 'Magenta Pulse Check');
  engine.addHabit('weather', 'Teal Weather Review');
  engine.addHabit('object', 'Daily Object Contemplation');
  return engine;
}

console.log('DailyHabitEngine loaded');
