/**
 * DailyObjectEngine for 108 LOCK
 * Manages the "one true object from the day" concept with selection,
 * display, and interaction logic for the lock screen experience.
 *
 * Features:
 * - Daily object selection and rotation
 * - Metadata tracking (name, color, pulse association)
 * - Interaction history
 * - Preset objects
 * - Export/import state
 */
export class DailyObjectEngine {
  private currentObject: DailyObject | null = null;
  private history: DailyObject[] = [];
  private presets: DailyObject[] = [
    { id: 'teal-pulse', name: 'Teal Pulse', color: '#00CED1', type: 'pulse' },
    { id: 'magenta-wave', name: 'Magenta Wave', color: '#FF00FF', type: 'wave' },
    { id: 'amber-spark', name: 'Amber Spark', color: '#FFBF00', type: 'spark' }
  ];

  selectDailyObject(date: Date = new Date()): DailyObject {
    const dayIndex = Math.floor(date.getTime() / (1000 * 60 * 60 * 24)) % this.presets.length;
    this.currentObject = { ...this.presets[dayIndex], selectedAt: date.toISOString() };
    this.history.push(this.currentObject);
    return this.currentObject;
  }

  getCurrent(): DailyObject | null {
    return this.currentObject;
  }

  setCustomObject(obj: Partial<DailyObject>) {
    this.currentObject = {
      id: obj.id || `custom_${Date.now()}`,
      name: obj.name || 'Custom Object',
      color: obj.color || '#FFFFFF',
      type: obj.type || 'custom',
      selectedAt: new Date().toISOString()
    };
    this.history.push(this.currentObject);
  }

  getHistory(limit = 10): DailyObject[] {
    return this.history.slice(-limit);
  }

  associatePulse(pulseData: any) {
    if (this.currentObject) {
      this.currentObject.pulseAssociation = pulseData;
    }
  }

  exportState() {
    return {
      current: this.currentObject,
      history: this.history,
      presets: this.presets
    };
  }

  importState(data: any) {
    if (data.current) this.currentObject = data.current;
    if (data.history) this.history = data.history;
  }

  getMetrics() {
    return {
      totalSelected: this.history.length,
      uniqueTypes: new Set(this.history.map(o => o.type)).size,
      currentId: this.currentObject?.id
    };
  }

  reset() {
    this.currentObject = null;
    this.history = [];
  }

  listPresets() {
    return this.presets;
  }

  addPreset(obj: DailyObject) {
    this.presets.push(obj);
  }
}

interface DailyObject {
  id: string;
  name: string;
  color: string;
  type: string;
  selectedAt?: string;
  pulseAssociation?: any;
}

export default DailyObjectEngine;
