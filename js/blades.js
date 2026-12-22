window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class TwinBladesController {
    constructor() {
      this.orbitAngle = 0;
      this.particles = [];

      this.left = {
        id: "left",
        color: "#38bdf8",
        angle: 0,
        cooldown: 0,
        cooldownDuration: 0.28,
        slashTimer: 0,
        slashDuration: 0.16,
        range: 74,
        arcSpread: Math.PI * 0.65,
        swingDir: 1,
      };

      this.right = {
        id: "right",
        color: "#f43f5e",
        angle: Math.PI,
        cooldown: 0,
        cooldownDuration: 0.28,
        slashTimer: 0,
        slashDuration: 0.16,
        range: 74,
        arcSpread: Math.PI * 0.65,
        swingDir: -1,
      };
    }

    update(dt, player, input) {
      const orbitSpeed = 3.2 + player.moveIntensity * 2.4;
      this.orbitAngle += orbitSpeed * dt;

      this._updateBlade(this.left, dt, player, input.isLeftAttackPressed());
      this._updateBlade(this.right, dt, player, input.isRightAttackPressed());
      this._updateParticles(dt);
    }

    _updateBlade(blade, dt, player, triggerPressed) {
      if (blade.cooldown > 0) {
        blade.cooldown = Math.max(0, blade.cooldown - dt);
      }
      if (blade.slashTimer > 0) {
        blade.slashTimer = Math.max(0, blade.slashTimer - dt);
      }

      if (triggerPressed && blade.cooldown <= 0) {
        blade.angle = player.aimAngle;
        blade.slashTimer = blade.slashDuration;
        blade.cooldown = blade.cooldownDuration;
        blade.swingDir *= -1;
        this._spawnSlashParticles(player, blade);
      }
    }

    _spawnSlashParticles(player, blade) {
      const count = 8;
      for (let i = 0; i < count; i++) {
        const offset = (Math.random() - 0.5) * blade.arcSpread;
        const angle = blade.angle + offset;
        const dist = blade.range * (0.75 + Math.random() * 0.3);
        const speed = 70 + Math.random() * 110;
        this.particles.push({
          x: player.x + Math.cos(angle) * dist,
          y: player.y + Math.sin(angle) * dist,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: 2 + Math.random() * 2.5,
          color: blade.color,
        });
      }
    }

    _updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.life -= dt * 3.6;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
        }
      }
    }

    isSimultaneousSlash() {
      return this.left.slashTimer > 0 && this.right.slashTimer > 0;
    }
  }

  ns.TwinBladesController = TwinBladesController;
})(window.TwinBlades);
