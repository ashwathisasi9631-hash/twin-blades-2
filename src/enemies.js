// 2D Anime Fantasy Enemies & Boss

export class Enemy {
  constructor(x, y, type = 'stalker') {
    this.type = type;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.dir = -1;

    if (type === 'boss') {
      this.w = 58;
      this.h = 84;
      this.maxHp = 280;
      this.speed = 135;
      this.damage = 22;
      this.score = 1200;
      this.color = '#ffd166';
    } else if (type === 'ronin') {
      this.w = 38;
      this.h = 58;
      this.maxHp = 75;
      this.speed = 155;
      this.damage = 14;
      this.score = 250;
      this.color = '#ff4d6d';
    } else {
      this.w = 32;
      this.h = 46;
      this.maxHp = 45;
      this.speed = 185;
      this.damage = 10;
      this.score = 120;
      this.color = '#a855f7';
    }

    this.hp = this.maxHp;
    this.hitFlash = 0;
    this.attackCooldown = 0.6;
  }

  update(dt, player, groundY) {
    if (this.hitFlash > 0) this.hitFlash -= dt;
    if (this.attackCooldown > 0) this.attackCooldown -= dt;

    const dx = player.x + player.w / 2 - (this.x + this.w / 2);
    this.dir = dx >= 0 ? 1 : -1;

    if (Math.abs(dx) > 26) {
      this.vx = this.dir * this.speed;
    } else {
      this.vx *= 0.8;
    }

    this.vy += 1500 * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (this.y + this.h >= groundY) {
      this.y = groundY - this.h;
      this.vy = 0;
    }
  }

  takeDamage(amount, knockDir, vfx) {
    this.hp -= amount;
    this.hitFlash = 0.14;
    this.vx = knockDir * (this.type === 'boss' ? 90 : 210);
    this.vy = -120;
    vfx.spawnSparks(this.x + this.w / 2, this.y + this.h / 2, '#ffd166', 10);
    vfx.spawnText(this.x + this.w / 2, this.y - 12, `${amount}`, '#ffffff');
    return this.hp <= 0;
  }

  draw(ctx) {
    ctx.save();
    const cx = this.x + this.w / 2;
    const cy = this.y + this.h / 2;
    ctx.translate(cx, cy);
    ctx.scale(this.dir, 1);

    ctx.fillStyle = this.hitFlash > 0 ? '#ffffff' : '#1b102d';
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(-this.w / 2, -this.h / 2, this.w, this.h, 8);
    ctx.fill();
    ctx.stroke();

    // Glowing animevisor / eyes
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 10;
    ctx.fillRect(2, -this.h / 2 + 12, 10, 4);
    ctx.restore();

    // HP bar above enemy
    if (this.hp < this.maxHp) {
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
