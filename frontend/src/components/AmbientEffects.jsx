import { useEffect, useRef } from 'react';

/**
 * Full-Festival Interactive Canvas:
 * - Christmas: Abundant crystalline 6-point rotating snowflakes, warm red/green/white/gold bokeh,
 *              cursor-reactive winter breeze & golden reindeer sparkle trail!
 * - New Year:  VIBRANT non-stop multi-color firecracker & firework extravaganza
 *              (gold, electric magenta, cyan, amethyst, coral, emerald, silver-white),
 *              double-ring peonies, crackling willow tails, tumbling metallic confetti ribbons,
 *              twinkling stars, sparkler cursor trail & click-anywhere-to-BLAST fireworks!
 */
export default function AmbientEffects({ occasion = 'christmas', paused = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldAnimate = !prefersReduced && !paused;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: width * 0.5, y: height * 0.5, vx: 0, active: false };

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

    // Cursor trail particles (golden reindeer dust on Christmas, colorful sparks on New Year!)
    const trailParticles = [];
    let lastTrailTime = 0;

    // Soft glowing festive bokeh orbs
    const bokehOrbs = isChristmas
      ? Array.from({ length: 16 }, (_, i) => ({
          x: (i / 16) * width + (Math.random() - 0.5) * 140,
          y: Math.random() * height,
          r: 45 + Math.random() * 90,
          alpha: 0.08 + Math.random() * 0.06,
          phase: Math.random() * Math.PI * 2,
          color:
            i % 4 === 0
              ? '255, 220, 120' // gold
              : i % 4 === 1
              ? '230, 57, 70' // crimson red
              : i % 4 === 2
              ? '52, 211, 138' // emerald green
              : '255, 255, 255', // snowy white
        }))
      : Array.from({ length: 16 }, (_, i) => ({
          x: (i / 16) * width + (Math.random() - 0.5) * 160,
          y: Math.random() * height * 0.85,
          r: 65 + Math.random() * 115,
          alpha: 0.085 + Math.random() * 0.07,
          phase: Math.random() * Math.PI * 2,
          color:
            i % 4 === 0
              ? '255, 212, 71' // gold
              : i % 4 === 1
              ? '255, 77, 148' // electric magenta
              : i % 4 === 2
              ? '46, 230, 255' // cyan aqua
              : '179, 102, 255', // royal violet
        }));

    // Abundant crisp crystal snowflakes on Christmas (New Year untouched)
    const snowCount = prefersReduced
      ? 40
      : Math.min(130, Math.floor((width * height) / 9200));

    const snowflakes = isChristmas
      ? Array.from({ length: snowCount }, (_, i) => {
          const depth = i % 3 === 0 ? 2 : i % 2 === 0 ? 1 : 0; // richer 6-point crystal ratio
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            depth,
            r: depth === 2 ? Math.random() * 5.5 + 4.8 : depth === 1 ? Math.random() * 2.8 + 1.9 : Math.random() * 1.6 + 0.9,
            vy: depth === 2 ? Math.random() * 0.72 + 0.4 : depth === 1 ? Math.random() * 0.58 + 0.26 : Math.random() * 0.34 + 0.16,
            vx: (Math.random() - 0.5) * 0.3,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.018,
            phase: Math.random() * Math.PI * 2,
            isGold: depth === 0 && i % 5 === 0,
            alpha: depth === 2 ? 0.72 + Math.random() * 0.26 : depth === 1 ? 0.62 + Math.random() * 0.3 : 0.38 + Math.random() * 0.24,
          };
        })
      : [];

    // New Year: Vibrant stars, multi-color firecrackers & tumbling confetti ribbons!
    const stars = !isChristmas
      ? Array.from({ length: prefersReduced ? 45 : 105 }, (_, i) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: i % 7 === 0 ? Math.random() * 1.8 + 2.2 : Math.random() * 1.5 + 0.6,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.04 + 0.014,
          color: ['#FFE066', '#FFFFFF', '#FF78B8', '#6CEEFF', '#CFA0FF'][i % 5],
          isHero: i % 7 === 0,
          alpha: Math.random() * 0.6 + 0.35,
        }))
      : [];

    const confettiColors = ['#FFD447', '#FF4D94', '#2EE6FF', '#B366FF', '#FF7A45', '#42F59E', '#FFFFFF'];
    const confetti = !isChristmas && shouldAnimate
      ? Array.from({ length: 34 }, (_, i) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          w: 6.5 + Math.random() * 5,
          h: 3 + Math.random() * 2.5,
          vy: 0.35 + Math.random() * 0.45,
          vx: (Math.random() - 0.5) * 0.42,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.045,
          phase: Math.random() * Math.PI * 2,
          color: confettiColors[i % confettiColors.length],
          alpha: 0.62 + Math.random() * 0.28,
        }))
      : [];

    const nyPalettes = [
      ['#FFF6C2', '#FFD447', '#FF8C42'], // Gold & Amber
      ['#FFFFFF', '#FF4D94', '#FFB3D9'], // Electric Magenta
      ['#FFFFFF', '#2EE6FF', '#4D94FF'], // Neon Cyan & Electric Blue
      ['#F8E5FF', '#B366FF', '#FF66C4'], // Royal Amethyst & Rose
      ['#E8FFF2', '#42F59E', '#FFE066'], // Emerald Spark & Gold
      ['#FFE7CC', '#FF6B4A', '#FFD447'], // Fiery Coral & Gold
    ];

    const rockets = [];
    const sparks = [];
    let launchTimer = 38;

    const spawnBurst = (x, y, scale = 1, forcedPalette = null) => {
      const palette = forcedPalette || nyPalettes[Math.floor(Math.random() * nyPalettes.length)];
      const secondPalette = nyPalettes[Math.floor(Math.random() * nyPalettes.length)];
      const count = Math.floor((52 + Math.random() * 24) * scale);
      const isDoubleRing = Math.random() > 0.35;

      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const speed = (1.25 + Math.random() * 2.5) * scale;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          trail: [{ x, y }],
          gravity: 0.02 + Math.random() * 0.012,
          friction: 0.976 + Math.random() * 0.01,
          alpha: 1,
          decay: 0.0055 + Math.random() * 0.0045,
          color: palette[i % palette.length],
          width: 1.8 + Math.random() * 0.9,
          flicker: Math.random() * Math.PI * 2,
        });

        if (isDoubleRing && i % 2 === 0) {
          const innerSpeed = speed * 0.52;
          sparks.push({
            x,
            y,
            vx: Math.cos(angle + 0.08) * innerSpeed,
            vy: Math.sin(angle + 0.08) * innerSpeed,
            trail: [{ x, y }],
            gravity: 0.016,
            friction: 0.98,
            alpha: 1,
            decay: 0.007 + Math.random() * 0.004,
            color: secondPalette[i % secondPalette.length],
            width: 1.4,
            flicker: Math.random() * Math.PI * 2,
          });
        }
      }

      // Bright glowing bloom flash
      sparks.push({
        isFlash: true,
        x,
        y,
        r: 14,
        maxR: 108 * scale,
        alpha: 0.45,
        color: palette[1],
      });
    };

    const launchRocket = (targetX, targetY) => {
      const side = Math.random();
      const tx = targetX ?? (
        side < 0.42
          ? width * (0.06 + Math.random() * 0.28)
          : side < 0.84
          ? width * (0.66 + Math.random() * 0.28)
          : width * (0.34 + Math.random() * 0.32)
      );
      const ty = targetY ?? height * (0.12 + Math.random() * 0.34);
      const startX = tx + (Math.random() - 0.5) * 90;
      const startY = height + 10;
      const palette = nyPalettes[Math.floor(Math.random() * nyPalettes.length)];
      const flightFrames = 68 + Math.random() * 24;
      rockets.push({
        x: startX,
        y: startY,
        tx,
        ty,
        vx: (tx - startX) / flightFrames,
        vy: (ty - startY) / flightFrames,
        age: 0,
        flightFrames,
        color: palette[1],
        palette,
        trail: [],
      });
    };

    // Immediate opening grand finale on New Year entry!
    if (!isChristmas && shouldAnimate) {
      spawnBurst(width * 0.14, height * 0.22, 1.05, nyPalettes[1]);
      spawnBurst(width * 0.86, height * 0.2, 1.15, nyPalettes[2]);
      spawnBurst(width * 0.5, height * 0.16, 0.9, nyPalettes[0]);
      window.setTimeout(() => {
        if (shouldAnimate) {
          launchRocket(width * 0.25, height * 0.32);
          launchRocket(width * 0.78, height * 0.28);
        }
      }, 450);
    }

    const spawnTrail = (x, y) => {
      const now = performance.now();
      if (now - lastTrailTime < 22 || !shouldAnimate) return;
      lastTrailTime = now;
      const count = isChristmas ? 2 : 3;
      for (let i = 0; i < count; i += 1) {
        trailParticles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * (isChristmas ? 0.9 : 2.2),
          vy: (Math.random() - 0.5) * (isChristmas ? 0.9 : 2.2) - (isChristmas ? 0.2 : 0.4),
          r: isChristmas ? 2 + Math.random() * 2 : 1.8 + Math.random() * 1.8,
          alpha: 0.95,
          decay: isChristmas ? 0.028 : 0.036,
          color: isChristmas
            ? ['#FFF6C2', '#FFD447', '#FFFFFF', '#FF6B7B'][Math.floor(Math.random() * 4)]
            : confettiColors[Math.floor(Math.random() * confettiColors.length)],
        });
      }
    };

    const onPointerMove = (e) => {
      const dx = e.clientX - pointer.x;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.vx = Math.max(-2.8, Math.min(2.8, dx * 0.09));
      pointer.active = true;
      spawnTrail(e.clientX, e.clientY);
    };

    const onClick = (e) => {
      if (!shouldAnimate) return;
      const interactive = e.target.closest(
        'button, a, input, textarea, select, dialog, form, .greeting-card, .envelope-scene, .share-card, .saved-card'
      );
      if (interactive) return;

      if (isChristmas) {
        // Playful golden & snowy burst on Christmas sky click!
        spawnBurst(e.clientX, e.clientY, 0.55, ['#FFFFFF', '#FFE07D', '#FF4D5E', '#38E08C']);
      } else {
        // Massive vibrant double firework on New Year sky click!
        spawnBurst(e.clientX, e.clientY, 1.15);
        launchRocket(e.clientX + (Math.random() - 0.5) * 140, Math.max(80, e.clientY - 40));
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick);

    const drawCrystalSnowflake = (x, y, r, rot, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#F5FBFF';
      ctx.shadowColor = 'rgba(220, 242, 255, 0.72)';
      ctx.shadowBlur = 5.5;
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i += 1) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.4);
        ctx.lineTo(-r * 0.3, -r * 0.64);
        ctx.moveTo(0, -r * 0.4);
        ctx.lineTo(r * 0.3, -r * 0.64);
        ctx.moveTo(0, -r * 0.7);
        ctx.lineTo(-r * 0.22, -r * 0.9);
        ctx.moveTo(0, -r * 0.7);
        ctx.lineTo(r * 0.22, -r * 0.9);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.restore();
    };

    const drawFourPointStar = (x, y, r, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const rad = i % 2 === 0 ? r * 3.1 : r * 0.34;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawSparksLayer = () => {
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const sp = sparks[i];
        if (sp.isFlash) {
          sp.r += (sp.maxR - sp.r) * 0.16;
          sp.alpha -= 0.036;
          if (sp.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          const g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.r);
          g.addColorStop(0, sp.color);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.save();
          ctx.globalAlpha = sp.alpha;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        sp.trail.push({ x: sp.x, y: sp.y });
        if (sp.trail.length > 8) sp.trail.shift();
        sp.vx *= sp.friction;
        sp.vy = sp.vy * sp.friction + sp.gravity;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.flicker += 0.42;
        sp.alpha -= sp.decay;

        if (sp.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const twinkle = 0.68 + Math.sin(sp.flicker) * 0.32;
        ctx.save();
        ctx.globalAlpha = Math.max(0, sp.alpha * twinkle);
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = sp.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const tail = sp.trail[0];
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(sp.x, sp.y);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.width * 0.52, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      pointer.vx *= 0.94;

      // 1. Bokeh glow orbs
      for (const orb of bokehOrbs) {
        if (shouldAnimate) orb.phase += 0.01;
        const pulse = 0.72 + Math.sin(orb.phase) * 0.28;
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, `rgba(${orb.color}, ${orb.alpha * pulse})`);
        g.addColorStop(1, `rgba(${orb.color}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (isChristmas) {
        // 2. Abundant falling crystalline snow
        for (const f of snowflakes) {
          if (shouldAnimate) {
            f.phase += 0.017;
            const breeze = pointer.vx * (f.depth + 1) * 0.36;
            f.y += f.vy;
            f.x += f.vx + breeze + Math.sin(f.phase) * (0.3 + f.depth * 0.16);
            f.rot += f.rotSpeed;

            if (f.y > height + 18) {
              f.y = -18;
              f.x = Math.random() * width;
            }
            if (f.x < -18) f.x = width + 18;
            if (f.x > width + 18) f.x = -18;
          }

          if (f.depth === 2) {
            drawCrystalSnowflake(f.x, f.y, f.r, f.rot, f.alpha);
          } else {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = f.isGold
              ? `rgba(255, 224, 125, ${f.alpha})`
              : `rgba(255, 255, 255, ${f.alpha})`;
            ctx.fill();
          }
        }
        drawSparksLayer();
      } else {
        // 2. Vibrant twinkling stars
        for (const s of stars) {
          if (shouldAnimate) s.phase += s.twinkleSpeed;
          const twinkle = 0.4 + Math.sin(s.phase) * 0.6;
          const alpha = s.alpha * twinkle;
          if (s.isHero) {
            drawFourPointStar(s.x, s.y, s.r, s.color, alpha);
          } else {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = s.color;
            ctx.globalAlpha = alpha;
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }

        // 3. Graceful slow-motion multi-color firecracker rocket launches
        if (shouldAnimate) {
          launchTimer -= 1;
          if (launchTimer <= 0 && rockets.length < 3 && sparks.length < 380) {
            launchRocket();
            launchTimer = 76 + Math.floor(Math.random() * 58);
          }
        }

        for (let i = rockets.length - 1; i >= 0; i -= 1) {
          const rk = rockets[i];
          rk.trail.push({ x: rk.x, y: rk.y });
          if (rk.trail.length > 14) rk.trail.shift();
          rk.x += rk.vx;
          rk.y += rk.vy;
          rk.age += 1;

          for (let t = 0; t < rk.trail.length; t += 1) {
            const pt = rk.trail[t];
            const ratio = t / rk.trail.length;
            ctx.save();
            ctx.globalAlpha = ratio * 0.8;
            ctx.fillStyle = rk.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, ratio * 2.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(rk.x, rk.y, 2.6, 0, Math.PI * 2);
          ctx.fill();

          if (rk.age >= rk.flightFrames) {
            spawnBurst(rk.tx, rk.ty, 0.9 + Math.random() * 0.35, rk.palette);
            rockets.splice(i, 1);
          }
        }

        drawSparksLayer();

        // 4. Tumbling vibrant confetti ribbons
        for (const c of confetti) {
          c.phase += 0.04;
          c.y += c.vy;
          c.x += c.vx + Math.sin(c.phase) * 0.45;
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
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, Math.max(1.2, c.h * Math.abs(Math.cos(c.phase))));
          ctx.restore();
        }
      }

      // 5. Cursor sparkle trail (Reindeer gold dust / Firecracker sparks!)
      for (let i = trailParticles.length - 1; i >= 0; i -= 1) {
        const tp = trailParticles[i];
        tp.x += tp.vx;
        tp.y += tp.vy;
        tp.alpha -= tp.decay;
        if (tp.alpha <= 0) {
          trailParticles.splice(i, 1);
          continue;
        }
        drawFourPointStar(tp.x, tp.y, tp.r, tp.color, tp.alpha);
      }

      if (shouldAnimate) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [occasion, paused]);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
