window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class InputHandler {
    constructor(canvas, onPauseToggle) {
      this.canvas = canvas;
      this.onPauseToggle = onPauseToggle;
      this.keys = new Set();
      this.mouse = { x: canvas.width / 2, y: canvas.height / 2 };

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

      window.addEventListener("keydown", this._onKeyDown);
      window.addEventListener("keyup", this._onKeyUp);
      this.canvas.addEventListener("mousemove", this._onMouseMove);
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
