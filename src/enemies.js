// 2D Anime Fantasy Enemies & Boss (Detection, Attack Animations, Non-Graphic Defeat)

export class Enemy {
  constructor(x, y, type = 'stalker') {
    this.type = type;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.dir = -1;

    if (type === 'boss') {
      this.w = 64;
      this.h = 90;
      this.maxHp = 320;
      this.speed = 115;
      this.damage = 10; // Large HP pool, but weaker strikes than the player
      this.score = 1200;
      this.color = '#ffd166';
      this.detectRange = 540;
      this.attackRange = 70;
    } else if (type === 'ronin') {
      this.w = 38;
      this.h = 58;
      this.maxHp = 75;
      this.speed = 155;
      this.damage = 14;
      this.score = 250;
      this.color = '#ff4d6d';
      this.detectRange = 420;
      this.attackRange = 54;
    } else if (type === 'knight') {
      this.w = 44;
      this.h = 66;
      this.maxHp = 130;
      this.speed = 165;
      this.damage = 20;
      this.score = 400;
      this.color = '#f97316';
      this.detectRange = 480;
      this.attackRange = 60;
    } else if (type === 'wisp') {
      this.w = 34;
      this.h = 34;
      this.maxHp = 50;
      this.speed = 195;
      this.damage = 12;
      this.score = 180;
      this.color = '#38e8ff';
      this.detectRange = 460;
      this.attackRange = 48;
      this.flying = true;
    } else {
      this.w = 32;
      this.h = 46;
      this.maxHp = 45;
      this.speed = 185;
      this.damage = 10;
      this.score = 120;
      this.color = '#a855f7';
      this.detectRange = 380;
      this.attackRange = 44;
    }

    this.hp = this.maxHp;
    this.hitFlash = 0;
    this.attackCooldown = 0.6;

    // State machine: idle | chase | windup | strike | defeated
    this.state = 'idle';
    this.stateTimer = 0;
    this.defeatTimer = 0;
    this.defeatDuration = 0.45;
    this.hasStruck = false;
  }

  update(dt, player, groundY) {
    if (this.state === 'defeated') {
      this.defeatTimer -= dt;
      this.y -= 28 * dt; // gentle astral float-away
      return this.defeatTimer <= 0;
    }

    if (this.hitFlash > 0) this.hitFlash -= dt;
    if (this.attackCooldown > 0) this.attackCooldown -= dt;

    const dx = player.x + player.w / 2 - (this.x + this.w / 2);
    const dist = Math.abs(dx);
    this.dir = dx >= 0 ? 1 : -1;

    if (this.state === 'windup') {
      this.vx *= 0.8;
      this.stateTimer -= dt;
      if (this.stateTimer <= 0) {
        this.state = 'strike';
        this.stateTimer = 0.16;
        this.hasStruck = false;
        this.vx = this.dir * 240;
      }
    } else if (this.state === 'strike') {
      this.stateTimer -= dt;
      if (this.stateTimer <= 0) {
        this.state = 'chase';
        this.attackCooldown = 0.95;
      }
    } else if (dist <= this.attackRange && this.attackCooldown <= 0) {
      this.state = 'windup';
      this.stateTimer = 0.32;
    } else if (dist <= this.detectRange) {
      this.state = 'chase';
      this.vx = this.dir * this.speed;
    } else if (type === 'knight') {
      this.w = 44;
      this.h = 66;
      this.maxHp = 130;
      this.speed = 165;
      this.damage = 20;
      this.score = 400;
      this.color = '#f97316';
      this.detectRange = 480;
      this.attackRange = 60;
    } else if (type === 'wisp') {
      this.w = 34;
      this.h = 34;
      this.maxHp = 50;
      this.speed = 195;
      this.damage = 12;
      this.score = 180;
      this.color = '#38e8ff';
      this.detectRange = 460;
      this.attackRange = 48;
      this.flying = true;
    } else {
      this.state = 'idle';
      this.vx *= 0.85;
    }

    if (this.flying) {
      const targetY = player.y - 18 + Math.sin(this.stateTimer * 4 + this.x * 0.02) * 16;
      this.vy = (targetY - this.y) * 3.5;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
    } else {
      this.vy += 1500 * dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;

      if (this.y + this.h >= groundY) {
        this.y = groundY - this.h;
        this.vy = 0;
      }
    }
    return false;
  }

  getAttackHitbox() {
    if (this.state !== 'strike' || this.hasStruck) return null;
    const reach = this.attackRange;
    return {
      x: this.dir === 1 ? this.x + this.w * 0.5 : this.x + this.w * 0.5 - reach,
      y: this.y,
      w: reach,
      h: this.h,
    };
  }

  takeDamage(amount, knockDir, vfx) {
    if (this.state === 'defeated') return false;
    this.hp -= amount;
    this.hitFlash = 0.14;
    this.vx = knockDir * (this.type === 'boss' ? 90 : 210);
    this.vy = -120;
    vfx.spawnSparks(this.x + this.w / 2, this.y + this.h / 2, '#ffd166', 10);
    vfx.spawnText(this.x + this.w / 2, this.y - 12, `${amount}`, '#ffffff');

    if (this.hp <= 0) {
      this.hp = 0;
      this.state = 'defeated';
      this.defeatTimer = this.defeatDuration;
      vfx.spawnSparks(this.x + this.w / 2, this.y + this.h / 2, this.color, 18);
      return true;
    }
    return false;
  }

  draw(ctx) {
    ctx.save();
    if (this.state === 'defeated') {
      ctx.globalAlpha = Math.max(0, this.defeatTimer / this.defeatDuration);
    }

    const cx = this.x + this.w / 2;
    const cy = this.y + this.h / 2;
    ctx.translate(cx, cy);
    ctx.scale(this.dir, 1);

    if (this.state === 'windup') {
      ctx.rotate(-0.18);
    } else if (this.state === 'strike') {
      ctx.rotate(0.22);
    }

    ctx.fillStyle = this.hitFlash > 0 ? '#ffffff' : '#1b102d';
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(-this.w / 2, -this.h / 2, this.w, this.h, 8);
    ctx.fill();
    ctx.stroke();

    // Glowing visor / eyes
    ctx.fillStyle = this.state === 'windup' ? '#ffffff' : this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 10;
    ctx.fillRect(2, -this.h / 2 + 12, 10, 4);

    // Enemy strike slash arc
    if (this.state === 'strike') {
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(14, 0, this.attackRange * 0.6, -0.9, 0.9);
      ctx.stroke();
    }
    ctx.restore();

    // HP bar above enemy
    if (this.state !== 'defeated' && this.hp < this.maxHp) {
      const barW = this.w + 10;
      const bx = this.x - 5;
      const by = this.y - 12;
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(bx, by, barW, 5);
      ctx.fillStyle = this.color;
      ctx.fillRect(bx, by, barW * Math.max(0, this.hp / this.maxHp), 5);
    }
  }
}
