import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Gift, Heart, Pause, Play, RotateCcw, Share2 } from 'lucide-react';
import { BRAND, getOccasionMeta } from '../config/brand.js';
import { api } from '../lib/api.js';
import { isGiftSaved, saveGiftLocally } from '../lib/savedGifts.js';
import Navbar from '../components/Navbar.jsx';
import AmbientEffects from '../components/AmbientEffects.jsx';
import { FestiveSideBackdrop, TopFestiveGarland } from '../components/FestiveDecor.jsx';
import EnvelopeExperience from '../components/EnvelopeExperience.jsx';
import GreetingCard from '../components/GreetingCard.jsx';
import ScratchCard from '../components/ScratchCard.jsx';
import SharePanel from '../components/SharePanel.jsx';

export default function GiftViewPage() {
  const { id } = useParams();

  const [gift, setGift] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [saved, setSaved] = useState(false);
  const [showShareDrawer, setShowShareDrawer] = useState(false);
  const [ambiencePaused, setAmbiencePaused] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(null);

    api
      .getGift(id)
      .then((res) => {
        if (!active) return;
        setGift(res.gift);
        setSaved(isGiftSaved(res.gift.id));
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err.message || 'We could not find this envelope.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleReveal = async () => {
    if (!gift) return;
    setActionBusy(true);
    setActionError(null);
    try {
      const res = await api.revealGift(gift.id);
      setGift(res.gift);
    } catch (err) {
      if (err.data?.gift) setGift(err.data.gift);
      setActionError(err.message || 'Could not reveal your gift code right now.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleClaim = async () => {
    if (!gift) return;
    setActionBusy(true);
    setActionError(null);
    try {
      const res = await api.claimGift(gift.id);
      setGift(res.gift);
      if (saved) saveGiftLocally(res.gift);
    } catch (err) {
      if (err.data?.gift) {
        setGift(err.data.gift);
      }
      setActionError(err.message || 'Could not claim your gift right now.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleSave = () => {
    if (!gift) return;
    saveGiftLocally(gift);
    setSaved(true);
  };

  const occasion = gift?.occasion || 'christmas';
  const meta = getOccasionMeta(occasion);

  return (
    <div className={`app-shell ${meta.themeClass}`}>
      <AmbientEffects occasion={occasion} paused={ambiencePaused} />
      <TopFestiveGarland occasion={occasion} />
      <FestiveSideBackdrop occasion={occasion} />
      <Navbar occasion={occasion} />

      <main className="gift-view-page">
        {loading ? (
          <div className="state-panel">
            <div className="loading-orb" />
            <p>Unsealing your envelope…</p>
          </div>
        ) : loadError || !gift ? (
          <div className="state-panel">
            <div className="sealed-check-emblem">
              <img src={BRAND.assets.butterflyGold} alt="Aeora" />
            </div>
            <h2>Envelope not found</h2>
            <p>{loadError || 'This gift link may be mistyped or no longer exists.'}</p>
            <Link to="/" className="btn-primary-gold">
              <Gift size={16} />
              <span>Send a Hug in an Envelope</span>
            </Link>
          </div>
        ) : !envelopeOpened ? (
          <section className="envelope-centerpiece-section">
            <EnvelopeExperience
              occasion={gift.occasion}
              receiverName={gift.receiverName}
              senderName={gift.senderName}
              message={gift.message}
              onOpened={() => setEnvelopeOpened(true)}
            />
          </section>
        ) : (
          <section className="unfolded-letter-section">
            <div className="letter-top-actions">
              <button
                type="button"
                className="replay-pill-btn"
                onClick={() => setEnvelopeOpened(false)}
              >
                <RotateCcw size={14} />
                <span>Replay envelope</span>
              </button>
              <button
                type="button"
                className="replay-pill-btn"
                onClick={() => setShowShareDrawer((prev) => !prev)}
              >
                <Share2 size={14} />
                <span>{showShareDrawer ? 'Hide Story & Download' : 'Save / Share Story'}</span>
              </button>
            </div>

            <div className="letter-unfold-anim">
              <GreetingCard
                occasion={gift.occasion}
                receiverName={gift.receiverName}
                senderName={gift.senderName}
                message={gift.message}
              >
                <ScratchCard
                  occasion={gift.occasion}
                  giftStatus={gift.status}
                  giftCode={gift.giftCode}
                  isRevealed={gift.isRevealed}
                  isSaved={saved}
                  busy={actionBusy}
                  error={actionError}
                  mainSiteUrl={gift.mainSiteUrl}
                  onReveal={handleReveal}
                  onClaim={handleClaim}
                  onSave={handleSave}
                />
              </GreetingCard>
            </div>

            {showShareDrawer && (
              <div className="recipient-share-drawer">
                <h3 className="drawer-title">Keep it close or share the moment</h3>
                <SharePanel
                  gift={{
                    ...gift,
                    shareUrl: `${window.location.origin}/g/${gift.id}`,
                  }}
                  mode="recipient"
                  giftCode={gift.giftCode}
                />
              </div>
            )}

            <div className="pass-it-on-box">
              <Heart size={18} strokeWidth={1.6} />
              <div>
                <p className="pass-title">Want to send a little calm to someone else?</p>
                <p className="pass-sub">Create your own Christmas or New Year envelope in under a minute.</p>
              </div>
              <Link to="/" className="btn-secondary-glass">
                Send a hug
              </Link>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <img src={BRAND.assets.logoFullLight} alt="Aeora" className="footer-logo" />
        <p className="footer-tagline">
          {BRAND.campaignName} · {BRAND.campaignTagline}
        </p>
        <p className="footer-privacy">
          Nobody is told whether you open, save, or use this gift.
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
