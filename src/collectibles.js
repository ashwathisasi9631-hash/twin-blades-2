// 2D Collectibles: Coins, Weapon Pickups, and Hidden Relics

export class Collectible {
  constructor(x, y, kind = 'coin', weaponIndex = 0) {
    this.x = x;
    this.y = y;
    this.w = kind === 'coin' ? 18 : 26;
    this.h = kind === 'coin' ? 18 : 26;
    this.kind = kind; // 'coin' | 'weapon' | 'relic'
    this.weaponIndex = weaponIndex;
    this.bobTime = Math.random() * Math.PI * 2;
  }

  update(dt) {
    this.bobTime += dt * 4;
  }

  draw(ctx) {
    const by = this.y + Math.sin(this.bobTime) * 5;
    ctx.save();
    ctx.translate(this.x + this.w / 2, by + this.h / 2);

    if (this.kind === 'coin') {
      ctx.fillStyle = '#ffd166';
      ctx.shadowColor = '#ffd166';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff3b0';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (this.kind === 'weapon') {
      ctx.fillStyle = '#38e8ff';
      ctx.shadowColor = '#38e8ff';
      ctx.shadowBlur = 14;
      ctx.rotate(Math.sin(this.bobTime * 0.5) * 0.2);
      ctx.fillRect(-3, -12, 6, 24);
      ctx.fillRect(-8, 4, 16, 4);
    } else {
      // Hidden Relic / Special Reward
      ctx.fillStyle = '#c084fc';
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(10, 0);
      ctx.lineTo(0, 12);
      ctx.lineTo(-10, 0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}
