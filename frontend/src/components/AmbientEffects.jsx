import { useEffect, useRef } from 'react';

/**
 * Dual-theme atmospheric canvas:
 * - Christmas: Gentle two-depth 3D snowfall + softly twinkling golden lights (respects reduced motion).
 * - New Year:  Restored beloved crackers/fireworks — rising glowing rockets, multi-ring
 *              gold/rose/aqua/violet bursts, twinkling stars & subtle confetti (exact Pic 4 vibe!).
 */
export default function AmbientEffects({ occasion = 'christmas' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const isChristmas = occasion === 'christmas';
    const isMobile = width < 720;

    if (isChristmas) {
      // Layer 1: Distant crisp slow flakes
      const farFlakes = Array.from({ length: isMobile ? 16 : 34 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 1.1,
        vy: 0.22 + Math.random() * 0.22,
        vx: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.24 + Math.random() * 0.24,
      }));

      // Layer 2: Closer larger softly glowing bokeh flakes (3D depth)
      const nearFlakes = Array.from({ length: isMobile ? 8 : 16 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 2.8 + Math.random() * 2.4,
        vy: 0.62 + Math.random() * 0.42,
        vx: (Math.random() - 0.5) * 0.28,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.34 + Math.random() * 0.28,
      }));

      // Gently twinkling warm fairy light motes along outer margins
      const lights = Array.from({ length: isMobile ? 6 : 14 }, (_, i) => {
        const side = i % 2 === 0;
        return {
          x: side
            ? Math.random() * (width * 0.26)
            : width - Math.random() * (width * 0.26),
          y: Math.random() * height * 0.85,
          r: 1.8 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.018,
        };
      });

      const drawChristmas = () => {
        ctx.clearRect(0, 0, width, height);

        for (const l of lights) {
          l.phase += l.speed;
          const glow = 0.25 + (Math.sin(l.phase) * 0.5 + 0.5) * 0.65;
          const g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r * 6.5);
          g.addColorStop(0, `rgba(255, 236, 178, ${glow * 0.65})`);
          g.addColorStop(0.45, `rgba(220, 180, 108, ${glow * 0.2})`);
          g.addColorStop(1, 'rgba(220, 180, 108, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(l.x, l.y, l.r * 6.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(255, 248, 224, ${glow})`;
          ctx.beginPath();
          ctx.arc(l.x, l.y, l.r * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }

        for (const f of farFlakes) {
          f.phase += 0.008;
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.phase) * 0.1;
          if (f.y > height + 8) { f.y = -8; f.x = Math.random() * width; }
          if (f.x < -8) f.x = width + 8;
          if (f.x > width + 8) f.x = -8;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(250, 247, 242, ${f.alpha})`;
          ctx.fill();
        }

        for (const f of nearFlakes) {
          f.phase += 0.014;
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.phase) * 0.26;
          if (f.y > height + 14) { f.y = -14; f.x = Math.random() * width; }
          if (f.x < -14) f.x = width + 14;
          if (f.x > width + 14) f.x = -14;
          const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
          g.addColorStop(0, `rgba(255, 253, 248, ${f.alpha})`);
          g.addColorStop(0.55, `rgba(250, 247, 242, ${f.alpha * 0.55})`);
          g.addColorStop(1, 'rgba(250, 247, 242, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }

        animId = window.requestAnimationFrame(drawChristmas);
      };

      drawChristmas();
      return () => {
        window.removeEventListener('resize', resize);
        if (animId) window.cancelAnimationFrame(animId);
      };
    }

    // NEW YEAR — Restored exact Pic 4 lively crackers / fireworks & twinkling stars
    const stars = Array.from({ length: isMobile ? 36 : 70 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.014 + Math.random() * 0.022,
      color: i % 2 === 0 ? '#FFE084' : '#DCE8FF',
    }));

    const confettiColors = ['#FFE07D', '#FF9EC7', '#9CE0FF', '#D2A6FF', '#FFFFFF'];
    const confetti = Array.from({ length: isMobile ? 10 : 22 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      w: 5 + Math.random() * 4,
      h: 2.5 + Math.random() * 2,
      vy: 0.45 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.35,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.05,
      phase: Math.random() * Math.PI * 2,
      color: confettiColors[i % confettiColors.length],
      alpha: 0.42 + Math.random() * 0.32,
    }));

    const rockets = [];
    const fireworks = [];
    let fwCooldown = 14;
    const fwPalettes = ['#FFE07D', '#FF8CC6', '#7AE0FF', '#CFA6FF', '#FFB86C'];

    const spawnBurstAt = (fx, fy, forcedColor) => {
      const rays = 24 + Math.floor(Math.random() * 10);
      const color = forcedColor || fwPalettes[Math.floor(Math.random() * fwPalettes.length)];
      const secondary = fwPalettes[Math.floor(Math.random() * fwPalettes.length)];
      fireworks.push({
        x: fx,
        y: fy,
        age: 0,
        maxAge: 88 + Math.floor(Math.random() * 24),
        maxRadius: 56 + Math.random() * 48,
        color,
        secondary,
        rays: Array.from({ length: rays }, (_, i) => ({
          angle: (i / rays) * Math.PI * 2 + (Math.random() - 0.5) * 0.09,
          lenFactor: 0.68 + Math.random() * 0.4,
        })),
      });
    };

    const spawnRocket = () => {
      const onLeft = Math.random() > 0.5;
      const startX = onLeft
        ? width * (0.06 + Math.random() * 0.22)
        : width * (0.72 + Math.random() * 0.22);
      const targetY = height * (0.12 + Math.random() * 0.32);
      const color = fwPalettes[Math.floor(Math.random() * fwPalettes.length)];
      rockets.push({
        x: startX,
        y: height * 0.92,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -(7.0 + Math.random() * 2.2),
        targetY,
        color,
        trail: [],
      });
    };

    spawnBurstAt(width * 0.14, height * 0.24, '#FFE07D');
    spawnBurstAt(width * 0.86, height * 0.28, '#FF8CC6');

    const drawNewYear = () => {
      ctx.clearRect(0, 0, width, height);

      // Twinkling stars
      for (const s of stars) {
        s.phase += s.speed;
        const a = 0.28 + (Math.sin(s.phase) * 0.5 + 0.5) * 0.65;
        ctx.fillStyle = s.color;
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Rising rockets
      fwCooldown -= 1;
      if (fwCooldown <= 0 && fireworks.length + rockets.length < 5) {
        spawnRocket();
        fwCooldown = 44 + Math.floor(Math.random() * 52);
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const rk = rockets[i];
        rk.trail.push({ x: rk.x, y: rk.y });
        if (rk.trail.length > 14) rk.trail.shift();
        rk.x += rk.vx;
        rk.y += rk.vy;
        rk.vy *= 0.985;

        for (let t = 0; t < rk.trail.length; t += 1) {
          const pt = rk.trail[t];
          ctx.globalAlpha = (t / rk.trail.length) * 0.72;
          ctx.fillStyle = rk.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, (t / rk.trail.length) * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(rk.x, rk.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (rk.y <= rk.targetY || rk.vy > -1.5) {
          spawnBurstAt(rk.x, rk.y, rk.color);
          rockets.splice(i, 1);
        }
      }

      // Multi-ring cracker bursts
      for (let i = fireworks.length - 1; i >= 0; i -= 1) {
        const fw = fireworks[i];
        fw.age += 1;
        const t = fw.age / fw.maxAge;
        const easeOut = 1 - (1 - t) ** 3;
        const fade = t < 0.16 ? t / 0.16 : Math.max(0, 1 - (t - 0.16) / 0.84);

        for (const ray of fw.rays) {
          const innerR = fw.maxRadius * ray.lenFactor * Math.max(0, easeOut - 0.42);
          const outerR = fw.maxRadius * ray.lenFactor * easeOut;
          const x1 = fw.x + Math.cos(ray.angle) * innerR;
          const y1 = fw.y + Math.sin(ray.angle) * innerR + t * 18;
          const x2 = fw.x + Math.cos(ray.angle) * outerR;
          const y2 = fw.y + Math.sin(ray.angle) * outerR + t * 24;

          ctx.strokeStyle = fw.color;
          ctx.globalAlpha = fade * 0.78;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          ctx.fillStyle = '#FFFDF2';
          ctx.globalAlpha = fade * (0.65 + Math.sin(fw.age * 0.6 + ray.angle * 5) * 0.35);
          ctx.beginPath();
          ctx.arc(x2, y2, 1.9, 0, Math.PI * 2);
          ctx.fill();

          const midR = fw.maxRadius * 0.48 * ray.lenFactor * easeOut;
          const mx = fw.x + Math.cos(ray.angle + 0.12) * midR;
          const my = fw.y + Math.sin(ray.angle + 0.12) * midR + t * 14;
          ctx.fillStyle = fw.secondary;
          ctx.globalAlpha = fade * 0.68;
          ctx.beginPath();
          ctx.arc(mx, my, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
        if (fw.age >= fw.maxAge) fireworks.splice(i, 1);
      }

      // Tumbling metallic confetti
      for (const c of confetti) {
        c.phase += 0.03;
        c.y += c.vy;
        c.x += c.vx + Math.sin(c.phase) * 0.36;
        c.rot += c.rotSpeed;
        if (c.y > height + 16) { c.y = -16; c.x = Math.random() * width; }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.phase)));
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      animId = window.requestAnimationFrame(drawNewYear);
    };

    drawNewYear();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [occasion]);

  return <canvas ref={canvasRef} className="ambient-snow-canvas" aria-hidden="true" />;
}
