/**
 * Real photorealistic Christmas transparent-PNG decorations (Christmas theme ONLY).
 * Zero Christmas elements are rendered on the New Year theme.
 */

export function TopFestiveGarland() {
  // Real living-room fireplace photograph owns the top garland on Christmas; New Year uses fireworks backdrop
  return null;
}

export function FestiveSideBackdrop({ occasion = 'christmas' }) {
  if (occasion === 'christmas') {
    return null;
  }

  // New Year 2027 corner medallion matching Pic 4
  return (
    <div className="ny-corner-badge" aria-hidden="true">
      <div className="ny-2027-badge">
        <span className="ny-2027-top">HAPPY</span>
        <span className="ny-2027-year">2027</span>
        <span className="ny-2027-bot">NEW YEAR</span>
      </div>
    </div>
  );
}

/**
 * Small holly sprig & red berries used in two opposite corners of the Christmas card
 * and on the envelope holly stamp.
 */
export function HollySprig({ className = '', size = 48 }) {
  return (
    <svg
      className={`holly-sprig ${className}`}
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M28 28 C 20 26, 12 18, 6 10 C 12 12, 18 10, 22 6 C 24 12, 28 18, 28 28 Z"
        fill="#1E523D"
      />
      <path
        d="M28 28 C 36 24, 44 26, 50 22 C 46 28, 46 34, 48 40 C 40 36, 34 32, 28 28 Z"
        fill="#174432"
      />
      <path d="M26 26 L10 13 M30 28 L46 25" stroke="#C9A96E" strokeWidth="0.7" opacity="0.55" />
      <circle cx="27" cy="28" r="4" fill="#9E1B32" />
      <circle cx="33" cy="25" r="3.4" fill="#9E1B32" />
      <circle cx="30" cy="33" r="3.3" fill="#9E1B32" />
      <circle cx="25.8" cy="26.8" r="1" fill="#F8CCD3" opacity="0.75" />
      <circle cx="31.9" cy="24" r="0.85" fill="#F8CCD3" opacity="0.75" />
    </svg>
  );
}

/**
 * Small hand-drawn Christmas ornament illustration (replaces emoji on the greeting card).
 */
export function DrawnOrnament({ size = 28, className = '' }) {
  return (
    <svg
      className={`drawn-ornament ${className}`}
      width={size}
      height={Math.round(size * 1.2)}
      viewBox="0 0 28 34"
      fill="none"
      aria-hidden="true"
    >
      <path d="M14 1 V7" stroke="#C9A96E" strokeWidth="1.1" strokeLinecap="round" />
      <rect x="10.5" y="7" width="7" height="3.5" rx="1" fill="#C9A96E" />
      <circle cx="14" cy="20" r="10.5" fill="#9E1B32" stroke="#C9A96E" strokeWidth="0.9" />
      <path
        d="M5.5 20 Q14 23.5 22.5 20"
        stroke="#C9A96E"
        strokeWidth="0.9"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M14 15 L14.9 17.6 L17.5 18.5 L14.9 19.4 L14 22 L13.1 19.4 L10.5 18.5 L13.1 17.6 Z"
        fill="#FAF7F2"
        opacity="0.9"
      />
      <ellipse cx="10.2" cy="15.4" rx="2" ry="1.2" transform="rotate(-35 10.2 15.4)" fill="#FFFFFF" opacity="0.45" />
    </svg>
  );
}

/**
 * Embossed Christmas tree silhouette inside the glossy 3D red wax seal.
 */
export function WaxTreeIcon({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 4 L19.1 7.2 L22.4 7.3 L19.8 9.3 L20.7 12.4 L18 10.5 L15.3 12.4 L16.2 9.3 L13.6 7.3 L16.9 7.2 Z"
        fill="#F0D395"
      />
      <path
        d="M18 10 L11 19 H14.5 L9.5 26 H16.3 V30.5 H19.7 V26 H26.5 L21.5 19 H25 Z"
        fill="#FAF7F2"
        opacity="0.95"
      />
    </svg>
  );
}

export function OrnamentalDivider({ className = '' }) {
  return (
    <div className={`ornamental-divider ${className}`} aria-hidden="true">
      <span className="divider-line" />
    </div>
  );
}

export function SantaCap() {
  return null;
}

export function CardTopCrest() {
  return null;
}

export function CornerFlourish() {
  return null;
}
