import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Sparkles, TreePine } from 'lucide-react';
import { BRAND, OCCASIONS } from '../config/brand.js';
import { getSavedGifts } from '../lib/savedGifts.js';

export default function Navbar({ occasion, onOccasionChange, showThemeSwitch = false }) {
  const location = useLocation();
  const savedCount = getSavedGifts().length;

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand-lockup" aria-label="Aeora — Hug in an Envelope home">
          <div className="brand-emblem-wrap">
            <img
              src={BRAND.assets.emblem}
              alt="Aeora"
              className="brand-emblem"
            />
          </div>
          <div className="brand-text">
            <span className="brand-name">{BRAND.name}</span>
            <span className="brand-sub">{BRAND.campaignTagline}</span>
          </div>
        </Link>

        <div className="header-actions">
          {showThemeSwitch && onOccasionChange && (
            <div className="theme-pill-switch" role="tablist" aria-label="Choose festive theme">
              {OCCASIONS.map((item) => {
                const active = occasion === item.id;
                const Icon = item.id === 'christmas' ? TreePine : Sparkles;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`theme-pill-btn ${active ? 'active' : ''}`}
                    onClick={() => onOccasionChange(item.id)}
                  >
                    <Icon size={14} strokeWidth={1.8} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {savedCount > 0 && location.pathname !== '/saved' && (
            <Link to="/saved" className="saved-nav-link">
              <Bookmark size={14} strokeWidth={1.8} />
              <span>Saved ({savedCount})</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
