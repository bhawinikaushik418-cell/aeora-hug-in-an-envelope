import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Eye, Pause, Play, Plus } from 'lucide-react';
import { BRAND, COPY, getOccasionMeta } from '../config/brand.js';
import { api } from '../lib/api.js';
import Navbar from '../components/Navbar.jsx';
import AmbientEffects from '../components/AmbientEffects.jsx';
import { FestiveSideBackdrop, TopFestiveGarland } from '../components/FestiveDecor.jsx';
import SharePanel from '../components/SharePanel.jsx';
import EnvelopeExperience from '../components/EnvelopeExperience.jsx';

export default function ShareGiftPage() {
  const { id } = useParams();
  const location = useLocation();
  const initialGift = location.state?.gift || null;

  const [gift, setGift] = useState(initialGift);
  const [loading, setLoading] = useState(!initialGift);
  const [error, setError] = useState(null);
  const [showEnvelopePreview, setShowEnvelopePreview] = useState(false);
  const [ambiencePaused, setAmbiencePaused] = useState(false);

  useEffect(() => {
    if (initialGift?.id === id) return;
    let active = true;
    setLoading(true);
    api
      .getShareMeta(id)
      .then((res) => {
        if (active) setGift(res.gift);
      })
      .catch((err) => {
        if (active) setError(err.message || 'We could not load this gift.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, initialGift]);

  const occasion = gift?.occasion || 'christmas';
  const meta = getOccasionMeta(occasion);

  return (
    <div className={`app-shell ${meta.themeClass}`}>
      <AmbientEffects occasion={occasion} paused={ambiencePaused} />
      <TopFestiveGarland occasion={occasion} />
      <FestiveSideBackdrop occasion={occasion} />
      <Navbar occasion={occasion} />

      <main className="share-page">
        {loading ? (
          <div className="state-panel">
            <div className="loading-orb" />
            <p>Preparing your sealed envelope…</p>
          </div>
        ) : error || !gift ? (
          <div className="state-panel">
            <h2>We couldn’t find that gift</h2>
            <p>{error || 'This link may be incomplete or no longer available.'}</p>
            <Link to="/" className="btn-primary-gold">
              <Plus size={16} />
              <span>Create a new hug</span>
            </Link>
          </div>
        ) : (
          <>
            <section className="share-hero">
              <div className="sealed-check-emblem">
                <img src={BRAND.assets.butterflyGold} alt="Aeora" />
              </div>
              <span className="eyebrow-pill">
                Sealed for {gift.receiverName} · {meta.badge}
              </span>
              <h1 className="hero-title">{COPY.share.heading}</h1>
              <p className="hero-subtitle">{COPY.share.subheading}</p>

              <div className="share-hero-actions">
                <button
                  type="button"
                  className="btn-secondary-glass"
                  onClick={() => setShowEnvelopePreview((prev) => !prev)}
                >
                  <Eye size={15} />
                  <span>
                    {showEnvelopePreview
                      ? 'Hide envelope preview'
                      : 'Preview envelope animation'}
                  </span>
                </button>
                <Link to="/" className="btn-text-ivory">
                  <ArrowLeft size={14} />
                  <span>Send another hug</span>
                </Link>
              </div>
            </section>

            {showEnvelopePreview && (
              <section className="share-preview-drawer">
                <EnvelopeExperience
                  occasion={gift.occasion}
                  receiverName={gift.receiverName}
                  senderName={gift.senderName}
                  message={gift.message || ''}
                  compact
                  showReplayHint
                />
              </section>
            )}

            <SharePanel gift={gift} mode="sender" />
          </>
        )}
      </main>

      <footer className="site-footer">
        <img src={BRAND.assets.logoFullLight} alt="Aeora" className="footer-logo" />
        <p className="footer-tagline">
          {BRAND.campaignName} · {BRAND.campaignTagline}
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
