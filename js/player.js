window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class Player {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.vx = 0;
      this.vy = 0;

      this.radius = 18;
      this.maxSpeed = 360;
      this.acceleration = 2400;
      this.friction = 10;

      this.aimAngle = 0;
      this.animTime = 0;
      this.moveIntensity = 0;
      this.trail = [];
      this.trailTimer = 0;
    }

    update(dt, input, arena) {
      this.animTime += dt;

      const move = input.getMovementVector();
      const hasInput = move.x !== 0 || move.y !== 0;

      if (hasInput) {
        this.vx += move.x * this.acceleration * dt;
        this.vy += move.y * this.acceleration * dt;
      } else {
        const damping = Math.exp(-this.friction * dt);
        this.vx *= damping;
        this.vy *= damping;
        if (Math.hypot(this.vx, this.vy) < 4) {
          this.vx = 0;
          this.vy = 0;
        }
      }

      // Clamp to maxSpeed
      const speed = Math.hypot(this.vx, this.vy);
      if (speed > this.maxSpeed) {
        const scale = this.maxSpeed / speed;
        this.vx *= scale;
        this.vy *= scale;
      }

      this.moveIntensity = Math.min(1, speed / this.maxSpeed);

      // Integrate position
      this.x += this.vx * dt;
      this.y += this.vy * dt;

      // Arena boundary collision
      const minX = arena.x + this.radius;
      const maxX = arena.x + arena.width - this.radius;
      const minY = arena.y + this.radius;
      const maxY = arena.y + arena.height - this.radius;

      if (this.x < minX) {
        this.x = minX;
        if (this.vx < 0) this.vx = 0;
      } else if (this.x > maxX) {
        this.x = maxX;
        if (this.vx > 0) this.vx = 0;
      }

      if (this.y < minY) {
        this.y = minY;
        if (this.vy < 0) this.vy = 0;
      } else if (this.y > maxY) {
        this.y = maxY;
        if (this.vy > 0) this.vy = 0;
      }

      // Aim toward mouse
      const dx = input.mouse.x - this.x;
      const dy = input.mouse.y - this.y;
      this.aimAngle = Math.atan2(dy, dx);

      // Update motion trail
      this.trailTimer += dt;
      if (this.moveIntensity > 0.2 && this.trailTimer >= 0.03) {
        this.trailTimer = 0;
        this.trail.push({ x: this.x, y: this.y, life: 1 });
        if (this.trail.length > 8) {
          this.trail.shift();
        }
      }

      for (let i = this.trail.length - 1; i >= 0; i--) {
        this.trail[i].life -= dt * 4.5;
        if (this.trail[i].life <= 0) {
          this.trail.splice(i, 1);
        }
      }
    }
  }

  ns.Player = Player;
})(window.TwinBlades);
