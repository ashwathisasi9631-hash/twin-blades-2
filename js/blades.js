window.TwinBlades = window.TwinBlades || {};

(function (ns) {
  "use strict";

  class TwinBladesController {
    constructor() {
      this.orbitAngle = 0;

      this.left = {
        id: "left",
        color: "#38bdf8",
        angle: 0,
        cooldown: 0,
        cooldownDuration: 0.28,
        slashTimer: 0,
        slashDuration: 0.16,
        range: 74,
        arcSpread: Math.PI * 0.65,
        swingDir: 1,
      };

      this.right = {
        id: "right",
        color: "#f43f5e",
        angle: Math.PI,
        cooldown: 0,
        cooldownDuration: 0.28,
        slashTimer: 0,
        slashDuration: 0.16,
        range: 74,
        arcSpread: Math.PI * 0.65,
        swingDir: -1,
      };
    }

    update(dt, player, input) {
      const orbitSpeed = 3.2 + player.moveIntensity * 2.4;
      this.orbitAngle += orbitSpeed * dt;

      this._updateBlade(this.left, dt, player.aimAngle, input.isLeftAttackPressed());
      this._updateBlade(this.right, dt, player.aimAngle, input.isRightAttackPressed());
    }

    _updateBlade(blade, dt, aimAngle, triggerPressed) {
      if (blade.cooldown > 0) {
        blade.cooldown = Math.max(0, blade.cooldown - dt);
      }
      if (blade.slashTimer > 0) {
        blade.slashTimer = Math.max(0, blade.slashTimer - dt);
      }

      if (triggerPressed && blade.cooldown <= 0) {
        blade.angle = aimAngle;
        blade.slashTimer = blade.slashDuration;
        blade.cooldown = blade.cooldownDuration;
        blade.swingDir *= -1;
      }
    }

    isSimultaneousSlash() {
      return this.left.slashTimer > 0 && this.right.slashTimer > 0;
    }
  }

  ns.TwinBladesController = TwinBladesController;
})(window.TwinBlades);
