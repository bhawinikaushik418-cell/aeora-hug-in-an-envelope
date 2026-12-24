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

function drawPaperTexture(ctx, width, height, alpha = 0.03) {
  ctx.save();
  for (let i = 0; i < 4200; i += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const r = Math.random() * 1.4 + 0.3;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(110, 86, 52, ${alpha})` : `rgba(255, 255, 255, ${alpha * 1.8})`;
    ctx.fillRect(x, y, r, r);
  }
  ctx.restore();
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
  ctx.lineWidth = 2;

  if (isChristmas) {
    // Delicate botanical corner sprig + berries
    ctx.beginPath();
    ctx.moveTo(0, 82);
    ctx.quadraticCurveTo(10, 28, 82, 0);
    ctx.stroke();

    ctx.lineWidth = 1.6;
    const leaves = [
      [14, 52, -18, 36],
      [26, 36, 12, 16],
      [44, 22, 34, 4],
      [58, 12, 66, 28],
    ];
    for (const [lx, ly, cx, cy] of leaves) {
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.quadraticCurveTo(cx, cy, lx + 14, ly - 14);
      ctx.stroke();
    }
    ctx.fillStyle = '#8A2136';
    for (const [bx, by] of [
      [14, 14],
      [28, 12],
      [18, 28],
    ]) {
      ctx.beginPath();
      ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Art deco geometric starburst corner
    ctx.beginPath();
    ctx.moveTo(0, 74);
    ctx.lineTo(0, 0);
    ctx.lineTo(74, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(14, 48);
    ctx.lineTo(14, 14);
    ctx.lineTo(48, 14);
    ctx.stroke();
    drawStarburst(ctx, 20, 20, 14, 3, 4, color, 0.9);
  }
  ctx.restore();
}

function drawGoldDivider(ctx, cx, y, halfW, color) {
  ctx.save();
  const grad = ctx.createLinearGradient(cx - halfW, y, cx + halfW, y);
  grad.addColorStop(0, 'rgba(201,165,90,0)');
  grad.addColorStop(0.5, color);
  grad.addColorStop(1, 'rgba(201,165,90,0)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, y);
  ctx.lineTo(cx + halfW, y);
  ctx.stroke();
  drawStarburst(ctx, cx, y, 10, 3, 4, color, 1);
  ctx.restore();
}

async function ensureFonts() {
  if (document.fonts?.ready) {
    try {
      await Promise.all([
        document.fonts.load('400 48px "Cormorant Garamond"'),
        document.fonts.load('italic 400 48px "Cormorant Garamond"'),
        document.fonts.load('400 54px "Great Vibes"'),
        document.fonts.load('400 28px "Inter"'),
      ]);
      await document.fonts.ready;
    } catch {
      // Fallback fonts will still render cleanly
    }
  }
}

function drawCoverImage(ctx, img, W, H, overlayRgba) {
  const imgRatio = img.width / img.height;
  const canvasRatio = W / H;
  let drawW = W;
  let drawH = H;
  let offsetX = 0;
  let offsetY = 0;
  if (imgRatio > canvasRatio) {
    drawH = H;
    drawW = H * imgRatio;
    offsetX = (W - drawW) / 2;
  } else {
    drawW = W;
    drawH = W / imgRatio;
    offsetY = (H - drawH) / 2;
  }
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  if (overlayRgba) {
    ctx.fillStyle = overlayRgba;
    ctx.fillRect(0, 0, W, H);
  }
}

/**
 * Generates a high-resolution downloadable Greeting Card PNG (1400 x 1750).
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

  // Luxury botanical pine, ribbon & champagne bokeh backdrop for Christmas; fireworks for New Year
  if (isChristmas) {
    const xmasBg = await loadImage('/assets/bg-christmas-luxury.jpg');
    if (xmasBg) {
      drawCoverImage(ctx, xmasBg, W, H, 'rgba(250, 247, 240, 0.16)');
    } else {
      const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.25, 80, W * 0.5, H * 0.5, H * 0.9);
      bgGrad.addColorStop(0, '#FAF7F0');
      bgGrad.addColorStop(1, '#DCE5DA');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);
    }
  } else {
    const bgImg = await loadImage('/assets/bg-newyear-fireworks.jpg');
    if (bgImg) {
      drawCoverImage(ctx, bgImg, W, H, 'rgba(6, 14, 34, 0.18)');
    } else {
      const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.15, 80, W * 0.5, H * 0.5, H * 0.85);
      bgGrad.addColorStop(0, '#2558BD');
      bgGrad.addColorStop(0.5, '#123278');
      bgGrad.addColorStop(1, '#08183D');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // Subtle ambient particles on outer border
  for (let i = 0; i < (isChristmas ? 65 : 95); i += 1) {
    const px = Math.random() * W;
    const py = Math.random() * H;
    const pr = Math.random() * (isChristmas ? 3.5 : 2.5) + 0.8;
    ctx.fillStyle = isChristmas
      ? `rgba(255, 248, 236, ${Math.random() * 0.4 + 0.15})`
      : `rgba(240, 212, 145, ${Math.random() * 0.55 + 0.2})`;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Inner ivory cotton stationery sheet
  const pad = 74;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 18;
  drawRoundedRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 24);
  const paperGrad = ctx.createLinearGradient(pad, pad, W - pad, H - pad);
  paperGrad.addColorStop(0, '#FFFDF9');
  paperGrad.addColorStop(0.5, '#FBF5EA');
  paperGrad.addColorStop(1, '#F5ECDC');
  ctx.fillStyle = paperGrad;
  ctx.fill();
  ctx.restore();

  drawPaperTexture(ctx, W, H, 0.025);

  // Double gold foil border
  const gold = isChristmas ? '#B89043' : '#C7A65B';
  drawRoundedRect(ctx, pad + 26, pad + 26, W - (pad + 26) * 2, H - (pad + 26) * 2, 16);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  drawRoundedRect(ctx, pad + 38, pad + 38, W - (pad + 38) * 2, H - (pad + 38) * 2, 12);
  ctx.strokeStyle = 'rgba(184, 144, 67, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Four corner flourishes
  const fOff = pad + 56;
  drawCornerFlourish(ctx, fOff, fOff, 1, 1, gold, isChristmas);
  drawCornerFlourish(ctx, W - fOff, fOff, -1, 1, gold, isChristmas);
  drawCornerFlourish(ctx, fOff, H - fOff, 1, -1, gold, isChristmas);
  drawCornerFlourish(ctx, W - fOff, H - fOff, -1, -1, gold, isChristmas);

  // Aeora logo centered near top
  const logo = await loadImage(BRAND.assets.logoFull);
  let y = pad + 100;
  if (logo) {
    const lh = 210;
    const lw = (logo.width / logo.height) * lh;
    ctx.drawImage(logo, (W - lw) / 2, y, lw, lh);
    y += lh + 38;
  } else {
    y += 120;
  }

  // Edition eyebrow
  ctx.textAlign = 'center';
  ctx.fillStyle = isChristmas ? '#8A2136' : '#28406B';
  ctx.font = '500 22px "Inter", sans-serif';
  ctx.fillText(meta.cardHeaderTag.toUpperCase(), W / 2, y);
  y += 46;

  drawGoldDivider(ctx, W / 2, y, 180, gold);
  y += 88;

  // Festive greeting heading
  ctx.fillStyle = isChristmas ? '#3A0D19' : '#0E1F3D';
  ctx.font = 'italic 500 66px "Cormorant Garamond", Georgia, serif';
  const greetingText = isChristmas
    ? `Merry Christmas,`
    : `Happy New Year,`;
  ctx.fillText(greetingText, W / 2, y);
  y += 78;

  ctx.font = '600 78px "Cormorant Garamond", Georgia, serif';
  const nameLines = wrapText(ctx, `${receiverName} ${isChristmas ? '🎄' : '✨'}`, W - 300);
  for (const line of nameLines.slice(0, 2)) {
    ctx.fillText(line, W / 2, y);
    y += 82;
  }
  y += 30;

  // Message body
  ctx.fillStyle = '#382B2E';
  ctx.font = '400 40px "Cormorant Garamond", Georgia, serif';
  const msgLines = wrapText(ctx, message, W - 340);
  const lineH = 58;
  const maxLines = Math.min(msgLines.length, 9);
  for (let i = 0; i < maxLines; i += 1) {
    ctx.fillText(msgLines[i], W / 2, y + i * lineH);
  }
  y += maxLines * lineH + 58;

  // Signature
  ctx.fillStyle = isChristmas ? '#7C2034' : '#223B66';
  ctx.font = '400 58px "Great Vibes", "Cormorant Garamond", cursive';
  ctx.fillText(senderName ? `With love, ${senderName}` : 'With love', W / 2, y);
  y += 72;

  // Optional gift code badge (only included if already revealed by recipient)
  if (giftCode) {
    const bw = 540;
    const bh = 112;
    const bx = (W - bw) / 2;
    ctx.save();
    drawRoundedRect(ctx, bx, y, bw, bh, 14);
    ctx.fillStyle = isChristmas ? '#3A0D19' : '#0B1830';
    ctx.fill();
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#E8CC88';
    ctx.font = '500 18px "Inter", sans-serif';
    ctx.fillText('FREE SESSIONS • GIFT CODE', W / 2, y + 38);
    ctx.fillStyle = '#FFF9EE';
    ctx.font = '600 34px "Inter", monospace';
    ctx.fillText(giftCode, W / 2, y + 82);
    ctx.restore();
  }

  // Footer campaign tagline
  ctx.fillStyle = '#8C7A5C';
  ctx.font = '400 19px "Inter", sans-serif';
  ctx.fillText(
    `${BRAND.campaignName.toUpperCase()}   •   ${BRAND.campaignTagline.toUpperCase()}`,
    W / 2,
    H - pad - 76
  );

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 1.0));
}

/**
 * Generates a stunning 9:16 Instagram Story PNG (1080 x 1920).
 * Designed with generous breathing room near the bottom for Instagram's Link Sticker.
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

  // Luxury botanical pine, ribbon & bokeh Story for Christmas; fireworks Story preserved for New Year
  if (isChristmas) {
    const xmasStoryBg = await loadImage('/assets/bg-christmas-luxury.jpg');
    if (xmasStoryBg) {
      drawCoverImage(ctx, xmasStoryBg, W, H, 'rgba(36, 70, 56, 0.34)');
    } else {
      ctx.fillStyle = '#244638';
      ctx.fillRect(0, 0, W, H);
    }
  } else {
    const storyBgImg = await loadImage('/assets/bg-newyear-fireworks.jpg');
    if (storyBgImg) {
      drawCoverImage(ctx, storyBgImg, W, H, 'rgba(6, 14, 34, 0.28)');
    } else {
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.24, 40, W * 0.5, H * 0.55, H * 0.8);
      bg.addColorStop(0, '#265BC4');
      bg.addColorStop(0.45, '#12337A');
      bg.addColorStop(1, '#07173B');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // Ambient festive bokeh / glowing stars
  for (let i = 0; i < 120; i += 1) {
    const px = Math.random() * W;
    const py = Math.random() * H;
    const r = Math.random() * 4.5 + 1;
    const a = Math.random() * 0.55 + 0.12;
    if (isChristmas) {
      ctx.fillStyle = i % 5 === 0 ? `rgba(232, 198, 122, ${a})` : `rgba(255, 249, 238, ${a})`;
    } else {
      ctx.fillStyle = i % 3 === 0 ? `rgba(236, 206, 134, ${a})` : `rgba(218, 228, 248, ${a})`;
    }
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sparkling hero stars
  const gold = '#DFBE73';
  const heroStars = [
    [160, 260, 22],
    [920, 310, 18],
    [120, 1520, 16],
    [955, 1450, 24],
    [260, 1690, 12],
    [830, 1730, 14],
  ];
  for (const [sx, sy, sr] of heroStars) {
    drawStarburst(ctx, sx, sy, sr, sr * 0.24, 4, gold, 0.78);
  }

  // Outer story foil border
  drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 34);
  ctx.strokeStyle = 'rgba(223, 190, 115, 0.42)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Top Aeora logo (light champagne version for dark background)
  const logoLight = await loadImage(BRAND.assets.logoFullLight);
  let y = 148;
  if (logoLight) {
    const lh = 225;
    const lw = (logoLight.width / logoLight.height) * lh;
    ctx.drawImage(logoLight, (W - lw) / 2, y, lw, lh);
    y += lh + 48;
  } else {
    y += 180;
  }

  // Campaign badge
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ECD49B';
  ctx.font = '500 22px "Inter", sans-serif';
  ctx.fillText(meta.badge.toUpperCase(), W / 2, y);
  y += 42;
  drawGoldDivider(ctx, W / 2, y, 170, gold);
  y += 78;

  // Floating luxury ivory letter card in the center
  const cardX = 96;
  const cardW = W - 192;
  const cardH = 820;
  const cardY = y;

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.48)';
  ctx.shadowBlur = 55;
  ctx.shadowOffsetY = 22;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
  const paper = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
  paper.addColorStop(0, '#FFFDF9');
  paper.addColorStop(1, '#F6EDE0');
  ctx.fillStyle = paper;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX + 20, cardY + 20, cardW - 40, cardH - 40, 20);
  ctx.strokeStyle = 'rgba(184, 144, 67, 0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawCornerFlourish(ctx, cardX + 38, cardY + 38, 0.85, 0.85, '#B89043', isChristmas);
  drawCornerFlourish(ctx, cardX + cardW - 38, cardY + 38, -0.85, 0.85, '#B89043', isChristmas);
  drawCornerFlourish(ctx, cardX + 38, cardY + cardH - 38, 0.85, -0.85, '#B89043', isChristmas);
  drawCornerFlourish(ctx, cardX + cardW - 38, cardY + cardH - 38, -0.85, -0.85, '#B89043', isChristmas);

  let cy = cardY + 115;
  ctx.fillStyle = isChristmas ? '#8A2136' : '#253D69';
  ctx.font = '500 20px "Inter", sans-serif';
  ctx.fillText('A HUG IN AN ENVELOPE', W / 2, cy);
  cy += 84;

  ctx.fillStyle = isChristmas ? '#3A0D19' : '#0E1F3D';
  ctx.font = 'italic 500 58px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(isChristmas ? 'Merry Christmas,' : 'Happy New Year,', W / 2, cy);
  cy += 74;

  ctx.font = '600 68px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${receiverName} ${isChristmas ? '🎄' : '✨'}`, W / 2, cy);
  cy += 74;

  drawGoldDivider(ctx, W / 2, cy, 110, '#C9A55A');
  cy += 72;

  ctx.fillStyle = '#382B2E';
  ctx.font = '400 38px "Cormorant Garamond", Georgia, serif';
  const snippet =
    message && message.length > 180 ? `${message.slice(0, 177).trim()}…` : message || '';
  const sLines = wrapText(ctx, snippet, cardW - 150);
  const visible = sLines.slice(0, 5);
  for (let i = 0; i < visible.length; i += 1) {
    ctx.fillText(visible[i], W / 2, cy + i * 54);
  }

  ctx.fillStyle = isChristmas ? '#7C2034' : '#223B66';
  ctx.font = '400 56px "Great Vibes", "Cormorant Garamond", cursive';
  ctx.fillText(senderName ? `With love, ${senderName}` : 'With love', W / 2, cardY + cardH - 96);

  // Subtle gold dashed placeholder zone guiding Instagram Link Sticker placement
  const stickerY = cardY + cardH + 78;
  ctx.fillStyle = 'rgba(250, 244, 232, 0.9)';
  ctx.font = '400 28px "Inter", sans-serif';
  ctx.fillText('Someone sent you a little calm 🦋', W / 2, stickerY);

  const pillW = 540;
  const pillH = 88;
  const pillX = (W - pillW) / 2;
  ctx.save();
  ctx.setLineDash([10, 8]);
  drawRoundedRect(ctx, pillX, stickerY + 34, pillW, pillH, 44);
  ctx.strokeStyle = 'rgba(223, 190, 115, 0.65)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(236, 212, 155, 0.8)';
  ctx.font = '500 21px "Inter", sans-serif';
  ctx.fillText('PLACE LINK STICKER HERE', W / 2, stickerY + 85);
  ctx.restore();

  // Footer
  ctx.fillStyle = 'rgba(214, 196, 164, 0.78)';
  ctx.font = '400 20px "Inter", sans-serif';
  ctx.fillText(`${BRAND.campaignTagline.toUpperCase()}   •   ${BRAND.suggestedDomain.toUpperCase()}`, W / 2, H - 104);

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
