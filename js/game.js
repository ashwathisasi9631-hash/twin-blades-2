window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class Game {
    constructor({ canvas, hud, fpsEl, overlay, startBtn, pauseBtn }) {
      this.canvas = canvas;
      this.hud = hud;
      this.fpsEl = fpsEl;
      this.overlay = overlay;
      this.startBtn = startBtn;
      this.pauseBtn = pauseBtn;

      this.state = "menu"; // "menu" | "playing" | "paused"
      this.lastTime = 0;
      this.fpsTimer = 0;
      this.frameCount = 0;

      this.renderer = new ns.Renderer(canvas);
      this.input = new ns.InputHandler(canvas, () => this.togglePause());

      this.player = {
        x: canvas.width / 2,
        y: canvas.height / 2,
        radius: 18,
        speed: 320,
        aimAngle: 0,
      };
      this.bladeOrbitAngle = 0;

      this._bindUI();
    }

    _bindUI() {
      this.startBtn.addEventListener("click", () => {
        if (this.state === "menu") {
          this.start();
        } else if (this.state === "paused") {
          this.resume();
        }
      });

      this.pauseBtn.addEventListener("click", () => this.togglePause());
    }

    start() {
      this.state = "playing";
      this.overlay.classList.add("hidden");
      this.hud.classList.remove("hidden");
      this.lastTime = performance.now();
    }

    pause() {
      if (this.state !== "playing") return;
      this.state = "paused";
      this.startBtn.textContent = "Resume Game";
      this.overlay.classList.remove("hidden");
    }

    resume() {
      if (this.state !== "paused") return;
      this.state = "playing";
      this.overlay.classList.add("hidden");
      this.lastTime = performance.now();
    }

    togglePause() {
      if (this.state === "playing") {
        this.pause();
      } else if (this.state === "paused") {
        this.resume();
      }
    }

    run() {
      this.lastTime = performance.now();
      const loop = (now) => {
        const dt = Math.min((now - this.lastTime) / 1000, 0.05);
        this.lastTime = now;

        this._updateFPS(dt);
        if (this.state === "playing") {
          this.update(dt);
        }
        this.render();

        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    _updateFPS(dt) {
      this.fpsTimer += dt;
      this.frameCount += 1;
      if (this.fpsTimer >= 0.5) {
        const fps = Math.round(this.frameCount / this.fpsTimer);
        this.fpsEl.textContent = `${fps} FPS`;
        this.fpsTimer = 0;
        this.frameCount = 0;
      }
    }

    update(dt) {
      const move = this.input.getMovementVector();
      this.player.x += move.x * this.player.speed * dt;
      this.player.y += move.y * this.player.speed * dt;

      // Clamp player inside canvas bounds
      const pad = this.player.radius + 28;
      this.player.x = Math.max(pad, Math.min(this.canvas.width - pad, this.player.x));
      this.player.y = Math.max(pad, Math.min(this.canvas.height - pad, this.player.y));

      // Aim toward mouse cursor
      const dx = this.input.mouse.x - this.player.x;
      const dy = this.input.mouse.y - this.player.y;
      this.player.aimAngle = Math.atan2(dy, dx);

      // Orbit twin blades
      this.bladeOrbitAngle += 3.2 * dt;
    }

    render() {
      this.renderer.clear();
      this.renderer.drawGrid(48);
      this.renderer.drawPlayer(this.player);
      this.renderer.drawTwinBlades(this.player, this.bladeOrbitAngle);
    }
  }

  ns.Game = Game;
})(window.TwinBlades);
