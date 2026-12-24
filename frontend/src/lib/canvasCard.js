import { BRAND, getOccasionMeta } from '../config/brand.js';

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapText(ctx, text, maxWidth) {
  const paragraphs = String(text || '').split('\n');
  const lines = [];
  for (const p of paragraphs) {
    if (!p.trim()) {
      lines.push('');
      continue;
    }
    const words = p.trim().split(/\s+/);
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawStarburst(ctx, cx, cy, outerR, innerR, points, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCornerFlourish(ctx, x, y, sx, sy, color, isChristmas) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.8;

  if (isChristmas) {
    ctx.beginPath();
    ctx.moveTo(0, 80);
    ctx.quadraticCurveTo(10, 28, 80, 0);
    ctx.stroke();

    ctx.strokeStyle = '#145A3E';
    ctx.fillStyle = 'rgba(20, 90, 62, 0.28)';
    ctx.beginPath();
    ctx.moveTo(14, 48);
    ctx.quadraticCurveTo(4, 30, 28, 26);
    ctx.quadraticCurveTo(22, 42, 14, 48);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#C1121F';
    for (const [bx, by] of [[16, 16], [28, 12], [14, 28]]) {
      ctx.beginPath();
      ctx.arc(bx, by, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.beginPath();
    ctx.moveTo(0, 74);
    ctx.lineTo(0, 0);
    ctx.lineTo(74, 0);
    ctx.stroke();
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(14, 44);
    ctx.lineTo(14, 14);
    ctx.lineTo(44, 14);
    ctx.stroke();
    drawStarburst(ctx, 22, 22, 12, 3, 4, color, 0.9);
  }
  ctx.restore();
}

function drawGoldDivider(ctx, cx, y, halfW, color, isChristmas) {
  ctx.save();
  const grad = ctx.createLinearGradient(cx - halfW, y, cx + halfW, y);
  grad.addColorStop(0, 'rgba(201,162,75,0)');
  grad.addColorStop(0.5, color);
  grad.addColorStop(1, 'rgba(201,162,75,0)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, y);
  ctx.lineTo(cx + halfW, y);
  ctx.stroke();
  drawStarburst(ctx, cx, y, 9, 2.6, 4, color, 0.95);
  if (isChristmas) {
    ctx.fillStyle = '#C1121F';
    ctx.beginPath();
    ctx.arc(cx - 28, y, 4, 0, Math.PI * 2);
    ctx.arc(cx + 28, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

async function drawFestiveBackdrop(ctx, W, H, isChristmas) {
  if (isChristmas) {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#5E0D17');
    bg.addColorStop(0.5, '#8C1925');
    bg.addColorStop(0.84, '#6A101B');
    bg.addColorStop(1, '#4A0912');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Rolling snow hills at bottom
    ctx.fillStyle = 'rgba(220, 236, 250, 0.72)';
    ctx.beginPath();
    ctx.moveTo(0, H - 150);
    ctx.quadraticCurveTo(W * 0.28, H - 220, W * 0.55, H - 160);
    ctx.quadraticCurveTo(W * 0.8, H - 215, W, H - 155);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(0, H - 100);
    ctx.quadraticCurveTo(W * 0.32, H - 165, W * 0.65, H - 108);
    ctx.quadraticCurveTo(W * 0.86, H - 140, W, H - 104);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Falling snow & warm gold sparkles
    for (let i = 0; i < 95; i += 1) {
      const px = Math.random() * W;
      const py = Math.random() * H;
      const r = Math.random() * 3.8 + 1;
      ctx.fillStyle = i % 4 === 0
        ? `rgba(255, 224, 122, ${Math.random() * 0.5 + 0.2})`
        : `rgba(255, 255, 255, ${Math.random() * 0.58 + 0.2})`;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.2, 60, W * 0.5, H * 0.5, H * 0.9);
    bg.addColorStop(0, '#1B114D');
    bg.addColorStop(0.5, '#090726');
    bg.addColorStop(1, '#03030F');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Vibrant multi-color firework starbursts on margins
    const bursts = [
      [W * 0.14, H * 0.14, 98, '255, 212, 71'],
      [W * 0.88, H * 0.18, 118, '255, 77, 148'],
      [W * 0.1, H * 0.82, 92, '46, 230, 255'],
      [W * 0.9, H * 0.84, 102, '179, 102, 255'],
    ];
    for (const [bx, by, br, rgb] of bursts) {
      for (let i = 0; i < 28; i += 1) {
        const a = (i / 28) * Math.PI * 2;
        const len = br * (0.65 + (i % 3) * 0.18);
        const grad = ctx.createLinearGradient(bx, by, bx + Math.cos(a) * len, by + Math.sin(a) * len);
        grad.addColorStop(0, `rgba(${rgb}, 0.78)`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a) * len, by + Math.sin(a) * len);
        ctx.stroke();
      }
    }

    const starColors = ['#FFD447', '#FF4D94', '#2EE6FF', '#FFFFFF', '#CFA0FF'];
    for (let i = 0; i < 110; i += 1) {
      const px = Math.random() * W;
      const py = Math.random() * H;
      const r = Math.random() * 2.6 + 0.8;
      ctx.save();
      ctx.globalAlpha = Math.random() * 0.65 + 0.25;
      ctx.fillStyle = starColors[i % starColors.length];
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

async function ensureFonts() {
  if (document.fonts?.ready) {
    try {
      await Promise.all([
        document.fonts.load('500 48px "Cormorant Garamond"'),
        document.fonts.load('italic 600 54px "Cormorant Garamond"'),
        document.fonts.load('400 54px "Great Vibes"'),
        document.fonts.load('600 22px "Inter"'),
      ]);
      await document.fonts.ready;
    } catch {
      // Fallback fonts will still render cleanly
    }
  }
}

/**
 * High-resolution downloadable Greeting Card PNG (1400 x 1750).
 */
export async function generateGreetingCardBlob({
  occasion,
  receiverName,
  senderName,
  message,
  giftCode = null,
}) {
  await ensureFonts();
  const isChristmas = occasion === 'christmas';
  const meta = getOccasionMeta(occasion);
  const W = 1400;
  const H = 1750;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  await drawFestiveBackdrop(ctx, W, H, isChristmas);

  const pad = 80;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.52)';
  ctx.shadowBlur = 54;
  ctx.shadowOffsetY = 20;
  drawRoundedRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 22);
  const paper = ctx.createLinearGradient(pad, pad, W - pad, H - pad);
  paper.addColorStop(0, '#FFFFFF');
  paper.addColorStop(1, '#F6F2EA');
  ctx.fillStyle = paper;
  ctx.fill();
  ctx.restore();

  const gold = '#C9A24B';
  drawRoundedRect(ctx, pad + 26, pad + 26, W - (pad + 26) * 2, H - (pad + 26) * 2, 14);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  drawRoundedRect(ctx, pad + 38, pad + 38, W - (pad + 38) * 2, H - (pad + 38) * 2, 10);
  ctx.strokeStyle = 'rgba(201, 162, 75, 0.42)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const fOff = pad + 56;
  drawCornerFlourish(ctx, fOff, fOff, 1, 1, gold, isChristmas);
  drawCornerFlourish(ctx, W - fOff, fOff, -1, 1, gold, isChristmas);
  drawCornerFlourish(ctx, fOff, H - fOff, 1, -1, gold, isChristmas);
  drawCornerFlourish(ctx, W - fOff, H - fOff, -1, -1, gold, isChristmas);

  const logo = await loadImage(BRAND.assets.logoFull);
  let y = pad + 112;
  if (logo) {
    const lh = 190;
    const lw = (logo.width / logo.height) * lh;
    ctx.drawImage(logo, (W - lw) / 2, y, lw, lh);
    y += lh + 42;
  } else {
    y += 120;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = isChristmas ? '#145A3E' : '#8C6A22';
  ctx.font = '600 20px "Inter", sans-serif';
  ctx.fillText(meta.cardHeaderTag.toUpperCase(), W / 2, y);
  y += 46;

  drawGoldDivider(ctx, W / 2, y, 170, gold, isChristmas);
  y += 92;

  ctx.fillStyle = isChristmas ? '#B31222' : '#142B5C';
  ctx.font = '500 56px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(meta.greetingPrefix, W / 2, y);
  y += 82;

  ctx.fillStyle = isChristmas ? '#12241C' : '#0C1428';
  ctx.font = 'italic 600 84px "Cormorant Garamond", Georgia, serif';
  const nameLines = wrapText(ctx, receiverName, W - 300);
  for (const line of nameLines.slice(0, 2)) {
    ctx.fillText(line, W / 2, y);
    y += 88;
  }
  y += 28;

  ctx.fillStyle = '#2F3330';
  ctx.font = '400 38px "Cormorant Garamond", Georgia, serif';
  const msgLines = wrapText(ctx, message, W - 360);
  const lineH = 58;
  const maxLines = Math.min(msgLines.length, 9);
  for (let i = 0; i < maxLines; i += 1) {
    ctx.fillText(msgLines[i], W / 2, y + i * lineH);
  }
  y += maxLines * lineH + 60;

  ctx.fillStyle = isChristmas ? '#B31222' : '#142B5C';
  ctx.font = '400 60px "Great Vibes", "Cormorant Garamond", cursive';
  ctx.fillText(senderName ? `With love, ${senderName}` : 'With love', W / 2, y);
  y += 76;

  if (giftCode) {
    const bw = 540;
    const bh = 112;
    const bx = (W - bw) / 2;
    ctx.save();
    drawRoundedRect(ctx, bx, y, bw, bh, 12);
    ctx.fillStyle = isChristmas ? '#0C3D29' : '#0B142A';
    ctx.fill();
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#F5D276';
    ctx.font = '600 17px "Inter", sans-serif';
    ctx.fillText('FREE SESSIONS  ·  GIFT CODE', W / 2, y + 38);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 34px ui-monospace, Menlo, monospace';
    ctx.fillText(giftCode, W / 2, y + 82);
    ctx.restore();
  }

  ctx.fillStyle = '#7C7464';
  ctx.font = '600 17px "Inter", sans-serif';
  ctx.fillText(
    `${BRAND.campaignName.toUpperCase()}   ·   ${BRAND.campaignTagline.toUpperCase()}`,
    W / 2,
    H - pad - 72
  );

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 1.0));
}

/**
 * 9:16 Instagram Story PNG (1080 x 1920).
 */
export async function generateInstagramStoryBlob({
  occasion,
  receiverName,
  senderName,
  message,
}) {
  await ensureFonts();
  const isChristmas = occasion === 'christmas';
  const meta = getOccasionMeta(occasion);
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  await drawFestiveBackdrop(ctx, W, H, isChristmas);

  const gold = '#F5D276';
  drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 28);
  ctx.strokeStyle = 'rgba(245, 210, 118, 0.42)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const logo = await loadImage(BRAND.assets.logoFullLight);
  let y = 148;
  if (logo) {
    const lh = 215;
    const lw = (logo.width / logo.height) * lh;
    ctx.drawImage(logo, (W - lw) / 2, y, lw, lh);
    y += lh + 48;
  } else {
    y += 180;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F8DF95';
  ctx.font = '600 20px "Inter", sans-serif';
  ctx.fillText(meta.badge.toUpperCase(), W / 2, y);
  y += 42;
  drawGoldDivider(ctx, W / 2, y, 160, gold, isChristmas);
  y += 78;

  const cardX = 96;
  const cardW = W - 192;
  const cardH = 820;
  const cardY = y;

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.52)';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 20;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 22);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX + 20, cardY + 20, cardW - 40, cardH - 40, 16);
  ctx.strokeStyle = 'rgba(201, 162, 75, 0.6)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  drawCornerFlourish(ctx, cardX + 36, cardY + 36, 0.8, 0.8, '#C9A24B', isChristmas);
  drawCornerFlourish(ctx, cardX + cardW - 36, cardY + 36, -0.8, 0.8, '#C9A24B', isChristmas);
  drawCornerFlourish(ctx, cardX + 36, cardY + cardH - 36, 0.8, -0.8, '#C9A24B', isChristmas);
  drawCornerFlourish(ctx, cardX + cardW - 36, cardY + cardH - 36, -0.8, -0.8, '#C9A24B', isChristmas);

  let cy = cardY + 115;
  ctx.fillStyle = isChristmas ? '#145A3E' : '#8C6A22';
  ctx.font = '600 18px "Inter", sans-serif';
  ctx.fillText('A HUG IN AN ENVELOPE', W / 2, cy);
  cy += 82;

  ctx.fillStyle = isChristmas ? '#B31222' : '#142B5C';
  ctx.font = '500 48px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(meta.greetingPrefix, W / 2, cy);
  cy += 76;

  ctx.fillStyle = isChristmas ? '#12241C' : '#0C1428';
  ctx.font = 'italic 600 72px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(receiverName, W / 2, cy);
  cy += 72;

  drawGoldDivider(ctx, W / 2, cy, 100, '#C9A24B', isChristmas);
  cy += 72;

  ctx.fillStyle = '#2F3330';
  ctx.font = '400 36px "Cormorant Garamond", Georgia, serif';
  const snippet =
    message && message.length > 180 ? `${message.slice(0, 177).trim()}…` : message || '';
  const sLines = wrapText(ctx, snippet, cardW - 150);
  const visible = sLines.slice(0, 5);
  for (let i = 0; i < visible.length; i += 1) {
    ctx.fillText(visible[i], W / 2, cy + i * 52);
  }

  ctx.fillStyle = isChristmas ? '#B31222' : '#142B5C';
  ctx.font = '400 54px "Great Vibes", "Cormorant Garamond", cursive';
  ctx.fillText(senderName ? `With love, ${senderName}` : 'With love', W / 2, cardY + cardH - 96);

  const stickerY = cardY + cardH + 78;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.font = '400 26px "Inter", sans-serif';
  ctx.fillText('Someone sent you a little calm', W / 2, stickerY);

  const pillW = 540;
  const pillH = 84;
  const pillX = (W - pillW) / 2;
  ctx.save();
  ctx.setLineDash([9, 7]);
  drawRoundedRect(ctx, pillX, stickerY + 34, pillW, pillH, 42);
  ctx.strokeStyle = 'rgba(245, 210, 118, 0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#F8DF95';
  ctx.font = '600 19px "Inter", sans-serif';
  ctx.fillText('PLACE LINK STICKER HERE', W / 2, stickerY + 83);
  ctx.restore();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
  ctx.font = '500 18px "Inter", sans-serif';
  ctx.fillText(
    `${BRAND.campaignTagline.toUpperCase()}   ·   ${BRAND.suggestedDomain.toUpperCase()}`,
    W / 2,
    H - 104
  );

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 1.0));
}

export function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
