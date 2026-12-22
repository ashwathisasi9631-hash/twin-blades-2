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

    drawTwinBlades(player, bladeOrbitAngle) {
      const ctx = this.ctx;
      const orbitRadius = player.radius + 24;
      const bladeColors = ["#38bdf8", "#f43f5e"];

      for (let i = 0; i < 2; i++) {
        const angle = bladeOrbitAngle + i * Math.PI;
        const bx = player.x + Math.cos(angle) * orbitRadius;
        const by = player.y + Math.sin(angle) * orbitRadius;

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(angle + Math.PI / 2);

        // Blade shape
        ctx.beginPath();
        ctx.moveTo(0, -16);
        ctx.lineTo(6, 4);
        ctx.lineTo(0, 12);
        ctx.lineTo(-6, 4);
        ctx.closePath();

        ctx.fillStyle = bladeColors[i];
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#f8fafc";
        ctx.stroke();

        ctx.restore();
      }
    }
  }

  ns.Renderer = Renderer;
})(window.TwinBlades);
