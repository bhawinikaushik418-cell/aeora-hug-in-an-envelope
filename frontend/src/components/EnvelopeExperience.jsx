import { useState, useRef, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { BRAND, COPY, getOccasionMeta } from '../config/brand.js';
import { CornerFlourish } from './FestiveDecor.jsx';

/**
 * SIGNATURE EXPERIENCE:
 * Multi-stage 3D luxury envelope opening animation.
 *
 * Stages:
 *   closed       -> Sealed envelope with embossed Aeora wax seal, "For {name}", "Tap to open"
 *   breaking     -> Wax seal cracks/fades with golden sparkle burst
 *   flapOpen     -> Top flap rotates open in 3D perspective revealing champagne foil liner
 *   letterRising -> Personalised ivory letter glides out of the envelope pocket
 *   opened       -> Full unfolded greeting card callback triggered
 */
export default function EnvelopeExperience({
  occasion = 'christmas',
  receiverName = 'Someone Special',
  senderName = null,
  message = '',
  onOpened,
  autoStart = false,
  compact = false,
  showReplayHint = false,
}) {
  const [stage, setStage] = useState(autoStart ? 'breaking' : 'closed');
  const timersRef = useRef([]);
  const meta = getOccasionMeta(occasion);
  const isChristmas = occasion === 'christmas';

  // Deterministic burst particles for the seal-breaking sparkle shower
  const burstParticles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.14;
        const dist = 75 + (i % 5) * 28;
        return {
          id: i,
          tx: `${Math.cos(angle) * dist}px`,
          ty: `${Math.sin(angle) * dist - 22}px`,
          size: 4 + (i % 4) * 2,
          delay: `${(i % 6) * 0.03}s`,
          color: i % 3 === 0 ? '#FFF6DC' : i % 2 === 0 ? '#E8C676' : '#C9A04C',
        };
      }),
    []
  );

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  const openEnvelope = () => {
    if (stage !== 'closed') return;
    clearTimers();

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStage('opened');
      onOpened?.();
      return;
    }

    setStage('breaking');

    timersRef.current.push(
      window.setTimeout(() => setStage('flapOpen'), 520),
      window.setTimeout(() => setStage('letterRising'), 1180),
      window.setTimeout(() => {
        setStage('opened');
        onOpened?.();
      }, 2250)
    );
  };

  const replay = () => {
    clearTimers();
    setStage('closed');
  };

  const isSealBroken = stage !== 'closed';
  const isFlapOpen = stage === 'flapOpen' || stage === 'letterRising' || stage === 'opened';
  const isLetterRising = stage === 'letterRising' || stage === 'opened';

  return (
    <div className={`envelope-stage-wrapper ${compact ? 'is-compact' : ''} stage-${stage}`}>
      {/* Subtle ambient glow behind envelope */}
      <div className={`envelope-halo ${isFlapOpen ? 'glow-up' : ''}`} aria-hidden="true" />

      {/* Top recipient greeting above envelope when closed */}
      <div className={`envelope-intro ${isSealBroken ? 'fade-out' : ''}`}>
        <span className="eyebrow-pill">
          {meta.badge} {meta.emoji}
        </span>
        <p className="envelope-intro-note">
          {senderName
            ? `A private letter sealed by ${senderName}`
            : 'A private letter sealed just for you'}
        </p>
      </div>

      {/* The interactive 3D envelope assembly */}
      <div
        className={`envelope-scene ${stage === 'closed' ? 'is-interactive' : ''}`}
        role={stage === 'closed' ? 'button' : undefined}
        tabIndex={stage === 'closed' ? 0 : -1}
        aria-label={
          stage === 'closed'
            ? `Envelope for ${receiverName}. Tap to open.`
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
          {/* Back inner wall + metallic champagne foil liner */}
          <div className="envelope-back">
            <div className="envelope-foil-liner" aria-hidden="true" />
          </div>

          {/* Rising personalized letter card peeking & sliding out */}
          <div className={`envelope-letter ${isLetterRising ? 'is-rising' : ''}`}>
            <div className="letter-inner">
              <CornerFlourish occasion={occasion} position="top-left" className="mini" />
              <CornerFlourish occasion={occasion} position="top-right" className="mini" />
              <img
                src={BRAND.assets.emblem}
                alt="Aeora"
                className="letter-emblem"
              />
              <p className="letter-tag">{meta.cardHeaderTag}</p>
              <h3 className="letter-heading">
                {meta.greetingPrefix} {receiverName} {meta.emoji}
              </h3>
              <p className="letter-preview-text">
                {message.length > 125 ? `${message.slice(0, 122).trim()}…` : message}
              </p>
              <p className="letter-signoff">
                {senderName ? `With love, ${senderName}` : 'With love'}
              </p>
            </div>
          </div>

          {/* Front pocket folds (left, right, bottom) */}
          <div className="envelope-pocket-left" aria-hidden="true" />
          <div className="envelope-pocket-right" aria-hidden="true" />
          <div className="envelope-pocket-bottom" aria-hidden="true">
            <div className="envelope-pocket-foil-edge" />
          </div>

          {/* Decorative gold corners & subtle edition postage stamp on front */}
          <div className={`envelope-front-details ${isFlapOpen ? 'dimmed' : ''}`} aria-hidden="true">
            <div className="envelope-inner-frame" />
            <div className="envelope-postage">
              <span>{isChristmas ? 'NOEL' : '2027'}</span>
              <img src={BRAND.assets.butterflyGold} alt="" />
            </div>
            <div className="envelope-address">
              <span className="address-label">{COPY.envelope.forPrefix}</span>
              <span className="address-name">{receiverName}</span>
            </div>
          </div>

          {/* Top 3D hinged flap */}
          <div className={`envelope-flap-wrap ${isFlapOpen ? 'is-open' : ''}`}>
            <div className="envelope-flap-front">
              <div className="flap-gold-trim" />
            </div>
            <div className="envelope-flap-back" aria-hidden="true">
              <div className="flap-liner-pattern" />
            </div>
          </div>

          {/* Sculptural wax seal with Aeora gold butterfly */}
          <div className={`wax-seal-wrap ${isSealBroken ? 'is-broken' : ''}`}>
            <div className="wax-seal-pulse" aria-hidden="true" />
            <div className="wax-seal">
              <div className="wax-seal-rim" />
              <img
                src={BRAND.assets.butterflyGold}
                alt="Aeora wax seal"
                className="wax-seal-logo"
              />
            </div>
            {/* Sparkle burst on click */}
            {stage === 'breaking' && (
              <div className="seal-burst" aria-hidden="true">
                {burstParticles.map((pt) => (
                  <span
                    key={pt.id}
                    className="burst-spark"
                    style={{
                      '--tx': pt.tx,
                      '--ty': pt.ty,
                      width: `${pt.size}px`,
                      height: `${pt.size}px`,
                      backgroundColor: pt.color,
                      animationDelay: pt.delay,
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tap to open prompt */}
      <div className={`envelope-cta-hint ${isSealBroken ? 'fade-out' : ''}`}>
        <button type="button" className="tap-open-btn" onClick={openEnvelope}>
          <span className="tap-dot" />
          <span>{COPY.envelope.tapInstruction}</span>
          <span className="tap-dot" />
        </button>
      </div>

      {showReplayHint && stage === 'opened' && (
        <button type="button" className="replay-btn" onClick={replay}>
          <RotateCcw size={14} />
          <span>Replay envelope</span>
        </button>
      )}
    </div>
  );
}
