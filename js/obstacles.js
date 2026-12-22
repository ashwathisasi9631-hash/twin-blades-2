window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class ObstacleManager {
    constructor(arena) {
      this.obstacles = this._createBalancedLayout(arena);
    }

    _createBalancedLayout(arena) {
      const cx = arena.x + arena.width / 2;
      const cy = arena.y + arena.height / 2;

      const pillarW = 56;
      const pillarH = 56;
      const offsetX = arena.width * 0.24;
      const offsetY = arena.height * 0.24;

      const flankW = 36;
      const flankH = 110;
      const flankOffsetX = arena.width * 0.36;

      return [
        // Four symmetrical quadrant pillars
        { x: cx - offsetX - pillarW / 2, y: cy - offsetY - pillarH / 2, width: pillarW, height: pillarH },
        { x: cx + offsetX - pillarW / 2, y: cy - offsetY - pillarH / 2, width: pillarW, height: pillarH },
        { x: cx - offsetX - pillarW / 2, y: cy + offsetY - pillarH / 2, width: pillarW, height: pillarH },
        { x: cx + offsetX - pillarW / 2, y: cy + offsetY - pillarH / 2, width: pillarW, height: pillarH },
        // Two symmetrical flank cover blocks
        { x: cx - flankOffsetX - flankW / 2, y: cy - flankH / 2, width: flankW, height: flankH },
        { x: cx + flankOffsetX - flankW / 2, y: cy - flankH / 2, width: flankW, height: flankH },
      ];
    }

    resolveCircleCollision(entity) {
      for (const rect of this.obstacles) {
        const closestX = Math.max(rect.x, Math.min(entity.x, rect.x + rect.width));
        const closestY = Math.max(rect.y, Math.min(entity.y, rect.y + rect.height));

        const dx = entity.x - closestX;
        const dy = entity.y - closestY;
        const distSq = dx * dx + dy * dy;

        if (distSq < entity.radius * entity.radius) {
          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = entity.radius - dist;
            entity.x += nx * overlap;
            entity.y += ny * overlap;

            // Cancel velocity into the obstacle so sliding feels smooth
            const dot = entity.vx * nx + entity.vy * ny;
            if (dot < 0) {
              entity.vx -= dot * nx;
              entity.vy -= dot * ny;
            }
          } else {
            // Fallback if center is exactly on edge
            entity.y = rect.y - entity.radius;
            if (entity.vy > 0) entity.vy = 0;
          }
        }
      }
    }
  }

  ns.ObstacleManager = ObstacleManager;
})(window.TwinBlades);
