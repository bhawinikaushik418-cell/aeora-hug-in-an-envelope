import { useState, useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  BRAND,
  COPY,
  OCCASIONS,
  RELATIONSHIPS,
  getOccasionMeta,
  getRelationshipMeta,
} from '../config/brand.js';
import { api } from '../lib/api.js';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import AmbientEffects from '../components/AmbientEffects.jsx';
import { FestiveSideBackdrop, TopFestiveGarland } from '../components/FestiveDecor.jsx';
import GreetingCard from '../components/GreetingCard.jsx';
import EnvelopeExperience from '../components/EnvelopeExperience.jsx';

export default function CreateGiftPage() {
  const navigate = useNavigate();
  const studioRef = useRef(null);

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
  const displayReceiver = receiverName.trim() || 'Someone special';
  const displaySender = senderName.trim() || null;

  const scrollToStudio = () => {
    studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

  const handleOccasionChange = (next) => {
    setOccasion(next);
  };

  return (
    <div className={`app-shell ${meta.themeClass}`}>
      <AmbientEffects occasion={occasion} />
      <TopFestiveGarland occasion={occasion} />
      <FestiveSideBackdrop occasion={occasion} />
      <Navbar
        occasion={occasion}
        onOccasionChange={handleOccasionChange}
        showThemeSwitch
      />

      <main className="create-page">
        {/* Clean editorial hero — single envelope lives inside the Live Preview below */}
        <section className="opening-screen is-compact-hero" aria-label="Intro">
          <div className="hero-copy">
            <h1 className="hero-title">{COPY.create.heading}</h1>
            <p className="hero-subtitle">{COPY.create.subtitle}</p>
          </div>
        </section>

        {/* 2. Studio section below: form on the left, live preview on the right */}
        <section className="studio-section" ref={studioRef} id="create">
          <div className="studio-heading-row">
            <h2 className="section-heading">Write your letter</h2>
            <p className="section-lead">
              Every word can be edited. Your sender name is completely optional.
            </p>
          </div>

          <div className="studio-grid">
            {/* Left: Form */}
            <form className="studio-form-card" onSubmit={handleSeal} noValidate>
              <div className="form-card-inner">
                <div className="form-group">
                  <span className="form-label">Occasion</span>
                  <div className="occasion-grid" role="radiogroup" aria-label="Choose occasion">
                    {OCCASIONS.map((item) => {
                      const active = occasion === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`occasion-tile ${active ? 'is-active' : ''}`}
                          onClick={() => setOccasion(item.id)}
                        >
                          <span className="occasion-title">{item.label}</span>
                          <span className="occasion-desc">{item.envelopeAccent}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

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

                <div className="form-group">
                  <div className="label-row">
                    <label htmlFor="giftMessage" className="form-label">
                      {COPY.create.messageLabel}
                    </label>
                    <button
                      type="button"
                      className="text-link-btn inline-link"
                      onClick={handleResetMessage}
                    >
                      <RotateCcw size={12} aria-hidden="true" />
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
                      className="text-link-btn inline-link muted"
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

                <div className="form-submit-row">
                  <button type="submit" className="btn-primary btn-lg full-width">
                    {COPY.create.sealButton}
                  </button>
                  <p className="form-privacy-caption">
                    Completely private. We never notify you if or when they open or redeem it.
                  </p>
                </div>
              </div>
            </form>

            {/* Right: Live preview */}
            <div className="studio-preview-col">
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
                    Greeting card
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'envelope'}
                    className={previewMode === 'envelope' ? 'active' : ''}
                    onClick={() => setPreviewMode('envelope')}
                  >
                    Envelope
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
                    <div className="preview-gift-teaser" aria-hidden="true">
                      <span className="preview-gift-title">Scratch for your gift</span>
                      <span className="preview-gift-sub">Unique code generated when sealed</span>
                    </div>
                    <p className="preview-fine-note">{COPY.scratch.supportingNotice}</p>
                  </GreetingCard>
                ) : (
                  <div className="preview-envelope-box">
                    <EnvelopeExperience
                      key={`preview-${occasion}`}
                      occasion={occasion}
                      receiverName={displayReceiver}
                      senderName={displaySender}
                      message={message}
                      buttonLabel="Open envelope"
                      compact
                      stayOpen
                      showReplayHint
                      showIntro={false}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Sealing confirmation modal */}
      {isSealedModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sealed-modal-title"
        >
          <div className="sealed-modal">
            <div className="sealed-wax-badge" aria-hidden="true">
              <img src={BRAND.assets.butterflyGold} alt="" />
            </div>

            <h2 id="sealed-modal-title" className="sealed-modal-title">
              Sealed for {displayReceiver}
            </h2>
            <p className="sealed-modal-copy">
              Your note is tucked inside a handmade envelope with the Aeora wax seal.
              {displaySender
                ? ` Signed “With love, ${displaySender}.”`
                : ' Signed “With love.”'}
            </p>

            <div className="sealed-modal-actions">
              <button
                type="button"
                className="btn-primary btn-lg full-width"
                onClick={handleSendHug}
                disabled={submitting}
              >
                {submitting ? 'Creating your private link…' : COPY.create.nextButton}
              </button>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => setIsSealedModal(false)}
                disabled={submitting}
              >
                Go back and edit note
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <p className="footer-note">
          Mind the Gift — a private digital letter from Aeora.
        </p>
      </footer>
    </div>
  );
}
