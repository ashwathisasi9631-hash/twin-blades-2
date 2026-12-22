window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class Renderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
    }

    clear() {
      const { width, height } = this.canvas;
      this.ctx.clearRect(0, 0, width, height);
    }

    drawGrid(gridSize = 48) {
      const { width, height } = this.canvas;
      const ctx = this.ctx;

      ctx.save();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let x = gridSize; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = gridSize; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }

      ctx.stroke();
      ctx.restore();
    }

    drawArena(arena) {
      const ctx = this.ctx;
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = 3;
      ctx.strokeRect(arena.x, arena.y, arena.width, arena.height);

      ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
      ctx.lineWidth = 10;
      ctx.strokeRect(arena.x - 5, arena.y - 5, arena.width + 10, arena.height + 10);
      ctx.restore();
    }

    drawObstacles(obstacles) {
      const ctx = this.ctx;
      for (const obs of obstacles) {
        ctx.save();

        // Subtle shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
        ctx.fillRect(obs.x + 4, obs.y + 4, obs.width, obs.height);

        // Main body
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

        // Inner bevel highlight
        ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx.lineWidth = 1;
        ctx.strokeRect(obs.x + 3, obs.y + 3, obs.width - 6, obs.height - 6);

        // Outer border
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 2;
        ctx.strokeRect(obs.x, obs.y, obs.width, obs.height);

        ctx.restore();
      }
    }

    drawTargets(targetManager) {
      const ctx = this.ctx;

      // Draw energy tether between linked dual targets
      const pairs = new Map();
      for (const t of targetManager.targets) {
        if (t.dualPairId) {
          if (!pairs.has(t.dualPairId)) pairs.set(t.dualPairId, []);
          pairs.get(t.dualPairId).push(t);
        }
      }
      for (const pair of pairs.values()) {
        if (pair.length === 2) {
          ctx.save();
          ctx.strokeStyle = "rgba(226, 232, 240, 0.35)";
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(pair[0].x, pair[0].y);
          ctx.lineTo(pair[1].x, pair[1].y);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Draw targets
      for (const t of targetManager.targets) {
        const pulse = 1 + Math.sin(t.pulsePhase) * 0.08;
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.scale(pulse, pulse);

        // Outer ring
        ctx.beginPath();
        ctx.arc(0, 0, t.radius + 4, 0, Math.PI * 2);
        ctx.strokeStyle = t.hitFlash > 0 ? "#ffffff" : "rgba(245, 158, 11, 0.35)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Diamond target body
        ctx.beginPath();
        ctx.moveTo(0, -t.radius);
        ctx.lineTo(t.radius, 0);
        ctx.lineTo(0, t.radius);
        ctx.lineTo(-t.radius, 0);
        ctx.closePath();

        ctx.fillStyle = t.hitFlash > 0 ? "#ffffff" : t.color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#fef3c7";
        ctx.stroke();

        // Inner HP dot if damaged
        if (t.hp < t.maxHp) {
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fillStyle = "#ef4444";
          ctx.fill();
        }

        ctx.restore();
      }

      // Draw destruction particles
      for (const p of targetManager.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw floating score popups
      for (const pop of targetManager.popups) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pop.life);
        ctx.font = "bold 16px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      }
    }

    drawHazards(hazardManager) {
      const ctx = this.ctx;
      for (const h of hazardManager.hazards) {
        // Subtle patrol track line
        ctx.save();
        ctx.strokeStyle = "rgba(244, 63, 94, 0.14)";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(h.minX, h.minY);
        ctx.lineTo(h.maxX, h.maxY);
        ctx.stroke();
        ctx.restore();

        // Spinning hazard core
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(hazardManager.spinAngle);

        ctx.beginPath();
        ctx.arc(0, 0, h.radius + 5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(244, 63, 94, 0.18)";
        ctx.fill();

        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          ctx.lineTo(Math.cos(a) * (h.radius + 2), Math.sin(a) * (h.radius + 2));
          ctx.lineTo(Math.cos(a + Math.PI / 4) * (h.radius * 0.55), Math.sin(a + Math.PI / 4) * (h.radius * 0.55));
        }
        ctx.closePath();
        ctx.fillStyle = "#f43f5e";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#ffe4e6";
        ctx.stroke();

        ctx.restore();
      }
    }

    drawPlayer(player) {
      const ctx = this.ctx;

      // Motion trail
      for (const point of player.trail) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(point.x, point.y, player.radius * (0.4 + 0.4 * point.life), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${point.life * 0.22})`;
        ctx.fill();
        ctx.restore();
      }

      const idlePulse = Math.sin(player.animTime * 4) * 0.05;
      const moveBob = Math.sin(player.animTime * 14) * 2.5 * player.moveIntensity;
      const scale = 1 + idlePulse + player.moveIntensity * 0.04;

      ctx.save();
      ctx.translate(player.x, player.y + moveBob);
      ctx.scale(scale, scale);

      // Outer glow
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 7, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
      ctx.fill();

      // Core body
      ctx.beginPath();
      ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
      ctx.fillStyle = "#38bdf8";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#e0f2fe";
      ctx.stroke();

      // Facing indicator
      ctx.rotate(player.aimAngle);
      ctx.beginPath();
      ctx.moveTo(player.radius - 2, 0);
      ctx.lineTo(player.radius + 9, 0);
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.restore();
    }

    drawTwinBlades(player, blades) {
      const ctx = this.ctx;
      const orbitRadius = player.radius + 24;
      const bladeList = [blades.left, blades.right];
      const simultaneous = blades.isSimultaneousSlash();

      // Draw active slash arcs first
      for (const blade of bladeList) {
        if (blade.slashTimer > 0) {
          this._drawSlashArc(player, blade, simultaneous);
        }
      }

      // Draw slash spark particles
      for (const p of blades.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw blades (sweeping along slash arc if active, otherwise orbiting)
      for (let i = 0; i < bladeList.length; i++) {
        const blade = bladeList[i];
        let angle;
        let dist = orbitRadius;
        let scale = 1;

        if (blade.slashTimer > 0) {
          const t = 1 - blade.slashTimer / blade.slashDuration;
          const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
          const startAngle = blade.angle - (blade.arcSpread / 2) * blade.swingDir;
          const endAngle = blade.angle + (blade.arcSpread / 2) * blade.swingDir;
          angle = startAngle + (endAngle - startAngle) * eased;
          dist = blade.range - 10;
          scale = simultaneous ? 1.35 : 1.2;
        } else {
          angle = blades.orbitAngle + i * Math.PI;
        }

        const bx = player.x + Math.cos(angle) * dist;
        const by = player.y + Math.sin(angle) * dist;

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(angle + Math.PI / 2);
        ctx.scale(scale, scale);

        ctx.beginPath();
        ctx.moveTo(0, -16);
        ctx.lineTo(6, 4);
        ctx.lineTo(0, 12);
        ctx.lineTo(-6, 4);
        ctx.closePath();

        ctx.fillStyle = blade.color;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#f8fafc";
        ctx.stroke();

        ctx.restore();
      }
    }

    _drawSlashArc(player, blade, isSimultaneous) {
      const ctx = this.ctx;
      const progress = 1 - blade.slashTimer / blade.slashDuration;
      const alpha = (1 - progress) * (isSimultaneous ? 0.95 : 0.78);
      const startAngle = blade.angle - (blade.arcSpread / 2) * blade.swingDir;
      const endAngle = blade.angle + (blade.arcSpread / 2) * blade.swingDir;

      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.beginPath();
      ctx.arc(
        0,
        0,
        blade.range,
        Math.min(startAngle, endAngle),
        Math.max(startAngle, endAngle)
      );
      ctx.strokeStyle = blade.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = isSimultaneous ? 14 : 10;
      ctx.lineCap = "round";
      ctx.stroke();

      // Inner bright edge
      ctx.beginPath();
      ctx.arc(
        0,
        0,
        blade.range - 4,
        Math.min(startAngle, endAngle),
        Math.max(startAngle, endAngle)
      );
      ctx.strokeStyle = "#f8fafc";
      ctx.globalAlpha = alpha * 0.85;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.restore();
    }
  }

  ns.Renderer = Renderer;
})(window.TwinBlades);
