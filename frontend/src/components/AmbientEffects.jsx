import { useEffect, useRef } from 'react';

/**
 * Full-viewport vibrant festive atmospheric canvas.
 * - Christmas: Rich crystalline 6-point rotating snowflakes, abundant snowdrift,
 *              warm emerald/ruby/gold bokeh lights & shimmering dust.
 * - New Year:  Lively launch-rocket crackers & multi-layered jewel-tone fireworks
 *              (gold, rose, aqua, violet), tumbling metallic confetti ribbons,
 *              twinkling stars & glowing champagne bokeh!
 */
export default function AmbientEffects({ occasion = 'christmas' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    // Layered softly glowing warm bokeh orbs + gentle snowfall for luxury Christmas; New Year untouched
    const bokehOrbs = isChristmas
      ? Array.from({ length: 12 }, (_, i) => ({
          x: (i / 12) * width + (Math.random() - 0.5) * 120,
          y: Math.random() * height,
          r: 40 + Math.random() * 68,
          alpha: 0.065 + Math.random() * 0.045,
          phase: Math.random() * Math.PI * 2,
          color: i % 3 === 0 ? '196, 170, 121' : i % 3 === 1 ? '255, 240, 200' : '220, 229, 218',
        }))
      : Array.from({ length: 16 }, (_, i) => ({
          x: (i / 16) * width + (Math.random() - 0.5) * 140,
          y: Math.random() * height,
          r: 42 + Math.random() * 76,
          alpha: 0.08 + Math.random() * 0.07,
          phase: Math.random() * Math.PI * 2,
          color: i % 3 === 0 ? '255, 214, 96' : i % 3 === 1 ? '172, 108, 255' : '78, 178, 255',
        }));

    const count = isChristmas
      ? prefersReduced
        ? 22
        : 58
      : prefersReduced
      ? 45
      : Math.min(95, Math.floor((width * height) / 15500));

    const particles = Array.from({ length: count }, (_, i) => {
      const isFlake = isChristmas && i % 4 === 0;
      const isGold = isChristmas ? i % 3 === 0 : i % 2 === 0;

      if (isChristmas) {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: isFlake ? Math.random() * 4.5 + 4 : isGold ? Math.random() * 2.2 + 0.9 : Math.random() * 2.6 + 1,
          vy: isFlake ? Math.random() * 0.42 + 0.2 : Math.random() * 0.48 + 0.22,
          vx: (Math.random() - 0.5) * 0.22,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.008,
          alpha: isFlake ? 0.36 + Math.random() * 0.2 : isGold ? 0.42 + Math.random() * 0.22 : 0.4 + Math.random() * 0.28,
          isGold,
          isFlake,
          isStar: false,
        };
      }
      const isStar = i % 3 !== 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isStar ? Math.random() * 2.6 + 1 : Math.random() * 1.9 + 0.6,
        vy: isStar ? -(Math.random() * 0.07 + 0.01) : -(Math.random() * 0.34 + 0.12),
        vx: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.028 + 0.01,
        alpha: Math.random() * 0.68 + 0.25,
        isGold,
        isFlake: false,
        isStar,
      };
    });

    // Tumbling celebratory metallic confetti ribbons for New Year
    const confettiColors = ['#FFE07D', '#FF9EC7', '#9CE0FF', '#D2A6FF', '#FFFFFF'];
    const confetti = isChristmas
      ? []
      : Array.from({ length: prefersReduced ? 0 : 28 }, (_, i) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          w: 6 + Math.random() * 5,
          h: 3 + Math.random() * 2.5,
          vy: 0.55 + Math.random() * 0.55,
          vx: (Math.random() - 0.5) * 0.45,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.06,
          phase: Math.random() * Math.PI * 2,
          color: confettiColors[i % confettiColors.length],
          alpha: 0.5 + Math.random() * 0.35,
        }));

    // Lively launch-rocket crackers & multi-layered fireworks for New Year
    const rockets = [];
    const fireworks = [];
    let fwCooldown = 14;
    const fwPalettes = ['#FFE07D', '#FF8CC6', '#7AE0FF', '#CFA6FF', '#FFB86C'];

    const spawnBurstAt = (fx, fy, forcedColor) => {
      const rays = 24 + Math.floor(Math.random() * 12);
      const color = forcedColor || fwPalettes[Math.floor(Math.random() * fwPalettes.length)];
      const secondary = fwPalettes[Math.floor(Math.random() * fwPalettes.length)];
      fireworks.push({
        x: fx,
        y: fy,
        age: 0,
        maxAge: 88 + Math.floor(Math.random() * 28),
        maxRadius: 58 + Math.random() * 52,
        color,
        secondary,
        rays: Array.from({ length: rays }, (_, i) => ({
          angle: (i / rays) * Math.PI * 2 + (Math.random() - 0.5) * 0.09,
          lenFactor: 0.68 + Math.random() * 0.42,
        })),
      });
    };

    const spawnRocket = () => {
      const onLeft = Math.random() > 0.5;
      const startX = onLeft
        ? width * (0.06 + Math.random() * 0.22)
        : width * (0.72 + Math.random() * 0.22);
      const targetY = height * (0.12 + Math.random() * 0.34);
      const color = fwPalettes[Math.floor(Math.random() * fwPalettes.length)];
      rockets.push({
        x: startX,
        y: height * 0.92,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -(7.2 + Math.random() * 2.2),
        targetY,
        color,
        trail: [],
      });
    };

    // Seed two lively crackers immediately on entering New Year mode
    if (!isChristmas && !prefersReduced) {
      spawnBurstAt(width * 0.14, height * 0.24, '#FFE07D');
      spawnBurstAt(width * 0.86, height * 0.28, '#FF8CC6');
    }

    const drawSnowflake = (x, y, r, rot, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(196, 170, 121, 0.55)';
      ctx.shadowBlur = 4;
      ctx.lineWidth = 1.05;
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i += 1) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.45);
        ctx.lineTo(-r * 0.24, -r * 0.66);
        ctx.moveTo(0, -r * 0.45);
        ctx.lineTo(r * 0.24, -r * 0.66);
        ctx.moveTo(0, -r * 0.72);
        ctx.lineTo(-r * 0.2, -r * 0.9);
        ctx.moveTo(0, -r * 0.72);
        ctx.lineTo(r * 0.2, -r * 0.9);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    };

    const drawStar = (x, y, r, color, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const rad = i % 2 === 0 ? r * 2.25 : r * 0.42;
        const angle = (i * Math.PI) / 4;
        const px = x + Math.cos(angle) * rad;
        const py = y + Math.sin(angle) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Soft bokeh light orbs
      for (const orb of bokehOrbs) {
        if (!prefersReduced) orb.phase += 0.008;
        const pulse = 0.75 + Math.sin(orb.phase) * 0.25;
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        grad.addColorStop(0, `rgba(${orb.color}, ${orb.alpha * pulse})`);
        grad.addColorStop(1, `rgba(${orb.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. New Year rising cracker rockets & multi-layered bursts
      if (!isChristmas && !prefersReduced) {
        fwCooldown -= 1;
        if (fwCooldown <= 0 && fireworks.length + rockets.length < 5) {
          spawnRocket();
          fwCooldown = 42 + Math.floor(Math.random() * 52);
        }

        // Launch rockets with glowing tails
        for (let i = rockets.length - 1; i >= 0; i -= 1) {
          const rk = rockets[i];
          rk.trail.push({ x: rk.x, y: rk.y });
          if (rk.trail.length > 14) rk.trail.shift();
          rk.x += rk.vx;
          rk.y += rk.vy;
          rk.vy *= 0.985;

          ctx.save();
          for (let t = 0; t < rk.trail.length; t += 1) {
            const pt = rk.trail[t];
            ctx.globalAlpha = (t / rk.trail.length) * 0.75;
            ctx.fillStyle = rk.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, (t / rk.trail.length) * 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(rk.x, rk.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (rk.y <= rk.targetY || rk.vy > -1.5) {
            spawnBurstAt(rk.x, rk.y, rk.color);
            rockets.splice(i, 1);
          }
        }

        // Multi-ring sparkling chrysanthemum crackers
        for (let i = fireworks.length - 1; i >= 0; i -= 1) {
          const fw = fireworks[i];
          fw.age += 1;
          const t = fw.age / fw.maxAge;
          const easeOut = 1 - (1 - t) ** 3;
          const fade = t < 0.16 ? t / 0.16 : Math.max(0, 1 - (t - 0.16) / 0.84);
          ctx.save();

          // Soft initial flash glow
          if (t < 0.25) {
            const flashR = fw.maxRadius * 0.65 * (t / 0.25);
            const g = ctx.createRadialGradient(fw.x, fw.y, 0, fw.x, fw.y, flashR);
            g.addColorStop(0, `rgba(255, 250, 224, ${0.42 * (1 - t / 0.25)})`);
            g.addColorStop(1, 'rgba(255, 224, 130, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(fw.x, fw.y, flashR, 0, Math.PI * 2);
            ctx.fill();
          }

          for (const ray of fw.rays) {
            // Outer ring
            const innerR = fw.maxRadius * ray.lenFactor * Math.max(0, easeOut - 0.42);
            const outerR = fw.maxRadius * ray.lenFactor * easeOut;
            const x1 = fw.x + Math.cos(ray.angle) * innerR;
            const y1 = fw.y + Math.sin(ray.angle) * innerR + t * 18;
            const x2 = fw.x + Math.cos(ray.angle) * outerR;
            const y2 = fw.y + Math.sin(ray.angle) * outerR + t * 24;

            ctx.strokeStyle = fw.color;
            ctx.globalAlpha = fade * 0.82;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            // Crackling bright tip ember
            const twinkleTip = 0.65 + Math.sin(fw.age * 0.6 + ray.angle * 5) * 0.35;
            ctx.fillStyle = '#FFFDF2';
            ctx.globalAlpha = fade * twinkleTip;
            ctx.beginPath();
            ctx.arc(x2, y2, 2, 0, Math.PI * 2);
            ctx.fill();

            // Inner contrasting jewel ring
            const midR = fw.maxRadius * 0.48 * ray.lenFactor * easeOut;
            const mx = fw.x + Math.cos(ray.angle + 0.12) * midR;
            const my = fw.y + Math.sin(ray.angle + 0.12) * midR + t * 14;
            ctx.fillStyle = fw.secondary;
            ctx.globalAlpha = fade * 0.72;
            ctx.beginPath();
            ctx.arc(mx, my, 1.7, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          if (fw.age >= fw.maxAge) fireworks.splice(i, 1);
        }

        // Tumbling confetti ribbons
        for (const c of confetti) {
          c.phase += 0.03;
          c.y += c.vy;
          c.x += c.vx + Math.sin(c.phase) * 0.38;
          c.rot += c.rotSpeed;
          if (c.y > height + 16) {
            c.y = -16;
            c.x = Math.random() * width;
          }
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.globalAlpha = c.alpha;
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.phase)));
          ctx.restore();
        }
      }

      // 3. Snowflakes / snow dots / twinkling stars
      for (const p of particles) {
        if (!prefersReduced) {
          p.phase += isChristmas ? 0.015 : p.twinkleSpeed || 0.02;
          p.y += p.vy;
          p.x += p.vx + Math.sin(p.phase) * (isChristmas ? 0.28 : 0.06);
          if (p.isFlake) p.rot += p.rotSpeed;

          if (isChristmas) {
            if (p.y > height + 18) {
              p.y = -18;
              p.x = Math.random() * width;
            }
          } else if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }

          if (p.x < -18) p.x = width + 18;
          if (p.x > width + 18) p.x = -18;
        }

        const twinkle = isChristmas
          ? 0.78 + Math.sin(p.phase) * 0.22
          : 0.42 + Math.sin(p.phase) * 0.58;
        const alpha = p.alpha * twinkle;

        if (p.isFlake) {
          drawSnowflake(p.x, p.y, p.r, p.rot, alpha);
        } else if (isChristmas) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.isGold
            ? `rgba(196, 170, 121, ${alpha})`
            : `rgba(255, 253, 248, ${alpha})`;
          ctx.fill();
        } else if (p.isStar && p.r > 1.7) {
          drawStar(p.x, p.y, p.r, p.isGold ? '#FFE084' : '#DCE8FF', alpha * 0.94);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.isGold
            ? `rgba(255, 214, 112, ${alpha})`
            : `rgba(218, 228, 252, ${alpha})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [occasion]);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
