// 2D Anime Female Twin-Swords Controller (Black & Red Dress Code + Smooth Animations)

export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 34;
    this.h = 58;
    this.vx = 0;
    this.vy = 0;
    this.dir = 1;

    this.maxHp = 100;
    this.hp = 100;
    this.maxMp = 100;
    this.mp = 100;

    this.speed = 350;
    this.jumpForce = -630;
    this.gravity = 1650;
    this.grounded = false;
    this.jumpsLeft = 2;

    // Combat state
    this.attackTimer = 0;
    this.attackDuration = 0.18;
    this.attackCooldown = 0;
    this.comboStep = 0;
    this.comboResetTimer = 0;
    this.activeHitbox = null;
    this.hitTargets = new Set();

    // Dash state
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.afterimageTimer = 0;

    // Animation state
    this.state = 'idle'; // idle | run | jump | attack
    this.animTime = 0;
    this.runCycle = 0;
    this.invulnTimer = 0;

    // Weapon collection: distinct twin blades with unique powers
    this.weaponIndex = 0;
    this.unlockedWeapons = [true, false, false, false];
    this.weapons = [
      { name: 'Crimson Katanas', reach: 72, damage: 22, cooldown: 0.21, color: '#ff2a55', length: 26 },
      { name: 'Obsidian Daggers', reach: 54, damage: 15, cooldown: 0.11, color: '#38e8ff', length: 17 },
      { name: 'Eclipse Greatswords', reach: 92, damage: 34, cooldown: 0.34, color: '#ffd166', length: 34 },
      { name: 'Astral Sabers', reach: 80, damage: 26, cooldown: 0.22, color: '#c084fc', length: 29 },
    ];
  }

  update(dt, input, groundY, worldWidth, vfx, platforms = []) {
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
      vfx.spawnSparks(this.x + this.w / 2, this.y + this.h / 2, '#ff3366', 10);
    }

    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      this.afterimageTimer -= dt;
      if (this.afterimageTimer <= 0) {
        this.afterimageTimer = 0.032;
        vfx.spawnAfterimage(this.x, this.y, this.w, this.h, this.dir, 'rgba(255, 51, 102, 0.45)');
      }
    } else {
      // Smooth horizontal movement
      let move = 0;
      if (input.isDown('left')) move -= 1;
      if (input.isDown('right')) move += 1;

      const targetVx = move * this.speed;
      const accel = this.grounded ? 18 : 12;
      this.vx += (targetVx - this.vx) * Math.min(1, dt * accel);
      if (move !== 0) this.dir = move;
      if (Math.abs(this.vx) < 4 && move === 0) this.vx = 0;

      // Jump & Double Jump
      if (input.consumePress('jump') && this.jumpsLeft > 0) {
        this.vy = this.jumpForce;
        this.grounded = false;
        this.jumpsLeft -= 1;
        vfx.spawnSparks(this.x + this.w / 2, this.y + this.h, '#ff6b8b', 7);
      }

      this.vy += this.gravity * dt;
    }

    // Weapon Change (cycles through unlocked weapons)
    if (input.consumePress('weapon')) {
      for (let step = 1; step <= this.weapons.length; step++) {
        const next = (this.weaponIndex + step) % this.weapons.length;
        if (this.unlockedWeapons[next]) {
          this.weaponIndex = next;
          break;
        }
      }
      const w = this.weapons[this.weaponIndex];
      vfx.spawnSparks(this.x + this.w / 2, this.y + this.h / 2, w.color, 10);
      vfx.spawnText(this.x + this.w / 2, this.y - 18, w.name, w.color);
    }

    // Twin-Sword Combo Attack
    if (input.consumePress('attack') && this.attackCooldown <= 0) {
      const w = this.weapons[this.weaponIndex];
      this.comboStep = (this.comboStep % 3) + 1;
      this.comboResetTimer = 0.65;
      this.attackTimer = this.attackDuration;
      this.attackCooldown = w.cooldown;
      this.hitTargets.clear();

      const cx = this.x + this.w / 2 + this.dir * 28;
      const cy = this.y + this.h * 0.45;
      const reach = this.comboStep === 3 ? w.reach + 16 : w.reach;
      this.activeHitbox = {
        x: this.dir === 1 ? this.x + this.w * 0.4 : this.x + this.w * 0.6 - reach,
        y: this.y - 6,
        w: reach,
        h: this.h + 12,
        damage: this.comboStep === 3 ? w.damage + 12 : w.damage,
      };

      const color = this.comboStep === 2 ? '#ffffff' : w.color;
      vfx.spawnSlash(cx, cy, this.dir, this.comboStep === 3 ? 54 : 42, -1.15, 1.15, color);
      if (this.grounded) this.vx += this.dir * 85;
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
      vfx.spawnSlash(cx, cy, 1, 80, 0, Math.PI * 2, '#ff3366');
      vfx.spawnSlash(cx, cy, -1, 64, 0, Math.PI * 2, '#ffffff');
      vfx.spawnSparks(cx, cy, '#ff3366', 24);
    }

    if (this.attackTimer > 0) {
      this.attackTimer -= dt;
      if (this.attackTimer <= 0) this.activeHitbox = null;
    }

    // Integrate position
    const prevBottom = this.y + this.h;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.x = Math.max(12, Math.min(worldWidth - this.w - 12, this.x));

    let landed = false;
    // Platform collisions (one-way from above)
    if (this.vy >= 0) {
      for (const p of platforms) {
        if (
          this.x + this.w > p.x &&
          this.x < p.x + p.w &&
          prevBottom <= p.y + 8 &&
          this.y + this.h >= p.y
        ) {
          this.y = p.y - this.h;
          this.vy = 0;
          this.grounded = true;
          this.jumpsLeft = 2;
          landed = true;
          break;
        }
      }
    }

    if (!landed && this.y + this.h >= groundY) {
      this.y = groundY - this.h;
      this.vy = 0;
      this.grounded = true;
      this.jumpsLeft = 2;
    } else if (!landed) {
      this.grounded = false;
    }

    // Determine animation state
    if (this.attackTimer > 0) {
      this.state = 'attack';
    } else if (!this.grounded) {
      this.state = 'jump';
    } else if (Math.abs(this.vx) > 25) {
      this.state = 'run';
      this.runCycle += dt * 14;
    } else {
      this.state = 'idle';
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

    // Smooth pose parameters
    const idleBob = this.state === 'idle' ? Math.sin(this.animTime * 4) * 1.8 : 0;
    const runBob = this.state === 'run' ? Math.abs(Math.sin(this.runCycle)) * -3.5 : 0;
    const lean = this.state === 'run' ? 0.16 : this.state === 'attack' ? 0.22 : 0;
    const legSwing = this.state === 'run' ? Math.sin(this.runCycle) * 8 : this.state === 'jump' ? 5 : 0;

    ctx.translate(0, idleBob + runBob);
    ctx.rotate(lean);

    // Flowing long dark hair (behind)
    const hairWave = Math.sin(this.animTime * 9) * (this.state === 'run' ? 6 : 2.5);
    ctx.fillStyle = '#110b1c';
    ctx.beginPath();
    ctx.moveTo(-4, -24);
    ctx.quadraticCurveTo(-20, -14 + hairWave, -24, 6 + hairWave * 0.6);
    ctx.quadraticCurveTo(-12, 4, -4, -12);
    ctx.closePath();
    ctx.fill();

    // Crimson hair ribbon
    ctx.fillStyle = '#ff2a55';
    ctx.fillRect(-10, -24, 6, 4);

    // Legs (black thigh-high boots)
    ctx.strokeStyle = '#0d0914';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, 12);
    ctx.lineTo(-4 - legSwing, 27);
    ctx.moveTo(4, 12);
    ctx.lineTo(4 + legSwing, 27);
    ctx.stroke();

    // Red-trimmed battle skirt (black & red dress code)
    ctx.fillStyle = '#120c1c';
    ctx.beginPath();
    ctx.moveTo(-9, 2);
    ctx.lineTo(9, 2);
    ctx.lineTo(14 + (this.state === 'run' ? 4 : 0), 17);
    ctx.lineTo(-14 - (this.state === 'run' ? 4 : 0), 17);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ff2a55';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Fitted black bodice with crimson corset trim
    ctx.fillStyle = '#140e20';
    ctx.beginPath();
    ctx.roundRect(-9, -12, 18, 16, 4);
    ctx.fill();
    ctx.fillStyle = '#ff2a55';
    ctx.fillRect(-2, -10, 4, 12);

    // Flowing crimson scarf
    const scarfWave = Math.sin(this.animTime * 11) * 5;
    ctx.fillStyle = '#ff2a55';
    ctx.beginPath();
    ctx.moveTo(-5, -12);
    ctx.quadraticCurveTo(-22, -14 + scarfWave, -34, -3 + scarfWave * 0.6);
    ctx.quadraticCurveTo(-18, 2 + scarfWave * 0.3, -5, -6);
    ctx.closePath();
    ctx.fill();

    // Head
    ctx.fillStyle = '#ffe5d9';
    ctx.beginPath();
    ctx.arc(0, -20, 9.5, 0, Math.PI * 2);
    ctx.fill();

    // Hair bangs & crimson eye
    ctx.fillStyle = '#110b1c';
    ctx.beginPath();
    ctx.arc(0, -23, 10, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff2a55';
    ctx.fillRect(3, -21, 4, 3);

    // Two Swords (uses active weapon length & color)
    const activeWeapon = this.weapons[this.weaponIndex];
    const swing =
      this.state === 'attack'
        ? (1 - this.attackTimer / this.attackDuration) * 2.1 - 0.9
        : this.state === 'run'
        ? -0.35
        : 0.1;

    // Sword 1 (Main hand)
    ctx.save();
    ctx.translate(6, -2);
    ctx.rotate(swing);
    ctx.strokeStyle = activeWeapon.color;
    ctx.lineWidth = 3.2;
    ctx.shadowColor = activeWeapon.color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(activeWeapon.length, -14);
    ctx.stroke();
    ctx.restore();

    // Sword 2 (Off-hand)
    ctx.save();
    ctx.translate(-4, 2);
    ctx.rotate(-swing * 0.7 + 0.3);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2.8;
    ctx.shadowColor = activeWeapon.color;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(activeWeapon.length - 4, 12);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }
}
