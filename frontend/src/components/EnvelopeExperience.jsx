import { useState, useRef, useEffect, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { BRAND, getOccasionMeta } from '../config/brand.js';
import { HollySprig, WaxTreeIcon } from './FestiveDecor.jsx';

/**
 * Rich, realistic handmade envelope with:
 * - Textured cotton paper grain, visible 3D flap & soft realistic shadows
 * - Gold-foil double border & delicate red satin ribbon band (Christmas)
 * - Glossy 3D cranberry-red wax seal with embossed Christmas tree (Christmas)
 * - Warm golden tree-light glow behind the envelope
 * - Brief celebratory burst of gold sparkles as the card slides out
 * - Completely hidden "For" label once opened so nothing ghosts behind the card
 */
export default function EnvelopeExperience({
  occasion = 'christmas',
  receiverName = 'Someone special',
  senderName = null,
  message = '',
  onOpened,
  onOpenStart,
  onReplay,
  buttonLabel = 'Open your hug',
  stayOpen = false,
  compact = false,
  showReplayHint = false,
  showIntro = true,
  onAfterOpenAction = null,
  afterOpenLabel = null,
}) {
  const [stage, setStage] = useState('closed'); // closed | breaking | flapOpen | letterRising | opened
  const timersRef = useRef([]);
  const meta = getOccasionMeta(occasion);
  const isChristmas = occasion === 'christmas';

  // Gold sparkle burst emitted briefly as the card slides out
  const goldSparkles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => {
        const angle = (i / 30) * Math.PI * 2 + (i % 4) * 0.12;
        const dist = 85 + (i % 5) * 32;
        return {
          id: i,
          tx: `${Math.cos(angle) * dist}px`,
          ty: `${Math.sin(angle) * dist * 0.72 - 36}px`,
          size: 3.5 + (i % 4) * 1.8,
          delay: `${(i % 7) * 0.045}s`,
          isStar: i % 3 === 0,
          color: i % 3 === 0 ? '#FFF7DC' : i % 2 === 0 ? '#E8C676' : '#C9A96E',
        };
      }),
    []
  );

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const openEnvelope = () => {
    if (stage !== 'closed') return;
    clearTimers();
    onOpenStart?.();

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStage('opened');
      if (!stayOpen) onOpened?.();
      return;
    }

    setStage('breaking');

    timersRef.current.push(
      window.setTimeout(() => setStage('flapOpen'), 420),
      window.setTimeout(() => setStage('letterRising'), 1020),
      window.setTimeout(() => {
        setStage('opened');
        if (!stayOpen) onOpened?.();
      }, 2180)
    );
  };

  const replay = () => {
    clearTimers();
    setStage('closed');
    onReplay?.();
  };

  const isSealBroken = stage !== 'closed';
  const isFlapOpen = stage === 'flapOpen' || stage === 'letterRising' || stage === 'opened';
  const isLetterRising = stage === 'letterRising' || stage === 'opened';

  return (
    <div
      className={`envelope-stage-wrapper ${compact ? 'is-compact' : ''} stage-${stage} ${
        isChristmas ? 'is-christmas' : 'is-new-year'
      }`}
    >
      {/* Warm golden glow behind the envelope */}
      {isChristmas && <div className="envelope-warm-glow" aria-hidden="true" />}

      {showIntro && (
        <p className={`envelope-intro-note ${isSealBroken ? 'fade-out' : ''}`}>
          {senderName
            ? `A private letter from ${senderName}`
            : 'A private letter, sealed just for you'}
        </p>
      )}

      {/* Interactive 3D handmade textured envelope */}
      <div
        className={`envelope-scene ${stage === 'closed' ? 'is-interactive' : ''}`}
        role={stage === 'closed' ? 'button' : undefined}
        tabIndex={stage === 'closed' ? 0 : -1}
        aria-label={
          stage === 'closed'
            ? `Envelope for ${receiverName}. ${buttonLabel}.`
            : undefined
        }
        onClick={openEnvelope}
        onKeyDown={(e) => {
          if (stage === 'closed' && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openEnvelope();
          }
        }}
      >
        <div className="envelope-body">
          {/* Textured paper grain overlay */}
          <div className="envelope-paper-grain" aria-hidden="true" />

          {/* Thin red & gold-foil double border (Christmas) */}
          {isChristmas && <div className="envelope-border-outer" aria-hidden="true" />}
          {isChristmas && <div className="envelope-border-inner" aria-hidden="true" />}

          {/* Red satin ribbon band wrapping across closed Christmas envelope */}
          {isChristmas && (
            <div
              className={`envelope-satin-ribbon ${isSealBroken ? 'is-untied' : ''}`}
              aria-hidden="true"
            />
          )}

          {/* Inner back wall */}
          <div className="envelope-back">
            <div className="envelope-liner" aria-hidden="true" />
          </div>

          {/* Gold sparkle burst sprinkled briefly as the card slides out */}
          {stage === 'letterRising' && (
            <div className="gold-sparkle-burst" aria-hidden="true">
              {goldSparkles.map((s) => (
                <span
                  key={s.id}
                  className={`gold-sparkle ${s.isStar ? 'is-star' : ''}`}
                  style={{
                    '--tx': s.tx,
                    '--ty': s.ty,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    backgroundColor: s.isStar ? 'transparent' : s.color,
                    color: s.color,
                    animationDelay: s.delay,
                  }}
                >
                  {s.isStar ? '✦' : null}
                </span>
              ))}
            </div>
          )}

          {/* Rising handmade greeting card inside */}
          <div className={`envelope-letter ${isLetterRising ? 'is-rising' : ''}`}>
            <div className="letter-inner">
              {isChristmas && <div className="letter-gold-frame" aria-hidden="true" />}
              <p className="letter-tag">{meta.cardHeaderTag}</p>
              <h3 className={`letter-heading ${isChristmas ? 'is-red' : ''}`}>
                {isChristmas ? 'Merry Christmas' : meta.greetingPrefix}
              </h3>
              <p className="letter-recipient">{receiverName}</p>
              <p className="letter-preview-text">
                {message && message.length > 130
                  ? `${message.slice(0, 127).trim()}…`
                  : message}
              </p>
              <p className="letter-signoff">
                {senderName ? `With love, ${senderName}` : 'With love'}
              </p>
            </div>
          </div>

          {/* Folded cotton pocket triangles with soft paper shading */}
          <div className="envelope-pocket-left" aria-hidden="true" />
          <div className="envelope-pocket-right" aria-hidden="true" />
          <div className="envelope-pocket-bottom" aria-hidden="true" />

          {/* Front details: COMPLETELY hidden once flap opens so "For" never shows behind card */}
          <div
            className={`envelope-front-details ${isFlapOpen ? 'is-hidden' : ''}`}
            aria-hidden="true"
          >
            {isChristmas && (
              <div className="envelope-holly-stamp">
                <HollySprig size={28} />
              </div>
            )}
            <div className="envelope-address">
              <span className="address-label">For</span>
              <span className="address-name">{receiverName}</span>
            </div>
          </div>

          {/* 3D hinged top flap with subtle bevel shadow */}
          <div className={`envelope-flap-wrap ${isFlapOpen ? 'is-open' : ''}`}>
            <div className="envelope-flap-front">
              {isChristmas && <div className="flap-foil-edge" aria-hidden="true" />}
            </div>
            <div className="envelope-flap-back" aria-hidden="true" />
          </div>

          {/* Glossy 3D wax seal */}
          <div className={`wax-seal-wrap ${isSealBroken ? 'is-broken' : ''}`}>
            <div className="wax-seal-piece piece-left" aria-hidden="true" />
            <div className="wax-seal-piece piece-right" aria-hidden="true" />
            <div className="wax-seal">
              <div className="wax-seal-gloss" aria-hidden="true" />
              <div className="wax-seal-rim" />
              {isChristmas ? (
                <WaxTreeIcon size={34} />
              ) : (
                <img
                  src={BRAND.assets.butterflyGold}
                  alt=""
                  className="wax-seal-logo"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Single primary button when closed */}
      {stage === 'closed' && (
        <div className="envelope-cta-hint">
          <button type="button" className="btn-primary btn-lg" onClick={openEnvelope}>
            {buttonLabel}
          </button>
        </div>
      )}

      {/* Clean controls below opened envelope */}
      {stage === 'opened' && (showReplayHint || (onAfterOpenAction && afterOpenLabel)) && (
        <div className="envelope-after-actions">
          {onAfterOpenAction && afterOpenLabel && (
            <button type="button" className="btn-primary" onClick={onAfterOpenAction}>
              {afterOpenLabel}
            </button>
          )}
          {showReplayHint && (
            <button type="button" className="text-link-btn" onClick={replay}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>Replay envelope</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
