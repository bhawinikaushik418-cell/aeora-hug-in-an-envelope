import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Lock,
  Mail,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BRAND,
  COPY,
  RELATIONSHIPS,
  getOccasionMeta,
  getRelationshipMeta,
} from '../config/brand.js';
import { api } from '../lib/api.js';
import Navbar from '../components/Navbar.jsx';
import AmbientEffects from '../components/AmbientEffects.jsx';
import { CornerFlourish, FestiveSideBackdrop, TopFestiveGarland } from '../components/FestiveDecor.jsx';
import GreetingCard from '../components/GreetingCard.jsx';
import EnvelopeExperience from '../components/EnvelopeExperience.jsx';

function getCountdownTo2027() {
  const target = new Date('2027-01-01T00:00:00').getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    done: diff === 0,
  };
}

export default function CreateGiftPage() {
  const navigate = useNavigate();
  const dialogRef = useRef(null);

  const [occasion, setOccasion] = useState('christmas');
  const [receiverName, setReceiverName] = useState('');
  const [relationship, setRelationship] = useState('friend');
  const [message, setMessage] = useState(RELATIONSHIPS[0].defaultMessage);
  const [messageEdited, setMessageEdited] = useState(false);
  const [senderName, setSenderName] = useState('');

  const [previewMode, setPreviewMode] = useState('card'); // 'card' | 'envelope'
  const [ambiencePaused, setAmbiencePaused] = useState(false);
  const [isSealedOpen, setIsSealedOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(() => getCountdownTo2027());

  const meta = getOccasionMeta(occasion);
  const relMeta = getRelationshipMeta(relationship);
  const isChristmas = occasion === 'christmas';
  const displayReceiver = receiverName.trim() || 'Someone Special';
  const displaySender = senderName.trim() || null;

  // Live New Year 2027 countdown ticker
  useEffect(() => {
    if (occasion !== 'new_year') return undefined;
    setCountdown(getCountdownTo2027());
    const id = window.setInterval(() => setCountdown(getCountdownTo2027()), 1000);
    return () => window.clearInterval(id);
  }, [occasion]);

  // Celebratory particles radiating inside the native <dialog> on seal
  const modalSparks = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const angle = (i / 22) * Math.PI * 2;
        const dist = 62 + (i % 4) * 28;
        const colors = isChristmas
          ? ['#FFFFFF', '#F5D276', '#E63946', '#2FA877']
          : ['#FFF5D1', '#F5D276', '#FFFFFF', '#E3B24C'];
        return {
          id: i,
          tx: `${Math.cos(angle) * dist}px`,
          ty: `${Math.sin(angle) * dist - 14}px`,
          size: 3.5 + (i % 3) * 2,
          delay: `${(i % 5) * 0.03}s`,
          color: colors[i % colors.length],
        };
      }),
    [isChristmas]
  );

  // Sync native <dialog> top-layer modal state + light-dismiss fallback for Safari
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (isSealedOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isSealedOpen && dialog.open) {
      dialog.close();
    }

    const handleClose = () => {
      dialog.returnValue = '';
      setIsSealedOpen(false);
    };

    dialog.addEventListener('close', handleClose);

    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e) => { pressedOutside = isOutside(e); };
      const onUp = (e) => { if (pressedOutside && isOutside(e)) dialog.close(); };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback();
    };
  }, [isSealedOpen]);

  const handleRelationshipSelect = (newRelId) => {
    setRelationship(newRelId);
    const nextRel = getRelationshipMeta(newRelId);
    const isUsingAnyDefault = RELATIONSHIPS.some(
      (r) => r.defaultMessage.trim() === message.trim()
    );
    if (!messageEdited || !message.trim() || isUsingAnyDefault) {
      setMessage(nextRel.defaultMessage);
      setMessageEdited(false);
    }
  };

  const handleResetMessage = () => {
    setMessage(relMeta.defaultMessage);
    setMessageEdited(false);
  };

  const validateForm = () => {
    if (!receiverName.trim()) {
      setError('Please enter who this hug is for.');
      return false;
    }
    if (!message.trim()) {
      setError('Please write a short note before sealing the envelope.');
      return false;
    }
    setError(null);
    return true;
  };

  const handleSeal = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSealedOpen(true);
  };

  const handleSendHug = async () => {
    if (!validateForm() || submitting) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await api.createGift({
        occasion,
        receiverName: receiverName.trim(),
        relationship,
        message: message.trim(),
        senderName: senderName.trim() || null,
      });

      setIsSealedOpen(false);
      navigate(`/share/${res.gift.id}`, {
        state: {
          gift: {
            ...res.gift,
            relationship,
            message: message.trim(),
          },
        },
      });
    } catch (err) {
      setError(err.message || 'Could not seal your gift right now. Please try again.');
      setIsSealedOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  const pad2 = (n) => String(n).padStart(2, '0');

  return (
    <div className={`app-shell ${meta.themeClass}`}>
      <AmbientEffects occasion={occasion} paused={ambiencePaused} />
      <TopFestiveGarland occasion={occasion} />
      <FestiveSideBackdrop occasion={occasion} />
      <Navbar
        occasion={occasion}
        onOccasionChange={setOccasion}
        showThemeSwitch
      />

      <main className="create-page">
        <section className="create-hero">
          <div className="hero-eyebrow anim-enter anim-d1">
            <span className="eyebrow-line" aria-hidden="true" />
            <span>
              {BRAND.campaignName} · {isChristmas ? 'Christmas Edition 2026' : 'New Year Gala 2027'}
            </span>
            <span className="eyebrow-line" aria-hidden="true" />
          </div>

          <h1 className="hero-title anim-enter anim-d2">
            Send a Hug <em>in an Envelope</em>
          </h1>

          <p className="hero-subtitle anim-enter anim-d3">{COPY.create.subtitle}</p>

          {!isChristmas && !countdown.done && (
            <div className="countdown-strip anim-enter anim-d4" aria-label="Countdown to 2027">
              <span className="countdown-label">2027 in</span>
              <div className="countdown-units">
                <span className="cd-unit">
                  <span className="cd-num">{pad2(countdown.days)}</span>
                  <span className="cd-lbl">d</span>
                </span>
                <span className="cd-sep">·</span>
                <span className="cd-unit">
                  <span className="cd-num">{pad2(countdown.hours)}</span>
                  <span className="cd-lbl">h</span>
                </span>
                <span className="cd-sep">·</span>
                <span className="cd-unit">
                  <span className="cd-num">{pad2(countdown.minutes)}</span>
                  <span className="cd-lbl">m</span>
                </span>
                <span className="cd-sep">·</span>
                <span className="cd-unit">
                  <span className="cd-num">{pad2(countdown.seconds)}</span>
                  <span className="cd-lbl">s</span>
                </span>
              </div>
            </div>
          )}

          {!isChristmas && !ambiencePaused && (
            <p className="interactive-sky-hint anim-enter anim-d5">
              ✦ Tap the night sky to launch fireworks ✦
            </p>
          )}
        </section>

        <section className="studio-grid">
          <form className="studio-form-card anim-enter anim-d3" onSubmit={handleSeal} noValidate>
            <div className="form-group">
              <label htmlFor="receiverName" className="form-label">
                <span className="step-num">01</span>
                <span>{COPY.create.receiverLabel}</span>
              </label>
              <input
                id="receiverName"
                type="text"
                maxLength={80}
                value={receiverName}
                onChange={(e) => {
                  setReceiverName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={COPY.create.receiverPlaceholder}
                className="text-input"
                required
              />
            </div>

            <div className="form-group">
              <span className="form-label">
                <span className="step-num">02</span>
                <span>{COPY.create.relationshipLabel}</span>
              </span>
              <div className="relationship-chips" role="radiogroup" aria-label="Relationship">
                {RELATIONSHIPS.map((rel) => {
                  const active = relationship === rel.id;
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`rel-chip ${active ? 'is-active' : ''}`}
                      onClick={() => handleRelationshipSelect(rel.id)}
                    >
                      {rel.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-group">
              <div className="label-row">
                <label htmlFor="giftMessage" className="form-label">
                  <span className="step-num">03</span>
                  <span>{COPY.create.messageLabel}</span>
                </label>
                <button
                  type="button"
                  className="reset-note-btn"
                  onClick={handleResetMessage}
                  title="Restore suggested message for this relationship"
                >
                  <RotateCcw size={12} />
                  <span>Use suggestion</span>
                </button>
              </div>
              <p className="field-helper">{COPY.create.messageHelper}</p>
              <textarea
                id="giftMessage"
                rows={4}
                maxLength={COPY.create.maxMessageLength}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setMessageEdited(true);
                  if (error) setError(null);
                }}
                className="text-area"
                placeholder="Write something from the heart..."
                required
              />
              <div className="char-count-row">
                <button
                  type="button"
                  className="clear-note-btn"
                  onClick={() => {
                    setMessage('');
                    setMessageEdited(true);
                  }}
                >
                  Clear note
                </button>
                <span
                  className={`char-count ${
                    message.length > COPY.create.maxMessageLength - 40 ? 'is-near-limit' : ''
                  }`}
                >
                  {message.length} / {COPY.create.maxMessageLength}
                </span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="senderName" className="form-label">
                <span className="step-num">04</span>
                <span>{COPY.create.senderLabel}</span>
              </label>
              <input
                id="senderName"
                type="text"
                maxLength={80}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={COPY.create.senderPlaceholder}
                className="text-input"
              />
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <div className="form-submit-row">
              <button type="submit" className="btn-primary-gold btn-lg full-width">
                <span>Seal the envelope</span>
                <ArrowRight size={17} />
              </button>
              <p className="form-privacy-caption">
                <Lock size={12} />
                <span>
                  Completely private — we never notify you if or when they open or redeem it.
                </span>
              </p>
            </div>
          </form>

          <div className="studio-preview-col anim-enter anim-d4">
            <div className="preview-toolbar">
              <span className="preview-label">Live preview</span>
              <div className="preview-toggle" role="tablist" aria-label="Preview view">
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewMode === 'card'}
                  className={previewMode === 'card' ? 'active' : ''}
                  onClick={() => setPreviewMode('card')}
                >
                  <Sparkles size={13} />
                  <span>Card</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewMode === 'envelope'}
                  className={previewMode === 'envelope' ? 'active' : ''}
                  onClick={() => setPreviewMode('envelope')}
                >
                  <Mail size={13} />
                  <span>Envelope</span>
                </button>
              </div>
            </div>

            <div className="preview-stage">
              {previewMode === 'card' ? (
                <GreetingCard
                  key={`card-${occasion}`}
                  occasion={occasion}
                  receiverName={displayReceiver}
                  senderName={displaySender}
                  message={message}
                  isPreview
                >
                  <div className="preview-foil-teaser" aria-hidden="true">
                    <span className="preview-foil-title">Scratch for your gift</span>
                    <span className="preview-foil-sub">UNIQUE CODE GENERATED ON SEAL</span>
                  </div>
                  <p className="preview-fine-note">{COPY.scratch.supportingNotice}</p>
                </GreetingCard>
              ) : (
                <div className="preview-envelope-box" key={`env-${occasion}`}>
                  <EnvelopeExperience
                    occasion={occasion}
                    receiverName={displayReceiver}
                    senderName={displaySender}
                    message={message}
                    compact
                    showReplayHint
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <dialog
        ref={dialogRef}
        className="sealed-modal-dialog"
        aria-labelledby="sealed-modal-title"
        closedby="any"
      >
        <div className="sealed-modal">
          <button
            type="button"
            className="modal-close-btn"
            onClick={() => setIsSealedOpen(false)}
            disabled={submitting}
            aria-label="Close modal"
          >
            <X size={16} strokeWidth={1.7} />
          </button>
          <CornerFlourish occasion={occasion} position="top-left" className="modal-corner" />
          <CornerFlourish occasion={occasion} position="top-right" className="modal-corner" />

          {isSealedOpen && (
            <div className="modal-celebration-burst" aria-hidden="true">
              {modalSparks.map((pt) => (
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

          <div className="sealed-wax-badge">
            <img src={BRAND.assets.butterflyGold} alt="Aeora seal" />
          </div>

          <span className="eyebrow-pill">{meta.badge}</span>

          <h1 id="sealed-modal-title" className="sealed-modal-title">
            Sealed with care for {displayReceiver}
          </h1>
          <p className="sealed-modal-copy">
            Your private note is tucked safely inside its{' '}
            {isChristmas ? 'crimson velvet & emerald' : 'midnight & champagne gold'} envelope,
            stamped with Aeora’s butterfly seal.
            {displaySender ? ` Signed “With love, ${displaySender}.”` : ' Signed softly “With love.”'}
          </p>

          <div className="sealed-mini-envelope">
            <div className="mini-env-flap" />
            <div className="mini-env-seal">
              <img src={BRAND.assets.butterflyGold} alt="" />
            </div>
            <span className="mini-env-for">For {displayReceiver}</span>
          </div>

          <div className="sealed-modal-actions">
            <button
              type="button"
              className="btn-primary-gold btn-lg full-width"
              onClick={handleSendHug}
              disabled={submitting}
              autoFocus
            >
              <span>{submitting ? 'Creating your private link…' : COPY.create.nextButton}</span>
              {!submitting && <ArrowRight size={17} />}
            </button>
            <button
              type="button"
              className="btn-text-ivory"
              onClick={() => setIsSealedOpen(false)}
              disabled={submitting}
            >
              Go back & edit note
            </button>
          </div>
        </div>
      </dialog>

      <footer className="site-footer">
        <img
          src={BRAND.assets.logoFullLight}
          alt="Aeora"
          className="footer-logo"
        />
        <p className="footer-tagline">
          {BRAND.campaignName} · {BRAND.campaignTagline}
        </p>
        <p className="footer-privacy">
          An independent Aeora gifting experience. Gifts are strictly private and encrypted by unique link.
        </p>
        <button
          type="button"
          className="ambience-toggle-btn"
          onClick={() => setAmbiencePaused((prev) => !prev)}
        >
          {ambiencePaused ? <Play size={12} /> : <Pause size={12} />}
          <span>{ambiencePaused ? 'Play ambience' : 'Pause ambience'}</span>
        </button>
      </footer>
    </div>
  );
}
