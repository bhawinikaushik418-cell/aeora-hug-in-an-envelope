import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Eye, Plus, Sparkles } from 'lucide-react';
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
      <AmbientEffects occasion={occasion} />
      <TopFestiveGarland occasion={occasion} />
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
            <Link to="/" className="btn-primary">
              Create a new hug
            </Link>
          </div>
        ) : (
          <>
            <section className="share-hero">
              <h1 className="hero-title">{COPY.share.heading}</h1>
              <p className="hero-subtitle">{COPY.share.subheading}</p>

              <div className="share-hero-actions">
                <button
                  type="button"
                  className="btn-outline-light"
                  onClick={() => setShowEnvelopePreview((prev) => !prev)}
                >
                  {showEnvelopePreview
                    ? 'Hide envelope preview'
                    : 'Preview envelope'}
                </button>
                <Link to="/" className="text-link-btn light">
                  Send another hug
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
                  buttonLabel="Open envelope"
                  compact
                  stayOpen
                  showReplayHint
                  showIntro={false}
                />
              </section>
            )}

            <SharePanel gift={gift} mode="sender" />
          </>
        )}
      </main>

      <footer className="site-footer">
        <p className="footer-note">Mind the Gift — a private digital letter from Aeora.</p>
      </footer>
    </div>
  );
}
