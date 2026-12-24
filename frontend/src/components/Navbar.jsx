import { Link, useLocation } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { BRAND, OCCASIONS } from '../config/brand.js';
import { getSavedGifts } from '../lib/savedGifts.js';

export default function Navbar({ occasion = 'christmas', onOccasionChange, showThemeSwitch = false }) {
  const location = useLocation();
  const savedCount = getSavedGifts().length;
  const activeIndex = Math.max(0, OCCASIONS.findIndex((o) => o.id === occasion));

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand-lockup" aria-label="Aeora — Hug in an Envelope home">
          <div className="brand-emblem-wrap">
            <img
              src={BRAND.assets.emblem}
              alt=""
              className="brand-emblem"
            />
          </div>
          <div className="brand-text">
            <span className="brand-name">{BRAND.name}</span>
            <span className="brand-sub">{BRAND.campaignTagline}</span>
          </div>
        </Link>

        {showThemeSwitch && onOccasionChange ? (
          <div className="theme-pill-switch" role="tablist" aria-label="Choose festive theme">
            <span
              className={`theme-pill-indicator ${activeIndex === 1 ? 'is-second' : ''}`}
              aria-hidden="true"
            />
            {OCCASIONS.map((item) => {
              const active = occasion === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`theme-pill-btn ${active ? 'active' : ''}`}
                  onClick={() => onOccasionChange(item.id)}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <span aria-hidden="true" />
        )}

        <div className="header-actions">
          {savedCount > 0 && location.pathname !== '/saved' && (
            <Link to="/saved" className="saved-nav-link">
              <Bookmark size={14} strokeWidth={1.7} />
              <span>Saved ({savedCount})</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
