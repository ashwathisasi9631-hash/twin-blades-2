window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class InputHandler {
    constructor(canvas, onPauseToggle, onControlsToggle) {
      this.canvas = canvas;
      this.onPauseToggle = onPauseToggle;
      this.onControlsToggle = onControlsToggle;
      this.keys = new Set();
      this.mouse = { x: canvas.width / 2, y: canvas.height / 2 };
      this.mouseButtons = { left: false, right: false };

      this._onKeyDown = (e) => {
        const key = e.key.toLowerCase();
        if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
          e.preventDefault();
        }
        if ((key === "escape" || key === "p") && !e.repeat) {
          if (typeof this.onPauseToggle === "function") {
            this.onPauseToggle();
          }
        }
        if (key === "h" && !e.repeat) {
          if (typeof this.onControlsToggle === "function") {
            this.onControlsToggle();
          }
        }
        this.keys.add(key);
      };

      this._onKeyUp = (e) => {
        this.keys.delete(e.key.toLowerCase());
      };

      this._onMouseMove = (e) => {
        const rect = this.canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        this.mouse.x = (e.clientX - rect.left) * scaleX;
        this.mouse.y = (e.clientY - rect.top) * scaleY;
      };

      this._onMouseDown = (e) => {
        if (e.button === 0) this.mouseButtons.left = true;
        if (e.button === 2) this.mouseButtons.right = true;
      };

      this._onMouseUp = (e) => {
        if (e.button === 0) this.mouseButtons.left = false;
        if (e.button === 2) this.mouseButtons.right = false;
      };

      this._onContextMenu = (e) => e.preventDefault();

      window.addEventListener("keydown", this._onKeyDown);
      window.addEventListener("keyup", this._onKeyUp);
      this.canvas.addEventListener("mousemove", this._onMouseMove);
      this.canvas.addEventListener("mousedown", this._onMouseDown);
      window.addEventListener("mouseup", this._onMouseUp);
      this.canvas.addEventListener("contextmenu", this._onContextMenu);
      window.addEventListener("blur", () => {
        this.keys.clear();
        this.mouseButtons.left = false;
        this.mouseButtons.right = false;
      });
    }

    isLeftAttackPressed() {
      return this.mouseButtons.left || this.keys.has("j");
    }

    isRightAttackPressed() {
      return this.mouseButtons.right || this.keys.has("k");
    }

    getMovementVector() {
      let dx = 0;
      let dy = 0;
      if (this.keys.has("w") || this.keys.has("arrowup")) dy -= 1;
      if (this.keys.has("s") || this.keys.has("arrowdown")) dy += 1;
      if (this.keys.has("a") || this.keys.has("arrowleft")) dx -= 1;
      if (this.keys.has("d") || this.keys.has("arrowright")) dx += 1;

      if (dx !== 0 && dy !== 0) {
        const inv = 1 / Math.SQRT2;
        dx *= inv;
        dy *= inv;
      }
      return { x: dx, y: dy };
    }
  }

  ns.InputHandler = InputHandler;
})(window.TwinBlades);
