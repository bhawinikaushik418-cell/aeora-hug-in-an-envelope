import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Eye,
  Lock,
  Mail,
  RotateCcw,
  Sparkles,
  TreePine,
} from 'lucide-react';
import {
  BRAND,
  COPY,
  OCCASIONS,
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

export default function CreateGiftPage() {
  const navigate = useNavigate();

  const [occasion, setOccasion] = useState('christmas');
  const [receiverName, setReceiverName] = useState('');
  const [relationship, setRelationship] = useState('friend');
  const [message, setMessage] = useState(RELATIONSHIPS[0].defaultMessage);
  const [messageEdited, setMessageEdited] = useState(false);
  const [senderName, setSenderName] = useState('');

  const [previewMode, setPreviewMode] = useState('card'); // 'card' | 'envelope'
  const [isSealedModal, setIsSealedModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const meta = getOccasionMeta(occasion);
  const relMeta = getRelationshipMeta(relationship);
  const displayReceiver = receiverName.trim() || 'Someone Special';
  const displaySender = senderName.trim() || null;

  const handleRelationshipSelect = (newRelId) => {
    setRelationship(newRelId);
    const nextRel = getRelationshipMeta(newRelId);
    // Automatically populate suggested message if the user hasn't customized it,
    // or if the current note is empty or matches another default suggestion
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
      setError("Please enter who this hug is for.");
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
    setIsSealedModal(true);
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

      // Pass full draft in navigation state so Share page renders instantly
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
      setIsSealedModal(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`app-shell ${meta.themeClass}`}>
      <AmbientEffects occasion={occasion} />
      <TopFestiveGarland occasion={occasion} />
      <FestiveSideBackdrop occasion={occasion} />
      <Navbar
        occasion={occasion}
        onOccasionChange={setOccasion}
        showThemeSwitch
      />

      <main className="create-page">
        {/* Centered Editorial Hero */}
        <section className="create-hero">
          <div className="season-ribbon">
            <span className="ribbon-star">✦</span>
            <span>{occasion === 'christmas' ? 'Christmas Edition · 2026' : 'Happy New Year · 2027'}</span>
            <span className="ribbon-star">✦</span>
          </div>
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            <span>{BRAND.campaignName}</span>
            <span className="eyebrow-sep">·</span>
            <span>{BRAND.campaignTagline}</span>
            <span className="eyebrow-dot" />
          </div>
          <h1 className="hero-title">{COPY.create.heading}</h1>
          <p className="hero-subtitle">{COPY.create.subtitle}</p>
        </section>

        {/* Main Studio Grid: Form + Live Festive Preview */}
        <section className="studio-grid">
          {/* Left: Personalisation Form */}
          <form className="studio-form-card" onSubmit={handleSeal} noValidate>
            <div className="form-card-inner">
              {/* Occasion Picker */}
              <div className="form-group">
                <span className="form-label">Occasion</span>
                <div className="occasion-grid" role="radiogroup" aria-label="Choose occasion">
                  {OCCASIONS.map((item) => {
                    const active = occasion === item.id;
                    const Icon = item.id === 'christmas' ? TreePine : Sparkles;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`occasion-tile ${active ? 'is-active' : ''}`}
                        onClick={() => setOccasion(item.id)}
                      >
                        <div className="occasion-tile-top">
                          <Icon size={18} strokeWidth={1.7} />
                          <span className="occasion-emoji">{item.emoji}</span>
                        </div>
                        <span className="occasion-title">{item.label}</span>
                        <span className="occasion-desc">{item.envelopeAccent}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Recipient Name */}
              <div className="form-group">
                <label htmlFor="receiverName" className="form-label">
                  {COPY.create.receiverLabel}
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

              {/* Relationship Pills */}
              <div className="form-group">
                <span className="form-label">{COPY.create.relationshipLabel}</span>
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

              {/* Editable Message */}
              <div className="form-group">
                <div className="label-row">
                  <label htmlFor="giftMessage" className="form-label">
                    {COPY.create.messageLabel}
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
                  rows={5}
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

              {/* Optional Sender Name */}
              <div className="form-group">
                <label htmlFor="senderName" className="form-label">
                  {COPY.create.senderLabel}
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

              {/* Primary Action: Seal it 🦋 */}
              <div className="form-submit-row">
                <button type="submit" className="btn-primary-gold btn-lg full-width">
                  <span>{COPY.create.sealButton}</span>
                </button>
                <p className="form-privacy-caption">
                  <Lock size={12} />
                  <span>
                    Completely private — we never notify you if or when they open or redeem it.
                  </span>
                </p>
              </div>
            </div>
          </form>

          {/* Right: Live Festive Stationery & Envelope Preview */}
          <div className="studio-preview-col">
            <div className="preview-toolbar">
              <span className="preview-label">
                <Eye size={14} />
                <span>Live preview</span>
              </span>
              <div className="preview-toggle">
                <button
                  type="button"
                  className={previewMode === 'card' ? 'active' : ''}
                  onClick={() => setPreviewMode('card')}
                >
                  <Sparkles size={13} />
                  <span>Greeting Card</span>
                </button>
                <button
                  type="button"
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
                  occasion={occasion}
                  receiverName={displayReceiver}
                  senderName={displaySender}
                  message={message}
                  isPreview
                >
                  {/* Tasteful foil preview of the scratch gift strip */}
                  <div className="preview-foil-teaser" aria-hidden="true">
                    <span className="preview-foil-title">Scratch for your gift</span>
                    <span className="preview-foil-sub">✦ &nbsp; UNIQUE CODE GENERATED ON SEAL &nbsp; ✦</span>
                  </div>
                  <p className="preview-fine-note">{COPY.scratch.supportingNotice}</p>
                </GreetingCard>
              ) : (
                <div className="preview-envelope-box">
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

      {/* Sealing Ceremony Modal — shown after clicking "Seal it 🦋" */}
      {isSealedModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sealed-modal-title"
        >
          <div className="sealed-modal">
            <CornerFlourish occasion={occasion} position="top-left" className="modal-corner" />
            <CornerFlourish occasion={occasion} position="top-right" className="modal-corner" />

            <div className="sealed-wax-badge">
              <img src={BRAND.assets.butterflyGold} alt="Aeora seal" />
            </div>

            <span className="eyebrow-pill">
              {meta.badge} {meta.emoji}
            </span>

            <h2 id="sealed-modal-title" className="sealed-modal-title">
              Sealed with care for {displayReceiver}
            </h2>
            <p className="sealed-modal-copy">
              Your private note is tucked safely inside its {occasion === 'christmas' ? 'burgundy & gold' : 'midnight & starlight'} envelope, stamped with Aeora’s butterfly seal.
              {displaySender ? ` Signed “With love, ${displaySender}.”` : ' Signed softly “With love.”'}
            </p>

            {/* Miniature sealed envelope summary card */}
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
              >
                <span>{submitting ? 'Creating your private link…' : COPY.create.nextButton}</span>
                {!submitting && <ArrowRight size={17} />}
              </button>
              <button
                type="button"
                className="btn-text-ivory"
                onClick={() => setIsSealedModal(false)}
                disabled={submitting}
              >
                Go back & edit note
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <img src={BRAND.assets.logoFullLight} alt="Aeora" className="footer-logo" />
        <p className="footer-tagline">
          {BRAND.campaignName} · {BRAND.campaignTagline}
        </p>
        <p className="footer-privacy">
          An independent Aeora gifting experience. Gifts are strictly private and encrypted by unique link.
        </p>
      </footer>
    </div>
  );
}
