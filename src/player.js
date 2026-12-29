// 2D Anime Twin-Blades Player Controller

export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 34;
    this.h = 56;
    this.vx = 0;
    this.vy = 0;
    this.dir = 1;

    this.maxHp = 100;
    this.hp = 100;
    this.maxMp = 100;
    this.mp = 100;

    this.speed = 340;
    this.jumpForce = -620;
    this.gravity = 1650;
    this.grounded = false;
    this.jumpsLeft = 2;

    // Combat state
    this.attackTimer = 0;
    this.attackCooldown = 0;
    this.comboStep = 0;
    this.comboResetTimer = 0;
    this.activeHitbox = null;
    this.hitTargets = new Set();

    // Dash state
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.afterimageTimer = 0;

    // Invulnerability
    this.invulnTimer = 0;
    this.animTime = 0;
  }

  update(dt, input, groundY, worldWidth, vfx) {
    this.animTime += dt;
    this.mp = Math.min(this.maxMp, this.mp + 11 * dt);

    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.attackCooldown > 0) this.attackCooldown -= dt;
    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    if (this.comboResetTimer > 0) {
      this.comboResetTimer -= dt;
      if (this.comboResetTimer <= 0) this.comboStep = 0;
    }

    // Dash
    if (input.consumePress('dash') && this.dashCooldown <= 0) {
      this.dashTimer = 0.18;
      this.dashCooldown = 0.55;
      this.invulnTimer = Math.max(this.invulnTimer, 0.2);
      this.vx = this.dir * 820;
      this.vy = 0;
      vfx.spawnSparks(this.x + this.w / 2, this.y + this.h / 2, '#38e8ff', 8);
    }

    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      this.afterimageTimer -= dt;
      if (this.afterimageTimer <= 0) {
        this.afterimageTimer = 0.035;
        vfx.spawnAfterimage(this.x, this.y, this.w, this.h, this.dir);
      }
    } else {
      // Horizontal movement
      let move = 0;
      if (input.isDown('left')) move -= 1;
      if (input.isDown('right')) move += 1;

      if (move !== 0) {
        this.dir = move;
        this.vx = move * this.speed;
      } else {
        this.vx *= Math.pow(0.001, dt);
        if (Math.abs(this.vx) < 8) this.vx = 0;
      }

      // Jump & Double Jump
      if (input.consumePress('jump') && this.jumpsLeft > 0) {
        this.vy = this.jumpForce;
        this.grounded = false;
        this.jumpsLeft -= 1;
        vfx.spawnSparks(this.x + this.w / 2, this.y + this.h, '#ffffff', 6);
      }

      // Gravity
      this.vy += this.gravity * dt;
    }

    // Twin-Blade Combo Attack
    if (input.consumePress('attack') && this.attackCooldown <= 0) {
      this.comboStep = (this.comboStep % 3) + 1;
      this.comboResetTimer = 0.65;
      this.attackTimer = 0.16;
      this.attackCooldown = 0.2;
      this.hitTargets.clear();

      const cx = this.x + this.w / 2 + this.dir * 28;
      const cy = this.y + this.h * 0.45;
      const reach = this.comboStep === 3 ? 86 : 68;
      this.activeHitbox = {
        x: this.dir === 1 ? this.x + this.w * 0.4 : this.x + this.w * 0.6 - reach,
        y: this.y - 6,
        w: reach,
        h: this.h + 12,
        damage: this.comboStep === 3 ? 34 : 20,
      };

      const color = this.comboStep === 2 ? '#38e8ff' : '#ff3366';
      vfx.spawnSlash(cx, cy, this.dir, this.comboStep === 3 ? 52 : 40, -1.1, 1.1, color);
      if (this.grounded) this.vx += this.dir * 90;
    }

    // Special: Astral Tempest
    if (input.consumePress('special') && this.mp >= 40) {
      this.mp -= 40;
      this.attackTimer = 0.26;
      this.invulnTimer = Math.max(this.invulnTimer, 0.3);
      this.hitTargets.clear();
      this.activeHitbox = {
        x: this.x - 75,
        y: this.y - 30,
        w: this.w + 150,
        h: this.h + 60,
        damage: 65,
      };
      const cx = this.x + this.w / 2;
      const cy = this.y + this.h / 2;
      vfx.spawnSlash(cx, cy, 1, 78, 0, Math.PI * 2, '#38e8ff');
      vfx.spawnSlash(cx, cy, -1, 64, 0, Math.PI * 2, '#ff3366');
      vfx.spawnSparks(cx, cy, '#38e8ff', 22);
    }

    if (this.attackTimer > 0) {
      this.attackTimer -= dt;
      if (this.attackTimer <= 0) {
        this.activeHitbox = null;
      }
    }

    // Integrate position
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // World bounds
    this.x = Math.max(12, Math.min(worldWidth - this.w - 12, this.x));

    // Ground collision
    if (this.y + this.h >= groundY) {
      this.y = groundY - this.h;
      this.vy = 0;
      this.grounded = true;
      this.jumpsLeft = 2;
    } else {
      this.grounded = false;
    }
  }

  takeDamage(amount, knockDir, vfx) {
    if (this.invulnTimer > 0) return false;
    this.hp = Math.max(0, this.hp - amount);
    this.invulnTimer = 0.7;
    this.vx = knockDir * 240;
    this.vy = -220;
    vfx.spawnSparks(this.x + this.w / 2, this.y + this.h / 2, '#ff3366', 14);
    vfx.spawnText(this.x + this.w / 2, this.y - 10, `-${amount}`, '#ff4d6d');
    return true;
  }

  draw(ctx) {
    ctx.save();
    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 20) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    const cx = this.x + this.w / 2;
    const cy = this.y + this.h / 2;
    ctx.translate(cx, cy);
    ctx.scale(this.dir, 1);

    // Flowing crimson anime scarf
    const wave = Math.sin(this.animTime * 12) * 5;
    ctx.fillStyle = '#ff3366';
    ctx.beginPath();
    ctx.moveTo(-6, -12);
    ctx.quadraticCurveTo(-24, -14 + wave, -36, -2 + wave * 0.6);
    ctx.quadraticCurveTo(-20, 4 + wave * 0.4, -6, -4);
    ctx.closePath();
    ctx.fill();

    // Body / Cloak
    ctx.fillStyle = '#1b1738';
    ctx.beginPath();
    ctx.roundRect(-13, -12, 26, 32, 6);
    ctx.fill();

    // Trim
    ctx.strokeStyle = '#38e8ff';
    ctx.lineWidth = 2;
    ctx.strokeRect(-11, -10, 22, 28);

    // Head
    ctx.fillStyle = '#ffe5d9';
    ctx.beginPath();
    ctx.arc(0, -20, 10, 0, Math.PI * 2);
    ctx.fill();

    // Anime Hair & Headband
    ctx.fillStyle = '#120e24';
    ctx.beginPath();
    ctx.arc(0, -23, 11, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff3366';
    ctx.fillRect(-10, -24, 20, 4);

    // Glowing Eye
    ctx.fillStyle = '#38e8ff';
    ctx.fillRect(3, -21, 4, 3);

    // Twin Blades (Crimson + Cyan)
    const swingOffset = this.attackTimer > 0 ? 0.9 : 0;
    ctx.save();
    ctx.rotate(swingOffset);
    // Blade 1 (Crimson)
    ctx.strokeStyle = '#ff3366';
    ctx.lineWidth = 3.5;
    ctx.shadowColor = '#ff3366';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(6, 2);
    ctx.lineTo(28, -12);
    ctx.stroke();

    // Blade 2 (Cyan)
    ctx.strokeStyle = '#38e8ff';
    ctx.shadowColor = '#38e8ff';
    ctx.beginPath();
    ctx.moveTo(2, 8);
    ctx.lineTo(24, 14);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }
}
