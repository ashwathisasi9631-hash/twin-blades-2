// 2D Side-Scrolling Anime Fantasy World (Parallax Background + Ground)

export class World2D {
  constructor(width = 2400) {
    this.width = width;
    this.stars = Array.from({ length: 70 }, () => ({
      x: Math.random() * width,
      y: Math.random() * 340,
      r: 0.8 + Math.random() * 1.8,
      twinkle: Math.random() * Math.PI * 2,
    }));
  }

  draw(ctx, viewW, viewH, camX, time, level = 1) {
    const groundY = viewH - 96;

    // Sky gradient (1: Forest | 2: Ancient Temple | 3: Cursed Kingdom | 4: Frozen | 5: Desert)
    const sky = ctx.createLinearGradient(0, 0, 0, viewH);
    if (level === 5) {
      sky.addColorStop(0, '#1f0b08');
      sky.addColorStop(0.55, '#4a1c12');
      sky.addColorStop(1, '#7a3316');
    } else if (level === 4) {
      sky.addColorStop(0, '#061224');
      sky.addColorStop(0.55, '#0f2c4c');
      sky.addColorStop(1, '#1e4b6e');
    } else if (level === 2) {
      sky.addColorStop(0, '#070b18');
      sky.addColorStop(0.55, '#102033');
      sky.addColorStop(1, '#1b1638');
    } else {
      sky.addColorStop(0, '#090717');
      sky.addColorStop(0.55, '#191036');
      sky.addColorStop(1, '#2b123f');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, viewW, viewH);

    // Stars (parallax 0.1)
    for (const s of this.stars) {
      const sx = ((s.x - camX * 0.1) % viewW + viewW) % viewW;
      const alpha = 0.4 + 0.5 * Math.sin(time * 2.2 + s.twinkle);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crimson Eclipse Moon (parallax 0.06)
    const moonX = viewW * 0.72 - camX * 0.06;
    const moonY = Math.max(110, viewH * 0.24);
    ctx.save();
    ctx.shadowColor = '#ff3366';
    ctx.shadowBlur = 45;
    ctx.fillStyle = '#ff3366';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 56, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0c081d';
    ctx.beginPath();
    ctx.arc(moonX - 10, moonY - 6, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Distant mountains / spires (parallax 0.25)
    ctx.fillStyle = '#140d29';
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    for (let x = 0; x <= viewW + 120; x += 120) {
      const wx = x + camX * 0.25;
      const h = 90 + Math.sin(wx * 0.008) * 55 + Math.cos(wx * 0.017) * 35;
      ctx.lineTo(x, groundY - h);
    }
    ctx.lineTo(viewW, groundY);
    ctx.closePath();
    ctx.fill();

    // Midground: 1 Forest | 2 Temple | 3 Castle | 4 Frozen | 5 Desert
    if (level === 5) {
      // Desert Pyramids & Dunes
      ctx.fillStyle = '#3b180e';
      const spacing = 380;
      const startIdx = Math.floor((camX * 0.55) / spacing) - 1;
      const endIdx = startIdx + Math.ceil(viewW / spacing) + 3;
      for (let i = startIdx; i <= endIdx; i++) {
        const px = i * spacing - camX * 0.55;
        ctx.beginPath();
        ctx.moveTo(px, groundY);
        ctx.lineTo(px + 95, groundY - 170);
        ctx.lineTo(px + 190, groundY);
        ctx.closePath();
        ctx.fill();
      }
    } else if (level === 4) {
      // Frozen Ice Spires
      ctx.fillStyle = '#163b5c';
      const spacing = 310;
      const startIdx = Math.floor((camX * 0.55) / spacing) - 1;
      const endIdx = startIdx + Math.ceil(viewW / spacing) + 3;
      for (let i = startIdx; i <= endIdx; i++) {
        const px = i * spacing - camX * 0.55;
        ctx.beginPath();
        ctx.moveTo(px, groundY);
        ctx.lineTo(px + 26, groundY - 185);
        ctx.lineTo(px + 54, groundY);
        ctx.closePath();
        ctx.fill();
      }
    } else if (level === 3) {
      ctx.fillStyle = '#1b0c26';
      const spacing = 360;
      const startIdx = Math.floor((camX * 0.55) / spacing) - 1;
      const endIdx = startIdx + Math.ceil(viewW / spacing) + 3;
      for (let i = startIdx; i <= endIdx; i++) {
        const px = i * spacing - camX * 0.55;
        // Cursed castle tower & battlements
        ctx.fillRect(px, groundY - 210, 76, 210);
        ctx.fillRect(px - 10, groundY - 226, 20, 16);
        ctx.fillRect(px + 28, groundY - 226, 20, 16);
        ctx.fillRect(px + 66, groundY - 226, 20, 16);
        // Glowing cursed castle window
        ctx.fillStyle = 'rgba(255, 51, 102, 0.55)';
        ctx.fillRect(px + 30, groundY - 155, 16, 28);
        ctx.fillStyle = '#1b0c26';
      }
    } else if (level === 2) {
      ctx.fillStyle = '#182438';
      const spacing = 320;
      const startIdx = Math.floor((camX * 0.55) / spacing) - 1;
      const endIdx = startIdx + Math.ceil(viewW / spacing) + 3;
      for (let i = startIdx; i <= endIdx; i++) {
        const px = i * spacing - camX * 0.55;
        // Magical light beam from broken temple roof
        const beam = ctx.createLinearGradient(px + 20, 0, px + 70, groundY);
        beam.addColorStop(0, 'rgba(56, 232, 255, 0)');
        beam.addColorStop(0.5, 'rgba(56, 232, 255, 0.08)');
        beam.addColorStop(1, 'rgba(56, 232, 255, 0.02)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(px + 25, 0);
        ctx.lineTo(px + 65, 0);
        ctx.lineTo(px + 95, groundY);
        ctx.lineTo(px - 5, groundY);
        ctx.closePath();
        ctx.fill();

        // Broken gothic ruin pillars & arch
        ctx.fillStyle = '#182438';
        ctx.fillRect(px, groundY - 160, 22, 160);
        ctx.fillRect(px + 90, groundY - 130, 22, 130);
        ctx.fillRect(px - 6, groundY - 166, 70, 12);
        // Ghostly wisp
        const wy = groundY - 100 + Math.sin(time * 2.5 + i) * 14;
        ctx.fillStyle = 'rgba(56, 232, 255, 0.35)';
        ctx.beginPath();
        ctx.arc(px + 55, wy, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#182438';
      }
    } else {
      ctx.fillStyle = '#13221d';
      const spacing = 300;
      const startIdx = Math.floor((camX * 0.55) / spacing) - 1;
      const endIdx = startIdx + Math.ceil(viewW / spacing) + 3;
      for (let i = startIdx; i <= endIdx; i++) {
        const px = i * spacing - camX * 0.55;
        // Tree trunk
        ctx.fillRect(px + 24, groundY - 170, 22, 170);
        // Layered canopy
        ctx.beginPath();
        ctx.arc(px + 35, groundY - 175, 58, 0, Math.PI * 2);
        ctx.arc(px + 5, groundY - 145, 42, 0, Math.PI * 2);
        ctx.arc(px + 65, groundY - 145, 42, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Ground platform
    ctx.fillStyle = '#0d091a';
    ctx.fillRect(0, groundY, viewW, viewH - groundY);

    // Glowing horizon line
    ctx.strokeStyle = '#ff3366';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#ff3366';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(viewW, groundY);
    ctx.stroke();
    ctx.shadowBlur = 0;

    return groundY;
  }
}
