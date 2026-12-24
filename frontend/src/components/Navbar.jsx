import { Link, useLocation } from 'react-router-dom';
import { BRAND, OCCASIONS } from '../config/brand.js';
import { getSavedGifts } from '../lib/savedGifts.js';

export default function Navbar({ occasion, onOccasionChange, showThemeSwitch = false }) {
  const location = useLocation();
  const savedCount = getSavedGifts().length;

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand-lockup" aria-label="Aeora home">
          <img
            src={BRAND.assets.emblem}
            alt="Aeora"
            className="brand-emblem"
          />
          <span className="brand-name">Aeora</span>
        </Link>

        <nav className="header-actions" aria-label="Primary">
          {showThemeSwitch && onOccasionChange && (
            <div className="theme-switch" role="tablist" aria-label="Occasion theme">
              {OCCASIONS.map((item) => {
                const active = occasion === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`theme-switch-btn ${active ? 'active' : ''}`}
                    onClick={() => onOccasionChange(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}

          {savedCount > 0 && location.pathname !== '/saved' && (
            <Link to="/saved" className="saved-nav-link">
              Saved ({savedCount})
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
