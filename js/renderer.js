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

    drawPlayer(player) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(player.x, player.y);

      // Outer glow
      ctx.beginPath();
      ctx.arc(0, 0, player.radius + 6, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.15)";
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
      ctx.lineTo(player.radius + 8, 0);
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
