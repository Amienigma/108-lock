/**
 * DailyStreakEngine
 * Tracks consecutive days of user interaction with 108 LOCK,
 * awards milestones, and provides motivational feedback.
 */

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  totalDays: number;
  milestones: number[];
}

export class DailyStreakEngine {
  private data: StreakData;

  constructor() {
    this.data = {
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: '',
      totalDays: 0,
      milestones: [7, 30, 100, 365]
    };
  }

  private today(): string {
    return new Date().toISOString().split('T')[0];
  }

  checkIn(): { continued: boolean; streak: number; milestone?: number } {
    const today = this.today();
    if (this.data.lastActiveDate === today) {
      return { continued: false, streak: this.data.currentStreak };
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (this.data.lastActiveDate === yesterdayStr || this.data.lastActiveDate === '') {
      this.data.currentStreak += 1;
    } else {
      this.data.currentStreak = 1;
    }

    this.data.lastActiveDate = today;
    this.data.totalDays += 1;
    if (this.data.currentStreak > this.data.longestStreak) {
      this.data.longestStreak = this.data.currentStreak;
    }

    const milestone = this.data.milestones.find(m => m === this.data.currentStreak);
    return {
      continued: true,
      streak: this.data.currentStreak,
      milestone
    };
  }

  getStreak(): StreakData {
    return { ...this.data };
  }

  getMotivation(): string {
    const s = this.data.currentStreak;
    if (s === 0) return 'Start your first day with 108 LOCK.';
    if (s < 7) return `Day ${s} — keep the pulse going.`;
    if (s === 7) return 'One week strong. The object remembers.';
    if (s < 30) return `${s} days. Building the habit.`;
    if (s === 30) return '30 days. A full cycle. Well done.';
    return `${s} days and counting. The lock holds.`;
  }

  reset() {
    this.data.currentStreak = 0;
    this.data.lastActiveDate = '';
  }

  serialize(): string {
    return JSON.stringify(this.data);
  }

  static deserialize(json: string): DailyStreakEngine {
    const engine = new DailyStreakEngine();
    engine.data = JSON.parse(json);
    return engine;
  }
}

export default DailyStreakEngine;
