window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class HazardManager {
    constructor(arena) {
      this.arena = arena;
      this.speedMultiplier = 1;
      this.hazards = this._createHazards(arena);
      this.spinAngle = 0;
    }

    setSpeedMultiplier(mult) {
      this.speedMultiplier = mult;
    }

    _createHazards(arena) {
      const cx = arena.x + arena.width / 2;
      const cy = arena.y + arena.height / 2;

      return [
        // Top horizontal patrol
        {
          type: "patrol",
          x: cx - 180,
          y: arena.y + 85,
          radius: 15,
          vx: 160,
          vy: 0,
          minX: arena.x + 80,
          maxX: arena.x + arena.width - 80,
          minY: arena.y + 85,
          maxY: arena.y + 85,
        },
        // Bottom horizontal patrol (opposite phase)
        {
          type: "patrol",
          x: cx + 180,
          y: arena.y + arena.height - 85,
          radius: 15,
          vx: -160,
          vy: 0,
          minX: arena.x + 80,
          maxX: arena.x + arena.width - 80,
          minY: arena.y + arena.height - 85,
          maxY: arena.y + arena.height - 85,
        },
        // Center-left vertical patrol
        {
          type: "patrol",
          x: cx - arena.width * 0.14,
          y: cy - 100,
          radius: 14,
          vx: 0,
          vy: 140,
          minX: cx - arena.width * 0.14,
          maxX: cx - arena.width * 0.14,
          minY: arena.y + 70,
          maxY: arena.y + arena.height - 70,
        },
        // Center-right vertical patrol
        {
          type: "patrol",
          x: cx + arena.width * 0.14,
          y: cy + 100,
          radius: 14,
          vx: 0,
          vy: -140,
          minX: cx + arena.width * 0.14,
          maxX: cx + arena.width * 0.14,
          minY: arena.y + 70,
          maxY: arena.y + arena.height - 70,
        },
      ];
    }

    reset() {
      this.hazards = this._createHazards(this.arena);
    }

    update(dt, player, onHit) {
      this.spinAngle += dt * 5;

      for (const h of this.hazards) {
        h.x += h.vx * this.speedMultiplier * dt;
        h.y += h.vy * this.speedMultiplier * dt;

        if (h.x < h.minX) {
          h.x = h.minX;
          h.vx = Math.abs(h.vx);
        } else if (h.x > h.maxX) {
          h.x = h.maxX;
          h.vx = -Math.abs(h.vx);
        }

        if (h.y < h.minY) {
          h.y = h.minY;
          h.vy = Math.abs(h.vy);
        } else if (h.y > h.maxY) {
          h.y = h.maxY;
          h.vy = -Math.abs(h.vy);
        }

        // Circle-vs-circle collision with player
        const dx = player.x - h.x;
        const dy = player.y - h.y;
        const dist = Math.hypot(dx, dy);
        const minDist = player.radius + h.radius;

        if (dist < minDist) {
          const nx = dist > 0.001 ? dx / dist : 1;
          const ny = dist > 0.001 ? dy / dist : 0;
          player.vx = nx * 280;
          player.vy = ny * 280;
          if (typeof onHit === "function") {
            onHit(20);
          }
        }
      }
    }
  }

  ns.HazardManager = HazardManager;
})(window.TwinBlades);
