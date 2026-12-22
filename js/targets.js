window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class TargetManager {
    constructor(arena, obstacleManager) {
      this.arena = arena;
      this.obstacleManager = obstacleManager;
      this.targets = [];
      this.particles = [];
      this.popups = [];
      this.maxTargets = 5;
      this.defaultHp = 1;
      this.nextId = 1;
      this.spawnTimer = 0;

      this._leftHitIds = new Set();
      this._rightHitIds = new Set();
      this._wasLeftSlashing = false;
      this._wasRightSlashing = false;
    }

    update(dt, player, blades, onScore) {
      // Reset per-slash hit tracking when a new slash starts
      const leftSlashing = blades.left.slashTimer > 0;
      const rightSlashing = blades.right.slashTimer > 0;
      if (leftSlashing && !this._wasLeftSlashing) this._leftHitIds.clear();
      if (rightSlashing && !this._wasRightSlashing) this._rightHitIds.clear();
      this._wasLeftSlashing = leftSlashing;
      this._wasRightSlashing = rightSlashing;

      // Maintain target count
      this.spawnTimer -= dt;
      if (this.targets.length < this.maxTargets && this.spawnTimer <= 0) {
        if (this.defaultHp >= 2 && !this.targets.some((t) => t.dualPairId)) {
          this._spawnDualPair(player);
        } else {
          this._spawnTarget(player);
        }
        this.spawnTimer = 0.65;
      }

      // Update targets & check blade hits
      for (let i = this.targets.length - 1; i >= 0; i--) {
        const t = this.targets[i];
        t.pulsePhase += dt * 4;
        if (t.hitFlash > 0) t.hitFlash = Math.max(0, t.hitFlash - dt);

        if (leftSlashing && !this._leftHitIds.has(t.id)) {
          if ((!t.requiredBlade || t.requiredBlade === "left") && this._isHitByBlade(t, player, blades.left)) {
            this._leftHitIds.add(t.id);
            this._damageTarget(t, 1, blades.left.color);
          }
        }

        if (rightSlashing && !this._rightHitIds.has(t.id)) {
          if ((!t.requiredBlade || t.requiredBlade === "right") && this._isHitByBlade(t, player, blades.right)) {
            this._rightHitIds.add(t.id);
            this._damageTarget(t, 1, blades.right.color);
          }
        }

        if (t.hp <= 0) {
          const bonus = blades.isSimultaneousSlash() ? 2 : 1;
          const basePoints = t.dualPairId ? 150 : t.points;
          const points = basePoints * bonus;
          this._spawnDestructionEffect(t, points);
          this.targets.splice(i, 1);
          if (typeof onScore === "function") onScore(points);
        }
      }

      // Update destruction particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.life -= dt * 2.6;
        if (p.life <= 0) this.particles.splice(i, 1);
      }

      // Update floating score popups
      for (let i = this.popups.length - 1; i >= 0; i--) {
        const pop = this.popups[i];
        pop.y -= 38 * dt;
        pop.life -= dt * 1.4;
        if (pop.life <= 0) this.popups.splice(i, 1);
      }
    }

    _isHitByBlade(target, player, blade) {
      const dx = target.x - player.x;
      const dy = target.y - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist > blade.range + target.radius) return false;

      const angleToTarget = Math.atan2(dy, dx);
      let diff = angleToTarget - blade.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;

      return Math.abs(diff) <= blade.arcSpread / 2 + 0.2;
    }

    _damageTarget(target, amount, hitColor) {
      target.hp -= amount;
      target.hitFlash = 0.12;
      for (let i = 0; i < 5; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 60 + Math.random() * 90;
        this.particles.push({
          x: target.x,
          y: target.y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 0.7,
          size: 2.5,
          color: hitColor,
        });
      }
    }

    _spawnDestructionEffect(target, points) {
      for (let i = 0; i < 14; i++) {
        const a = (Math.PI * 2 * i) / 14 + Math.random() * 0.2;
        const s = 90 + Math.random() * 140;
        this.particles.push({
          x: target.x,
          y: target.y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 1,
          size: 3 + Math.random() * 2.5,
          color: target.color,
        });
      }
      this.popups.push({
        x: target.x,
        y: target.y - 10,
        text: `+${points}`,
        life: 1,
        color: points > 100 ? "#fde047" : "#f8fafc",
      });
    }

    _spawnTarget(player) {
      const radius = 18;
      const pad = radius + 16;

      for (let attempt = 0; attempt < 20; attempt++) {
        const x = this.arena.x + pad + Math.random() * (this.arena.width - pad * 2);
        const y = this.arena.y + pad + Math.random() * (this.arena.height - pad * 2);

        if (Math.hypot(x - player.x, y - player.y) < 120) continue;

        let blocked = false;
        for (const obs of this.obstacleManager.obstacles) {
          if (
            x + radius > obs.x - 8 &&
            x - radius < obs.x + obs.width + 8 &&
            y + radius > obs.y - 8 &&
            y - radius < obs.y + obs.height + 8
          ) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;

        this.targets.push({
          id: this.nextId++,
          x,
          y,
          radius,
          hp: this.defaultHp,
          maxHp: this.defaultHp,
          points: 100,
          color: "#f59e0b",
          pulsePhase: Math.random() * Math.PI * 2,
          hitFlash: 0,
        });
        return;
      }
    }

    _spawnDualPair(player) {
      const pairId = this.nextId++;
      const radius = 18;
      const cx = this.arena.x + this.arena.width / 2;
      const cy = this.arena.y + this.arena.height / 2;
      const offset = 64;

      const leftPos = { x: Math.max(this.arena.x + 60, cx - offset), y: cy };
      const rightPos = { x: Math.min(this.arena.x + this.arena.width - 60, cx + offset), y: cy };

      if (Math.hypot(player.x - cx, player.y - cy) < 90) {
        leftPos.y = this.arena.y + 130;
        rightPos.y = this.arena.y + 130;
      }

      this.targets.push(
        {
          id: this.nextId++,
          dualPairId: pairId,
          requiredBlade: "left",
          x: leftPos.x,
          y: leftPos.y,
          radius,
          hp: 1,
          maxHp: 1,
          points: 150,
          color: "#38bdf8",
          pulsePhase: 0,
          hitFlash: 0,
        },
        {
          id: this.nextId++,
          dualPairId: pairId,
          requiredBlade: "right",
          x: rightPos.x,
          y: rightPos.y,
          radius,
          hp: 1,
          maxHp: 1,
          points: 150,
          color: "#f43f5e",
          pulsePhase: Math.PI,
          hitFlash: 0,
        }
      );
    }
  }

  ns.TargetManager = TargetManager;
})(window.TwinBlades);
