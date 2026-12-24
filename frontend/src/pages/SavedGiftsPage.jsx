import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { getOccasionMeta } from '../config/brand.js';
import { getSavedGifts, removeSavedGift } from '../lib/savedGifts.js';
import Navbar from '../components/Navbar.jsx';

export default function SavedGiftsPage() {
  const [items, setItems] = useState(() => getSavedGifts());

  const handleRemove = (id) => {
    setItems(removeSavedGift(id));
  };

  return (
    <div className="app-shell theme-christmas">
      <Navbar />

      <main className="saved-page">
        <section className="share-hero">
          <h1 className="hero-title">Saved hugs</h1>
          <p className="hero-subtitle">
            Stored privately on this device only. Open them whenever you feel ready.
          </p>
        </section>

        {items.length === 0 ? (
          <div className="state-panel">
            <p>You haven’t saved any envelopes on this device yet.</p>
            <Link to="/" className="btn-primary">
              Send a Hug in an Envelope
            </Link>
          </div>
        ) : (
          <div className="saved-grid">
            {items.map((item) => {
              const meta = getOccasionMeta(item.occasion);
              return (
                <article key={item.id} className="saved-card">
                  <div className="saved-card-top">
                    <span className="saved-meta">{meta.badge}</span>
                    <button
                      type="button"
                      className="icon-ghost-btn"
                      onClick={() => handleRemove(item.id)}
                      aria-label={`Remove saved gift for ${item.receiverName}`}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                  <h3>For {item.receiverName}</h3>
                  <p className="saved-from">
                    {item.senderName ? `From ${item.senderName}` : 'From someone who cares'}
                  </p>
                  {item.giftCode && <code className="saved-code">{item.giftCode}</code>}
                  <Link to={`/g/${item.id}`} className="btn-outline-dark full-width">
                    Open envelope
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <footer className="site-footer">
        <p className="footer-note">Mind the Gift — a private digital letter from Aeora.</p>
      </footer>
    </div>
  );
}
