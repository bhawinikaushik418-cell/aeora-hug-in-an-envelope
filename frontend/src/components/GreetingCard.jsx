import { getOccasionMeta } from '../config/brand.js';
import { DrawnOrnament, HollySprig, OrnamentalDivider } from './FestiveDecor.jsx';

/**
 * Handmade greeting card.
 * - Christmas: holly in two corners, thin gold frame, "Merry Christmas" in large red lettering,
 *              and a small drawn ornament (no emojis).
 * - New Year:  clean matching theme without Christmas decorations.
 */
export default function GreetingCard({
  occasion = 'christmas',
  receiverName = 'Someone special',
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
      <div className={`card-border-frame ${isChristmas ? 'is-gold' : ''}`} aria-hidden="true" />

      {/* Holly sprigs in two opposite corners (Christmas only) */}
      {isChristmas && (
        <>
          <HollySprig className="card-holly card-holly-tl" size={50} />
          <HollySprig className="card-holly card-holly-br" size={50} />
        </>
      )}

      <div className="card-content">
        {isChristmas ? (
          <div className="card-ornament-wrap">
            <DrawnOrnament size={24} />
          </div>
        ) : (
          <p className="card-edition-tag">{meta.cardHeaderTag}</p>
        )}

        <h2 className={`card-greeting ${isChristmas ? 'is-xmas-red' : ''}`}>
          {isChristmas ? 'Merry Christmas' : meta.greetingPrefix}
        </h2>
        <p className="card-receiver-line">{receiverName || 'Someone special'}</p>

        <OrnamentalDivider className="card-divider" />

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
      </div>
    </article>
  );
}
