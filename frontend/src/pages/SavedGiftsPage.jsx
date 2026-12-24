import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Plus, Trash2 } from 'lucide-react';
import { BRAND, getOccasionMeta } from '../config/brand.js';
import { getSavedGifts, removeSavedGift } from '../lib/savedGifts.js';
import Navbar from '../components/Navbar.jsx';
import AmbientEffects from '../components/AmbientEffects.jsx';
import { TopFestiveGarland } from '../components/FestiveDecor.jsx';

export default function SavedGiftsPage() {
  const [items, setItems] = useState(() => getSavedGifts());

  const handleRemove = (id) => {
    setItems(removeSavedGift(id));
  };

  return (
    <div className="app-shell theme-christmas">
      <AmbientEffects occasion="christmas" />
      <TopFestiveGarland occasion="christmas" />
      <Navbar />

      <main className="saved-page">
        <section className="share-hero">
          <div className="sealed-check-emblem">
            <Bookmark size={22} />
          </div>
          <h1 className="hero-title">Saved Hugs</h1>
          <p className="hero-subtitle">
            Stored privately on this device only. Open them whenever you feel ready.
          </p>
        </section>

        {items.length === 0 ? (
          <div className="state-panel">
            <p>You haven’t saved any envelopes on this device yet.</p>
            <Link to="/" className="btn-primary-gold">
              <Plus size={16} />
              <span>Send a Hug in an Envelope</span>
            </Link>
          </div>
        ) : (
          <div className="saved-grid">
            {items.map((item) => {
              const meta = getOccasionMeta(item.occasion);
              return (
                <article key={item.id} className="saved-card">
                  <div className="saved-card-top">
                    <span className="eyebrow-pill">
                      {meta.badge} {meta.emoji}
                    </span>
                    <button
                      type="button"
                      className="icon-ghost-btn"
                      onClick={() => handleRemove(item.id)}
                      aria-label={`Remove saved gift for ${item.receiverName}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <h3>For {item.receiverName}</h3>
                  <p className="saved-from">
                    {item.senderName ? `From ${item.senderName}` : 'From someone who cares'}
                  </p>
                  {item.giftCode && (
                    <code className="saved-code">{item.giftCode}</code>
                  )}
                  <Link to={`/g/${item.id}`} className="btn-secondary-glass full-width">
                    <span>Open envelope</span>
                    <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <footer className="site-footer">
        <img src={BRAND.assets.logoFullLight} alt="Aeora" className="footer-logo" />
        <p className="footer-tagline">
          {BRAND.campaignName} · {BRAND.campaignTagline}
        </p>
      </footer>
    </div>
  );
}
