// Pure 2D Input, Camera, and Game Loop Utilities

export class InputManager {
  constructor() {
    this.keys = new Set();
    this.justPressed = new Set();

    const mapKey = (code) => {
      switch (code) {
        case 'ArrowLeft':
        case 'KeyA':
          return 'left';
        case 'ArrowRight':
        case 'KeyD':
          return 'right';
        case 'ArrowUp':
        case 'KeyW':
        case 'Space':
          return 'jump';
        case 'KeyJ':
        case 'KeyZ':
          return 'attack';
        case 'KeyK':
        case 'KeyX':
        case 'ShiftLeft':
          return 'dash';
        case 'KeyL':
        case 'KeyC':
          return 'special';
        case 'KeyQ':
        case 'KeyE':
          return 'weapon';
        case 'KeyP':
        case 'Escape':
          return 'pause';
        default:
          return null;
      }
    };

    window.addEventListener('keydown', (e) => {
      const action = mapKey(e.code);
      if (!action) return;
      if (['ArrowUp', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (!this.keys.has(action)) {
        this.justPressed.add(action);
      }
      this.keys.add(action);
    });

    window.addEventListener('keyup', (e) => {
      const action = mapKey(e.code);
      if (action) this.keys.delete(action);
    });

    // Touch controls binding
    document.querySelectorAll('.touch-btn').forEach((btn) => {
      const action = btn.dataset.key;
      const press = (e) => {
        e.preventDefault();
        if (!this.keys.has(action)) this.justPressed.add(action);
        this.keys.add(action);
      };
      const release = (e) => {
        e.preventDefault();
        this.keys.delete(action);
      };
      btn.addEventListener('touchstart', press, { passive: false });
      btn.addEventListener('touchend', release, { passive: false });
      btn.addEventListener('touchcancel', release, { passive: false });
      btn.addEventListener('mousedown', press);
      btn.addEventListener('mouseup', release);
      btn.addEventListener('mouseleave', release);
    });
  }

  isDown(action) {
    return this.keys.has(action);
  }

  consumePress(action) {
    if (this.justPressed.has(action)) {
      this.justPressed.delete(action);
      return true;
    }
    return false;
  }

  endFrame() {
    this.justPressed.clear();
  }
}

export class Camera2D {
  constructor(worldWidth) {
    this.x = 0;
    this.y = 0;
    this.worldWidth = worldWidth;
    this.shakeTime = 0;
    this.shakeIntensity = 0;
  }

  shake(intensity = 8, duration = 0.16) {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  update(dt, targetX, viewWidth) {
    const desiredX = Math.max(0, Math.min(this.worldWidth - viewWidth, targetX - viewWidth * 0.38));
    this.x += (desiredX - this.x) * Math.min(1, dt * 8);

    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
      if (this.shakeTime <= 0) this.shakeIntensity = 0;
    }
  }

  getOffset() {
    if (this.shakeTime <= 0) return { x: -this.x, y: 0 };
    const ox = (Math.random() * 2 - 1) * this.shakeIntensity;
    const oy = (Math.random() * 2 - 1) * this.shakeIntensity;
    return { x: -this.x + ox, y: oy };
  }
}

export function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}
