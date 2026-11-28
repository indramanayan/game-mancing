/**
 * Particle System for Water Splashes, Ripples, Bubbles, Celebration Confetti,
 * Weather (Rain, Fog), Fireflies (Night), Stars, and Magical Sparkles!
 */

class ParticleSystem {
  constructor() {
    this.ripples = [];
    this.splashes = [];
    this.bubbles = [];
    this.confetti = [];
    this.sparkles = [];
    this.rainDrops = [];
    this.fireflies = [];
    this.mistClouds = [];
    this.foodFlakes = [];

    this.initFireflies();
    this.initMist();
  }

  initFireflies() {
    this.fireflies = [];
    for (let i = 0; i < 22; i++) {
      this.fireflies.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * (window.innerHeight * 0.75),
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.4,
        size: 1.8 + Math.random() * 2.2,
        pulseOffset: Math.random() * Math.PI * 2,
        color: Math.random() > 0.3 ? '#fef08a' : '#86efac'
      });
    }
  }

  initMist() {
    this.mistClouds = [];
    for (let i = 0; i < 8; i++) {
      this.mistClouds.push({
        x: Math.random() * window.innerWidth,
        y: window.innerHeight * 0.52 + Math.random() * 70,
        vx: 0.2 + Math.random() * 0.35,
        radius: 60 + Math.random() * 80,
        alpha: 0.12 + Math.random() * 0.15
      });
    }
  }

  // Water Ripple (expanding circle on surface)
  addRipple(x, y, maxRadius = 35, speed = 1.2) {
    this.ripples.push({
      x,
      y,
      radius: 2,
      maxRadius,
      speed,
      alpha: 0.85
    });
  }

  // Water Splash (droplets popping upwards and splashing down)
  addSplash(x, y, count = 14, power = 1.0) {
    this.addRipple(x, y, 40 * power, 1.5);
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
      const speed = (2 + Math.random() * 5.5) * power;
      this.splashes.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 3.8,
        alpha: 1.0,
        gravity: 0.22
      });
    }
  }

  // Underwater Bubbles
  addBubbles(x, y, count = 5) {
    for (let i = 0; i < count; i++) {
      this.bubbles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 15,
        vy: -(0.8 + Math.random() * 1.5),
        wobble: Math.random() * Math.PI * 2,
        size: 2 + Math.random() * 4,
        alpha: 0.7
      });
    }
  }

  // Gold Sparkles for Perfect Cast / Level Up
  addSparkles(x, y, count = 25, color = '#fef08a') {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 4;
      this.sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        size: 3 + Math.random() * 4,
        color,
        alpha: 1.0,
        life: 1.0,
        decay: 0.02 + Math.random() * 0.02
      });
    }
  }

  // Confetti explosion for rare / epic / legendary catch
  addConfetti(x, y, count = 40) {
    const colors = ['#f59e0b', '#ec4899', '#3b82f6', '#10b981', '#fde047', '#a855f7', '#06b6d4'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 7;
      this.confetti.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        alpha: 1.0,
        gravity: 0.16
      });
    }
  }

  // Fish Food Flakes (Aquarium)
  addFood(x, y, count = 8) {
    for (let i = 0; i < count; i++) {
      this.foodFlakes.push({
        x: x + (Math.random() - 0.5) * 35,
        y: y + (Math.random() - 0.5) * 10,
        vy: 0.6 + Math.random() * 0.7,
        vx: (Math.random() - 0.5) * 0.3,
        size: 3 + Math.random() * 2.5,
        color: Math.random() > 0.5 ? '#f97316' : '#eab308',
        life: 1.0
      });
    }
  }

  update(waterY, width, height, weather = 'clear') {
    // 1. Ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.radius += r.speed;
      r.alpha = Math.max(0, 1 - (r.radius / r.maxRadius));
      if (r.radius >= r.maxRadius || r.alpha <= 0) {
        this.ripples.splice(i, 1);
      }
    }

    // 2. Splashes
    for (let i = this.splashes.length - 1; i >= 0; i--) {
      const p = this.splashes[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.alpha -= 0.022;
      if (p.alpha <= 0 || (p.y > waterY + 40 && p.vy > 0)) {
        this.splashes.splice(i, 1);
      }
    }

    // 3. Bubbles
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      b.y += b.vy;
      b.wobble += 0.08;
      b.x += Math.sin(b.wobble) * 0.45;
      if (b.y <= waterY) {
        this.addRipple(b.x, waterY, 12, 0.8);
        this.bubbles.splice(i, 1);
      }
    }

    // 4. Sparkles
    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const s = this.sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.05;
      s.alpha -= s.decay;
      if (s.alpha <= 0) {
        this.sparkles.splice(i, 1);
      }
    }

    // 5. Confetti
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += c.gravity;
      c.vx *= 0.98;
      c.rotation += c.vRot;
      c.alpha -= 0.012;
      if (c.alpha <= 0 || c.y > height + 20) {
        this.confetti.splice(i, 1);
      }
    }

    // 6. Rain System
    if (weather === 'rain') {
      const spawnCount = Math.floor(width / 160) + 2;
      for (let k = 0; k < spawnCount; k++) {
        this.rainDrops.push({
          x: Math.random() * (width + 200) - 100,
          y: -10,
          length: 14 + Math.random() * 12,
          speed: 16 + Math.random() * 8,
          alpha: 0.4 + Math.random() * 0.4
        });
      }
    }

    for (let i = this.rainDrops.length - 1; i >= 0; i--) {
      const r = this.rainDrops[i];
      r.y += r.speed;
      r.x -= 2.2; // slight wind angle
      if (r.y >= waterY) {
        if (Math.random() < 0.18) {
          this.addRipple(r.x, waterY, 10 + Math.random() * 8, 0.7);
        }
        this.rainDrops.splice(i, 1);
      }
    }

    // 7. Fireflies update
    for (const f of this.fireflies) {
      f.x += f.vx;
      f.y += f.vy;
      if (f.x < 0) f.x = width;
      if (f.x > width) f.x = 0;
      if (f.y < 30) f.y = waterY;
      if (f.y > waterY) f.y = 50;
    }

    // 8. Mist Clouds update
    for (const m of this.mistClouds) {
      m.x += m.vx;
      if (m.x > width + m.radius) {
        m.x = -m.radius;
      }
    }

    // 9. Food Flakes update
    for (let i = this.foodFlakes.length - 1; i >= 0; i--) {
      const flake = this.foodFlakes[i];
      flake.y += flake.vy;
      flake.x += flake.vx;
      flake.life -= 0.003;
      if (flake.life <= 0 || flake.y > height) {
        this.foodFlakes.splice(i, 1);
      }
    }
  }

  draw(ctx, waterY, time = 0, timeOfDay = 'day', weather = 'clear') {
    // 1. Rain Drops
    if (this.rainDrops.length > 0) {
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (const r of this.rainDrops) {
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - 3, r.y + r.length);
      }
      ctx.stroke();
    }

    // 2. Mist in Foggy Weather
    if (weather === 'fog') {
      ctx.save();
      for (const m of this.mistClouds) {
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius);
        grad.addColorStop(0, `rgba(241, 245, 249, ${m.alpha})`);
        grad.addColorStop(1, 'rgba(241, 245, 249, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Ripples
    for (const r of this.ripples) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 255, 255, ${r.alpha * 0.75})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.35, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Splashes
    for (const p of this.splashes) {
      ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Bubbles (underwater)
    for (const b of this.bubbles) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 255, 255, ${b.alpha})`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 6. Food Flakes (underwater)
    for (const f of this.foodFlakes) {
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7. Confetti
    for (const c of this.confetti) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate((c.rotation * Math.PI) / 180);
      ctx.fillStyle = c.color;
      ctx.globalAlpha = Math.max(0, c.alpha);
      ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
      ctx.restore();
    }

    // 8. Sparkles
    for (const s of this.sparkles) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = Math.max(0, s.alpha);
      ctx.shadowColor = s.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(0, 0, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 9. Fireflies at Night or Dusk
    if (timeOfDay === 'night' || timeOfDay === 'dusk') {
      ctx.save();
      for (const f of this.fireflies) {
        const pulse = 0.4 + 0.6 * Math.sin(time * 3 + f.pulseOffset);
        if (pulse > 0.05) {
          ctx.fillStyle = f.color;
          ctx.shadowColor = f.color;
          ctx.shadowBlur = 8 * pulse;
          ctx.globalAlpha = pulse * (timeOfDay === 'night' ? 0.9 : 0.5);
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size * pulse, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }
}
