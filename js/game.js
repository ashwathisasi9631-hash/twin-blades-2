window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class Game {
    constructor({ canvas, hud, fpsEl, scoreEl, levelEl, hpFillEl, overlay, overlayTitle, overlaySubtitle, startBtn, pauseBtn, controlsBtn, controlGuide, leftCdEl, rightCdEl }) {
      this.canvas = canvas;
      this.hud = hud;
      this.fpsEl = fpsEl;
      this.scoreEl = scoreEl;
      this.levelEl = levelEl;
      this.hpFillEl = hpFillEl;
      this.overlay = overlay;
      this.overlayTitle = overlayTitle;
      this.overlaySubtitle = overlaySubtitle;
      this.startBtn = startBtn;
      this.pauseBtn = pauseBtn;
      this.controlsBtn = controlsBtn;
      this.controlGuide = controlGuide;
      this.leftCdEl = leftCdEl;
      this.rightCdEl = rightCdEl;
      this.showControlGuide = true;

      this.state = "menu"; // "menu" | "playing" | "paused"
      this.lastTime = 0;
      this.fpsTimer = 0;
      this.frameCount = 0;

      this.renderer = new ns.Renderer(canvas);
      this.input = new ns.InputHandler(
        canvas,
        () => this.togglePause(),
        () => this.toggleControlGuide()
      );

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
      this.obstacleManager = new ns.ObstacleManager(this.arena);
      this.hazardManager = new ns.HazardManager(this.arena);
      this.hazardManager.setSpeedMultiplier(0.75);
      this.targetManager = new ns.TargetManager(this.arena, this.obstacleManager);
      this.blades = new ns.TwinBladesController();
      this.score = 0;
      this.hp = 100;
      this.maxHp = 100;
      this.iFrames = 0;
      this.level = 1;
      this.step = 1;
      this.stepKills = 0;
      this.stepGoal = 5;

      this._bindUI();
    }

    _bindUI() {
      this.startBtn.addEventListener("click", () => {
        if (this.state === "menu") {
          this.start();
        } else if (this.state === "paused") {
          this.resume();
        } else if (this.state === "complete") {
          this.restart();
        } else if (this.state === "level_complete") {
          this.startLevel2();
        }
      });

      this.pauseBtn.addEventListener("click", () => this.togglePause());
      if (this.controlsBtn) {
        this.controlsBtn.addEventListener("click", () => this.toggleControlGuide());
      }
    }

    toggleControlGuide() {
      this.showControlGuide = !this.showControlGuide;
      if (this.controlGuide && this.state === "playing") {
        this.controlGuide.classList.toggle("hidden", !this.showControlGuide);
      }
    }

    start() {
      this.state = "playing";
      this.overlay.classList.add("hidden");
      this.hud.classList.remove("hidden");
      if (this.controlGuide) {
        this.controlGuide.classList.toggle("hidden", !this.showControlGuide);
      }
      this._updateLevelHUD();
      this.lastTime = performance.now();
    }

    restart() {
      this.score = 0;
      this.level = 1;
      this.step = 1;
      this.stepKills = 0;
      this.stepGoal = 5;
      this.targetManager.defaultHp = 1;
      this.targetManager.targets = [];
      this.targetManager.particles = [];
      this.targetManager.popups = [];
      this.player.x = this.arena.x + this.arena.width / 2;
      this.player.y = this.arena.y + this.arena.height / 2;
      this.player.vx = 0;
      this.player.vy = 0;
      this.player.trail = [];
      this.hp = this.maxHp;
      this.iFrames = 0;
      this.hazardManager.setSpeedMultiplier(0.75);
      this.hazardManager.reset();
      if (this.hpFillEl) this.hpFillEl.style.width = "100%";
      if (this.scoreEl) this.scoreEl.textContent = "0";
      if (this.overlayTitle) this.overlayTitle.textContent = "TWIN BLADES";
      if (this.overlaySubtitle) this.overlaySubtitle.textContent = "2D HTML5 Canvas Action Project";
      this.startBtn.textContent = "Start Game";
      this.start();
    }

    startLevel2() {
      this.level = 2;
      this.step = 1;
      this.stepKills = 0;
      this.stepGoal = 12;
      this.targetManager.defaultHp = 2;
      this.targetManager.targets = [];
      this.targetManager.particles = [];
      this.targetManager.popups = [];
      this.hazardManager.setSpeedMultiplier(1.45);
      this.hazardManager.reset();
      this.hp = Math.min(this.maxHp, this.hp + 20);
      if (this.hpFillEl) {
        this.hpFillEl.style.width = `${Math.round((this.hp / this.maxHp) * 100)}%`;
      }
      this.start();
    }

    _updateLevelHUD() {
      if (this.levelEl) {
        if (this.level === 1) {
          this.levelEl.textContent = `LVL 1 • STEP ${this.step} (${this.stepKills}/${this.stepGoal})`;
        } else {
          this.levelEl.textContent = `LVL 2 • PRECISION (${this.stepKills}/${this.stepGoal})`;
        }
      }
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
      if (this.iFrames > 0) {
        this.iFrames = Math.max(0, this.iFrames - dt);
      }

      this.player.update(dt, this.input, this.arena);
      this.obstacleManager.resolveCircleCollision(this.player);
      this.blades.update(dt, this.player, this.input);
      this.hazardManager.update(dt, this.player, (damage) => this._onPlayerHit(damage));
      this.targetManager.update(dt, this.player, this.blades, (points) => {
        this.score += points;
        if (this.scoreEl) this.scoreEl.textContent = String(this.score);
        this._advanceLevelProgress();
      });
      this._updateCooldownHUD();
    }

    _onPlayerHit(damage) {
      if (this.iFrames > 0 || this.state !== "playing") return;
      this.hp = Math.max(0, this.hp - damage);
      this.iFrames = 1.0;
      if (this.hpFillEl) {
        this.hpFillEl.style.width = `${Math.round((this.hp / this.maxHp) * 100)}%`;
      }
      if (this.hp <= 0) {
        this.state = "complete";
        if (this.overlayTitle) this.overlayTitle.textContent = "GAME OVER";
        if (this.overlaySubtitle) this.overlaySubtitle.textContent = `Final Score: ${this.score}`;
        this.startBtn.textContent = "Play Again";
        this.overlay.classList.remove("hidden");
      }
    }

    _advanceLevelProgress() {
      this.stepKills += 1;
      if (this.stepKills >= this.stepGoal) {
        if (this.level === 1 && this.step === 1) {
          this.step = 2;
          this.stepKills = 0;
          this.stepGoal = 8;
          this.targetManager.defaultHp = 2;
          this.hazardManager.setSpeedMultiplier(1.0);
        } else if (this.level === 1 && this.step === 2) {
          this.state = "level_complete";
          if (this.overlayTitle) this.overlayTitle.textContent = "LEVEL 1 COMPLETE!";
          if (this.overlaySubtitle) this.overlaySubtitle.textContent = `Score: ${this.score} • Ready for Level 2?`;
          this.startBtn.textContent = "Start Level 2";
          this.overlay.classList.remove("hidden");
        } else {
          this.state = "complete";
          if (this.overlayTitle) this.overlayTitle.textContent = "VICTORY!";
          if (this.overlaySubtitle) this.overlaySubtitle.textContent = `Level 2 Cleared! Final Score: ${this.score}`;
          this.startBtn.textContent = "Play Again";
          this.overlay.classList.remove("hidden");
        }
      }
      this._updateLevelHUD();
    }

    _updateCooldownHUD() {
      if (this.leftCdEl) {
        const ready = 1 - this.blades.left.cooldown / this.blades.left.cooldownDuration;
        this.leftCdEl.style.width = `${Math.round(ready * 100)}%`;
      }
      if (this.rightCdEl) {
        const ready = 1 - this.blades.right.cooldown / this.blades.right.cooldownDuration;
        this.rightCdEl.style.width = `${Math.round(ready * 100)}%`;
      }
    }

    render() {
      this.renderer.clear();
      this.renderer.drawGrid(48);
      this.renderer.drawArena(this.arena);
      this.renderer.drawObstacles(this.obstacleManager.obstacles);
      this.renderer.drawHazards(this.hazardManager);
      this.renderer.drawTargets(this.targetManager);
      this.renderer.drawPlayer(this.player);
      this.renderer.drawTwinBlades(this.player, this.blades);
    }
  }

  ns.Game = Game;
})(window.TwinBlades);
