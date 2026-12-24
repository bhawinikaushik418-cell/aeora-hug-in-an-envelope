import { BRAND, getOccasionMeta } from '../config/brand.js';
import { CardTopCrest, CornerFlourish, OrnamentalDivider } from './FestiveDecor.jsx';

/**
 * Distinct luxury Christmas & New Year cotton stationery greeting card.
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
  const meta = getOccasionMeta(occasion);
  const isChristmas = occasion === 'christmas';

  return (
    <article
      className={`greeting-card ${isChristmas ? 'card-christmas' : 'card-new-year'} ${
        isPreview ? 'is-preview' : ''
      } ${className}`}
    >
      {/* Subtle cotton paper grain & inner foil borders */}
      <div className="card-paper-grain" aria-hidden="true" />
      <div className="card-foil-border-outer" aria-hidden="true" />
      <div className="card-foil-border-inner" aria-hidden="true" />

      {/* Festive engraved corner flourishes */}
      <CornerFlourish occasion={occasion} position="top-left" />
      <CornerFlourish occasion={occasion} position="top-right" />
      <CornerFlourish occasion={occasion} position="bottom-left" />
      <CornerFlourish occasion={occasion} position="bottom-right" />

      {/* Subtle watermark butterfly behind message */}
      <img
        src={BRAND.assets.butterfly}
        alt=""
        className="card-watermark"
        aria-hidden="true"
      />

      <div className="card-content">
        {/* Bespoke festive crest (pine & crimson bow / Art Deco sunburst) */}
        <CardTopCrest occasion={occasion} />

        {/* Card header with Aeora logo */}
        <div className="card-header">
          <div className="card-brand-row">
            <img src={BRAND.assets.emblem} alt="Aeora" className="card-logo" />
            <span className="card-brand-name">{BRAND.name}</span>
          </div>
          <span className="card-edition-tag">{meta.cardHeaderTag}</span>
        </div>

        <OrnamentalDivider occasion={occasion} className="card-divider" />

        {/* Main personalized festive greeting */}
        <h2 className="card-greeting">
          {meta.greetingPrefix}{' '}
          <span className="card-receiver-name">{receiverName || 'Someone Special'}</span>{' '}
          <span className="card-emoji" aria-hidden="true">
            {meta.emoji}
          </span>
        </h2>

        {/* Personal message */}
        <div className="card-message">
          {message
            ? message.split('\n').map((para, idx) => (
                <p key={idx}>{para || '\u00A0'}</p>
              ))
            : null}
        </div>

        {/* Sign-off: omits name cleanly when empty */}
        <p className="card-signoff">
          {senderName && senderName.trim()
            ? `With love, ${senderName.trim()}`
            : 'With love'}
        </p>

        {/* Optional slot for scratch-to-reveal gift or preview teaser */}
        {children}

        {/* Card footer */}
        <footer className="card-footer">
          <span>{BRAND.campaignName}</span>
          <span className="dot" aria-hidden="true">•</span>
          <span>{BRAND.campaignTagline}</span>
        </footer>
      </div>
    </article>
  );
}
