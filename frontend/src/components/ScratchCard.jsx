import { useEffect, useRef, useState, useCallback } from 'react';
import { Check, Copy } from 'lucide-react';
import { BRAND, COPY } from '../config/brand.js';

/**
 * Tactile scratch-to-reveal gift foil.
 * Strictly follows the calm 3-colour palette with full keyboard & screen-reader accessibility.
 */
export default function ScratchCard({
  occasion = 'christmas',
  giftStatus = 'active', // 'active' | 'claimed' | 'expired'
  giftCode = null,
  isRevealed = false,
  isSaved = false,
  busy = false,
  error = null,
  onReveal,
  onClaim,
  onSave,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef(null);
  const revealTriggeredRef = useRef(isRevealed || giftStatus === 'claimed');

  const [scratchedPct, setScratchedPct] = useState(
    isRevealed || giftStatus === 'claimed' ? 100 : 0
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const isExpired = giftStatus === 'expired';
  const isClaimed = giftStatus === 'claimed';
  const showFoil = !isExpired && !isClaimed && !isRevealed;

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

    // Flat calm solid accent matching the strict 3-colour theme
    ctx.fillStyle = occasion === 'christmas' ? '#9E1B32' : '#B08D57';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(250, 247, 242, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, width - 24, height - 24);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FAF7F2';
    ctx.font = 'italic 500 28px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(COPY.scratch.prompt, width / 2, height / 2 - 12);

    ctx.fillStyle = 'rgba(250, 247, 242, 0.85)';
    ctx.font = '400 12.5px "Inter", sans-serif';
    ctx.fillText('Use your finger or mouse', width / 2, height / 2 + 20);
  }, [occasion, showFoil]);

  useEffect(() => {
    if (!showFoil) return undefined;
    drawFoil();
    const onResize = () => {
      if (scratchedPct < 10) drawFoil();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [drawFoil, showFoil, scratchedPct]);

  const measureScratched = () => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    if (!width || !height) return 0;
    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    const step = 32;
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
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const scratchAt = (pos) => {
    const canvas = canvasRef.current;
    if (!canvas || revealTriggeredRef.current) return;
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
      {isExpired ? (
        <div className="gift-status-box">
          <h3>{COPY.scratch.expiredHeading}</h3>
          <p>{COPY.scratch.expiredSub}</p>
        </div>
      ) : (
        <>
          <div className="scratch-container" ref={containerRef}>
            <div className={`scratch-underlay ${!showFoil ? 'is-visible' : ''}`}>
              <p className="revealed-eyebrow">
                {isClaimed ? 'Claimed gift' : 'Your gift'}
              </p>
              <h3 className="revealed-title">{COPY.scratch.revealedTitle}</h3>

              {giftCode ? (
                <div className="gift-code-box">
                  <span className="gift-code-label">Unique gift code</span>
                  <div className="gift-code-row">
                    <code className="gift-code-value">{giftCode}</code>
                    <button
                      type="button"
                      className="code-copy-btn"
                      onClick={copyCode}
                      aria-label="Copy gift code"
                    >
                      {copiedCode ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <p className="gift-code-placeholder">
                  {busy ? 'Revealing your code…' : 'Scratch to reveal your code'}
                </p>
              )}

              {isClaimed && (
                <p className="claimed-banner">{COPY.scratch.alreadyClaimedHeading}</p>
              )}
            </div>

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

          {showFoil && (
            <div className="scratch-accessible-row">
              <button
                type="button"
                className="text-link-btn inline-link dark"
                onClick={handleAccessibleReveal}
                disabled={busy}
              >
                {COPY.scratch.revealAccessibleButton}
              </button>
            </div>
          )}

          {!showFoil && (
            <div className="scratch-actions">
              {!isClaimed ? (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={onClaim}
                  disabled={busy}
                >
                  {busy ? 'Claiming…' : COPY.scratch.claimButton}
                </button>
              ) : (
                <a
                  href={BRAND.mainSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Visit Aeora to redeem
                </a>
              )}

              <button
                type="button"
                className={`btn-outline-dark ${isSaved ? 'is-saved' : ''}`}
                onClick={onSave}
              >
                {isSaved ? COPY.scratch.savedLabel : COPY.scratch.saveButton}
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

      <p className="scratch-fine-print">{COPY.scratch.supportingNotice}</p>
    </section>
  );
}
