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

      const margin = 40;
      this.arena = {
        x: margin,
        y: margin + 24,
        width: canvas.width - margin * 2,
        height: canvas.height - (margin * 2 + 24),
      };

      this.player = new ns.Player(
        this.arena.x + this.arena.width / 2,
        this.arena.y + this.arena.height / 2
      );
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
      this.player.update(dt, this.input, this.arena);

      // Orbit twin blades faster when moving
      const orbitSpeed = 3.2 + this.player.moveIntensity * 2.4;
      this.bladeOrbitAngle += orbitSpeed * dt;
    }

    render() {
      this.renderer.clear();
      this.renderer.drawGrid(48);
      this.renderer.drawArena(this.arena);
      this.renderer.drawPlayer(this.player);
      this.renderer.drawTwinBlades(this.player, this.bladeOrbitAngle);
    }
  }

  ns.Game = Game;
})(window.TwinBlades);
