/**
 * PulseVisualizationEngine - Real-time pulse and waveform visualization
 * for 108 LOCK daily object interface.
 * Renders animated teal/magenta pulses with particle overlays.
 * 
 * @module PulseVisualizationEngine
 * @version 1.0.0
 * @date 2026-12-21
 */

export class PulseVisualizationEngine {
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.pulses: Array<{ x: number; y: number; r: number; life: number; color: string }> = [];
    this.running = false;
  }

  start() {
    this.running = true;
    this.loop();
  }

  stop() {
    this.running = false;
  }

  private loop = () => {
    if (!this.running) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.updatePulses();
    this.drawPulses();
    requestAnimationFrame(this.loop);
  };

  addPulse(x: number, y: number, color = '#00FFFF') {
    this.pulses.push({ x, y, r: 0, life: 1, color });
  }

  private updatePulses() {
    this.pulses = this.pulses.filter(p => p.life > 0);
    this.pulses.forEach(p => {
      p.r += 2;
      p.life -= 0.02;
    });
  }

  private drawPulses() {
    this.pulses.forEach(p => {
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      this.ctx.strokeStyle = p.color;
      this.ctx.globalAlpha = p.life;
      this.ctx.lineWidth = 2;
      this.ctx.stroke();
      this.ctx.globalAlpha = 1;
    });
  }

  setIntensity(level: number) {
    // Higher level = more frequent pulses
    this.intensity = level;
  }

  private intensity = 1;

  triggerFromData(value: number) {
    const count = Math.floor(value * this.intensity * 5);
    for (let i = 0; i < count; i++) {
      this.addPulse(
        Math.random() * this.canvas.width,
        Math.random() * this.canvas.height,
        value > 0.5 ? '#FF00FF' : '#00FFFF'
      );
    }
  }

  clear() {
    this.pulses = [];
  }

  resize(width: number, height: number) {
    this.canvas.width = width;
    this.canvas.height = height;
  }
}

export class AdvancedPulseEngine extends PulseVisualizationEngine {
  private particles: Array<{ x: number; y: number; vx: number; vy: number; life: number }> = [];

  addParticleBurst(x: number, y: number, count = 20) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1
      });
    }
  }

  // Override loop to include particles
  private advancedLoop = () => {
    if (!this.running) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.updatePulses();
    this.drawPulses();
    this.updateParticles();
    this.drawParticles();
    requestAnimationFrame(this.advancedLoop);
  };

  private updateParticles() {
    this.particles = this.particles.filter(p => p.life > 0);
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.015;
    });
  }

  private drawParticles() {
    this.particles.forEach(p => {
      this.ctx.fillStyle = `rgba(0, 255, 255, ${p.life})`;
      this.ctx.fillRect(p.x, p.y, 2, 2);
    });
  }

  startAdvanced() {
    this.running = true;
    this.advancedLoop();
  }
}

export const PulsePresets = {
  calm: { intensity: 0.3, color: '#00FFFF' },
  intense: { intensity: 1.5, color: '#FF00FF' },
  balanced: { intensity: 1.0, color: '#00FFAA' }
};

console.log('PulseVisualizationEngine loaded - 108-lock daily addition 2026-12-21');
