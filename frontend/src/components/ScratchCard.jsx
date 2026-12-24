import { useEffect, useRef, useState, useCallback } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  Lock,
  Sparkles,
} from 'lucide-react';
import { BRAND, COPY } from '../config/brand.js';

/**
 * Metallic champagne-gold scratch-to-reveal foil card.
 * Includes full keyboard & screen-reader accessibility ("Reveal without scratching"),
 * backend code reveal, atomic claim protection, expired & already-claimed states,
 * and local "Save for later".
 */
export default function ScratchCard({
  occasion = 'christmas',
  giftStatus = 'active', // 'active' | 'claimed' | 'expired'
  giftCode = null,
  isRevealed = false,
  isSaved = false,
  busy = false,
  error = null,
  mainSiteUrl = null,
  onReveal,
  onClaim,
  onSave,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef(null);
  const hasScratchedRef = useRef(false);
  const revealTriggeredRef = useRef(isRevealed || giftStatus === 'claimed');

  const [scratchedPct, setScratchedPct] = useState(
    isRevealed || giftStatus === 'claimed' ? 100 : 0
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const isExpired = giftStatus === 'expired';
  const isClaimed = giftStatus === 'claimed';
  const showFoil = !isExpired && !isClaimed && !isRevealed;
  const resolvedMainSiteUrl = (mainSiteUrl || BRAND.mainSiteUrl || '').trim();
  const hasLiveMainSite = Boolean(
    resolvedMainSiteUrl && !/^(https?:\/\/)?(www\.)?aeora\.com\/?$/i.test(resolvedMainSiteUrl)
  );

  // Keep ref in sync if backend state updates (e.g., revealed/claimed on reload)
  useEffect(() => {
    if (isRevealed || isClaimed) {
      revealTriggeredRef.current = true;
      setScratchedPct(100);
    }
  }, [isRevealed, isClaimed]);

  const drawFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || !showFoil) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(260, Math.ceil(rect.width) + 2);
    const height = Math.max(176, Math.ceil(rect.height) + 2);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Luxury brushed champagne-gold metallic gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    if (occasion === 'christmas') {
      grad.addColorStop(0, '#B98C3E');
      grad.addColorStop(0.24, '#EAD092');
      grad.addColorStop(0.48, '#C89B49');
      grad.addColorStop(0.74, '#F1DCAA');
      grad.addColorStop(1, '#A4782D');
    } else {
      grad.addColorStop(0, '#A88A47');
      grad.addColorStop(0.22, '#EED9A4');
      grad.addColorStop(0.46, '#C8CEDB');
      grad.addColorStop(0.7, '#E8CB85');
      grad.addColorStop(1, '#9E7F3E');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle metallic brushed lines
    ctx.save();
    for (let y = 0; y < height; y += 2) {
      const alpha = (Math.sin(y * 0.7) * 0.5 + 0.5) * 0.045;
      ctx.fillStyle = y % 4 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(80,55,15,${alpha})`;
      ctx.fillRect(0, y, width, 1);
    }
    // Delicate sparkle specks
    for (let i = 0; i < 42; i += 1) {
      const sx = (i * 73) % width;
      const sy = (i * 41) % height;
      ctx.fillStyle = 'rgba(255, 250, 234, 0.5)';
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Inner hairline foil border
    ctx.strokeStyle = 'rgba(84, 56, 18, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Engraved prompt text (responsive maxWidth so it never clips on mobile)
    const maxTextW = Math.max(180, width - 44);
    const titleSize = width < 320 ? 23 : 28;
    const subSize = width < 340 ? 9.5 : 11.5;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#4B320D';
    ctx.font = `italic 600 ${titleSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(COPY.scratch.prompt, width / 2, height / 2 - 12, maxTextW);

    ctx.fillStyle = 'rgba(75, 50, 13, 0.78)';
    ctx.font = `500 ${subSize}px "Inter", sans-serif`;
    const subText =
      width < 340
        ? COPY.scratch.promptSub.toUpperCase()
        : `✦  ${COPY.scratch.promptSub.toUpperCase()}  ✦`;
    ctx.fillText(subText, width / 2, height / 2 + 22, maxTextW);
  }, [occasion, showFoil]);

  useEffect(() => {
    if (!showFoil) return undefined;
    if (!hasScratchedRef.current) drawFoil();
    let lastWidth = containerRef.current?.getBoundingClientRect().width || 0;
    const onResize = () => {
      const nextWidth = containerRef.current?.getBoundingClientRect().width || 0;
      // Only redraw if container width genuinely changed and user hasn't started scratching
      if (!hasScratchedRef.current && Math.abs(nextWidth - lastWidth) > 4) {
        lastWidth = nextWidth;
        drawFoil();
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [drawFoil, showFoil]);

  const measureScratched = () => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    if (!width || !height) return 0;
    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    const step = 32; // Sample evenly for smooth 60fps performance
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * step) {
      total += 1;
      if (data[i] < 64) transparent += 1;
    }
    return total ? Math.round((transparent / total) * 100) : 0;
  };

  const getPointerPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const scratchAt = (pos) => {
    const canvas = canvasRef.current;
    if (!canvas || revealTriggeredRef.current) return;
    hasScratchedRef.current = true;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    ctx.beginPath();
    if (lastPosRef.current) {
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else {
      ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPosRef.current = pos;
  };

  const handlePointerDown = (e) => {
    if (!showFoil || revealTriggeredRef.current) return;
    isDrawingRef.current = true;
    lastPosRef.current = null;
    scratchAt(getPointerPos(e));
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || !showFoil || revealTriggeredRef.current) return;
    scratchAt(getPointerPos(e));
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPosRef.current = null;
    const pct = measureScratched();
    setScratchedPct(pct);
    if (pct >= 38 && !revealTriggeredRef.current) {
      revealTriggeredRef.current = true;
      setScratchedPct(100);
      onReveal?.();
    }
  };

  const handleAccessibleReveal = () => {
    if (revealTriggeredRef.current) return;
    revealTriggeredRef.current = true;
    setScratchedPct(100);
    onReveal?.();
  };

  const copyCode = async () => {
    if (!giftCode) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(giftCode);
      ok = true;
    } catch {
      try {
        const input = document.createElement('textarea');
        input.value = giftCode;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand('copy');
        input.remove();
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    }
  };

  return (
    <section className="scratch-section" aria-label="Gift reveal">
      {/* Expired State */}
      {isExpired ? (
        <div className="gift-status-box is-expired">
          <Clock size={26} strokeWidth={1.6} />
          <h3>{COPY.scratch.expiredHeading}</h3>
          <p>{COPY.scratch.expiredSub}</p>
        </div>
      ) : (
        <>
          <div className="scratch-container" ref={containerRef}>
            {/* Underneath revealed gift content */}
            <div className={`scratch-underlay ${!showFoil ? 'is-visible' : ''}`}>
              <div className="revealed-eyebrow">
                <Sparkles size={14} />
                <span>{isClaimed ? 'CLAIMED GIFT' : 'UNWRAPPED GIFT'}</span>
              </div>
              <h3 className="revealed-title">{COPY.scratch.revealedTitle}</h3>

              {giftCode ? (
                <div className="gift-code-pill">
                  <span className="gift-code-label">Your unique gift code</span>
                  <div className="gift-code-row">
                    <code className="gift-code-value">{giftCode}</code>
                    <button
                      type="button"
                      className="code-copy-btn"
                      onClick={copyCode}
                      aria-label="Copy gift code"
                    >
                      {copiedCode ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="gift-code-pill is-loading">
                  <span className="gift-code-value">
                    {busy ? 'Revealing your code…' : 'Scratch to reveal your code'}
                  </span>
                </div>
              )}

              {isClaimed && (
                <p className="claimed-banner">
                  <CheckCircle2 size={15} />
                  <span>{COPY.scratch.alreadyClaimedHeading}</span>
                </p>
              )}
            </div>

            {/* Metallic foil scratch overlay */}
            {showFoil && (
              <canvas
                ref={canvasRef}
                className="scratch-canvas"
                onMouseDown={handlePointerDown}
                onMouseMove={handlePointerMove}
                onMouseUp={handlePointerUp}
                onMouseLeave={handlePointerUp}
                onTouchStart={handlePointerDown}
                onTouchMove={handlePointerMove}
                onTouchEnd={handlePointerUp}
                aria-hidden="true"
              />
            )}
          </div>

          {/* Accessible fallback button before reveal */}
          {showFoil && (
            <div className="scratch-accessible-row">
              <button
                type="button"
                className="link-subtle-btn"
                onClick={handleAccessibleReveal}
                disabled={busy}
              >
                <Eye size={14} />
                <span>{COPY.scratch.revealAccessibleButton}</span>
              </button>
            </div>
          )}

          {/* Action Buttons after reveal */}
          {!showFoil && (
            <div className="scratch-actions">
              {!isClaimed ? (
                <button
                  type="button"
                  className="btn-primary-gold"
                  onClick={onClaim}
                  disabled={busy}
                >
                  <Sparkles size={16} />
                  <span>{busy ? 'Claiming…' : COPY.scratch.claimButton}</span>
                </button>
              ) : hasLiveMainSite ? (
                <a
                  href={resolvedMainSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-gold"
                >
                  <CheckCircle2 size={16} />
                  <span>Visit Aeora to redeem</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="btn-primary-gold"
                  onClick={copyCode}
                  disabled={!giftCode}
                >
                  {copiedCode ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copiedCode ? 'Code copied' : 'Copy code to redeem'}</span>
                </button>
              )}

              <button
                type="button"
                className={`btn-secondary-ivory ${isSaved ? 'is-saved' : ''}`}
                onClick={onSave}
              >
                {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                <span>{isSaved ? COPY.scratch.savedLabel : COPY.scratch.saveButton}</span>
              </button>
            </div>
          )}

          {error && (
            <p className="inline-error" role="alert">
              {error}
            </p>
          )}
        </>
      )}

      {/* Exact supporting text & privacy rules */}
      <div className="scratch-fine-print">
        <p>{COPY.scratch.supportingNotice}</p>
        <div className="privacy-badge">
          <Lock size={12} />
          <span>{COPY.scratch.privacyPill}</span>
        </div>
      </div>
    </section>
  );
}
