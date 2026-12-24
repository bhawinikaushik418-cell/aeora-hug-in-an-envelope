import { useRef } from 'react';
import { BRAND, getOccasionMeta } from '../config/brand.js';
import { CardTopCrest, CornerFlourish, OrnamentalDivider } from './FestiveDecor.jsx';

/**
 * Heavyweight cotton stationery greeting card with subtle cursor-reactive
 * 3D tilt and specular champagne-foil light sheen (respects reduced motion).
 */
export default function GreetingCard({
  occasion = 'christmas',
  receiverName = 'Friend',
  senderName = null,
  message = '',
  children,
  className = '',
  isPreview = false,
}) {
  const cardRef = useRef(null);
  const meta = getOccasionMeta(occasion);
  const isChristmas = occasion === 'christmas';

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    el.style.setProperty('--tilt-y', `${((px - 0.5) * 4.5).toFixed(2)}deg`);
    el.style.setProperty('--tilt-x', `${((0.5 - py) * 3.5).toFixed(2)}deg`);
    el.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--sheen-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--sheen-opacity', '0');
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`greeting-card ${isChristmas ? 'card-christmas' : 'card-new-year'} ${
        isPreview ? 'is-preview' : ''
      } ${className}`}
    >
      <div className="card-paper-grain" aria-hidden="true" />
      <div className="card-foil-sheen" aria-hidden="true" />
      <div className="card-foil-border-outer" aria-hidden="true" />
      <div className="card-foil-border-inner" aria-hidden="true" />

      <CornerFlourish occasion={occasion} position="top-left" />
      <CornerFlourish occasion={occasion} position="top-right" />
      <CornerFlourish occasion={occasion} position="bottom-left" />
      <CornerFlourish occasion={occasion} position="bottom-right" />

      <img
        src={BRAND.assets.butterfly}
        alt=""
        className="card-watermark"
        aria-hidden="true"
      />

      <div className="card-content">
        <CardTopCrest occasion={occasion} />

        <div className="card-header">
          <div className="card-brand-row">
            <img src={BRAND.assets.emblem} alt="Aeora" className="card-logo" />
            <span className="card-brand-name">{BRAND.name}</span>
          </div>
          <span className="card-edition-tag">{meta.cardHeaderTag}</span>
        </div>

        <OrnamentalDivider occasion={occasion} className="card-divider" />

        <h2 className="card-greeting">
          <span className="card-greeting-prefix">{meta.greetingPrefix}</span>
          <span className="card-receiver-name">{receiverName || 'Someone Special'}</span>
        </h2>

        <div className="card-message">
          {message
            ? message.split('\n').map((para, idx) => (
                <p key={idx}>{para || '\u00A0'}</p>
              ))
            : null}
        </div>

        <p className="card-signoff">
          {senderName && senderName.trim()
            ? `With love, ${senderName.trim()}`
            : 'With love'}
        </p>

        {children}

        <footer className="card-footer">
          <span>{BRAND.campaignName}</span>
          <span aria-hidden="true">·</span>
          <span>{BRAND.campaignTagline}</span>
        </footer>
      </div>
    </article>
  );
}
