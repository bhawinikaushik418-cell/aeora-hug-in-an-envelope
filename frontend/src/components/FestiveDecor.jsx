/**
 * Luxury Festive SVG Artwork
 * - Christmas: Lush emerald pine boughs, crimson satin bows, glowing baubles,
 *              decorated Christmas trees, plush velvet Santa cap & holly crests.
 * - New Year:  Art Deco sunburst rays, hanging crescent moon & stars,
 *              radiant 2027 midnight celebration silhouettes & clinking champagne flutes.
 */

export function SantaCap({ className = '', size = 44 }) {
  return (
    <svg
      className={`santa-cap-svg ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 56"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="santaVelvet" x1="10" y1="8" x2="50" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3D5A" />
          <stop offset="48%" stopColor="#CC1432" />
          <stop offset="100%" stopColor="#7A091E" />
        </linearGradient>
        <linearGradient id="santaFur" x1="0" y1="36" x2="0" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F8EFE2" />
          <stop offset="100%" stopColor="#E2D3BE" />
        </linearGradient>
        <radialGradient id="santaPom" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F3E8D8" />
          <stop offset="100%" stopColor="#D6C2A8" />
        </radialGradient>
        <filter id="capShadow" x="-15%" y="-15%" width="135%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#2B030C" floodOpacity="0.45" />
        </filter>
      </defs>
      <g filter="url(#capShadow)">
        {/* Folded velvet cap body */}
        <path
          d="M10 38 C 12 18, 25 6, 40 10 C 48 12, 53 20, 54 32 C 50 28, 45 25, 42 22 C 42 30, 44 36, 44 39 Z"
          fill="url(#santaVelvet)"
          stroke="rgba(255, 224, 168, 0.28)"
          strokeWidth="0.7"
        />
        {/* Soft highlight fold */}
        <path
          d="M17 31 C 20 18, 29 12, 39 14"
          stroke="rgba(255, 196, 204, 0.55)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Plush white fur brim */}
        <path
          d="M7 40 C 7 35, 13 33, 19 34 C 24 33, 30 33, 36 34 C 42 34, 48 36, 47 41 C 46 46, 39 48, 32 47 C 25 48, 17 48, 11 46 C 8 45, 7 43, 7 40 Z"
          fill="url(#santaFur)"
        />
        {/* Fluffy pom-pom tip */}
        <circle cx="55" cy="34" r="6.5" fill="url(#santaPom)" />
        <circle cx="53.2" cy="32" r="2" fill="#FFFFFF" opacity="0.8" />
      </g>
    </svg>
  );
}

function DecoratedTreeSVG({ className = '', scale = 1, idSuffix = 'l' }) {
  const starId = `treeStar-${idSuffix}`;
  const emeraldId = `treeGreen-${idSuffix}`;
  const glowId = `treeLight-${idSuffix}`;

  return (
    <svg
      className={`festive-tree-svg ${className}`}
      width={Math.round(180 * scale)}
      height={Math.round(260 * scale)}
      viewBox="0 0 180 260"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={emeraldId} x1="90" y1="24" x2="90" y2="232" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26A66E" />
          <stop offset="50%" stopColor="#126D47" />
          <stop offset="100%" stopColor="#093B26" />
        </linearGradient>
        <radialGradient id={starId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBE0" />
          <stop offset="40%" stopColor="#FFD257" />
          <stop offset="100%" stopColor="#FFD257" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4C2" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#FFC247" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FFC247" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle warm tree aura */}
      <ellipse cx="90" cy="145" rx="76" ry="96" fill={`url(#${glowId})`} opacity="0.22" />

      {/* Trunk */}
      <rect x="78" y="218" width="24" height="32" rx="4" fill="#5B2C1A" />
      {/* Subtle snowy hill base */}
      <ellipse cx="90" cy="250" rx="72" ry="12" fill="rgba(255, 250, 244, 0.22)" />

      {/* Layered scalloped evergreen tiers */}
      <path d="M90 120 C 66 156, 36 196, 16 220 Q 52 232 90 226 Q 128 232 164 220 C 144 196, 114 156, 90 120 Z" fill={`url(#${emeraldId})`} />
      <path d="M90 80 C 70 112, 44 148, 28 174 Q 58 186 90 180 Q 122 186 152 174 C 136 148, 110 112, 90 80 Z" fill={`url(#${emeraldId})`} />
      <path d="M90 42 C 74 72, 54 102, 40 126 Q 64 138 90 132 Q 116 138 140 126 C 126 102, 106 72, 90 42 Z" fill={`url(#${emeraldId})`} />

      {/* Delicate snow-dusted bough tips */}
      <path d="M40 126 Q 64 136 90 130 Q 116 136 140 126" stroke="rgba(255, 252, 245, 0.42)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M28 174 Q 58 184 90 178 Q 122 184 152 174" stroke="rgba(255, 252, 245, 0.36)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M16 220 Q 52 230 90 224 Q 128 230 164 220" stroke="rgba(255, 252, 245, 0.34)" strokeWidth="2.8" strokeLinecap="round" />

      {/* Draped champagne-gold beaded garlands */}
      <path d="M58 96 Q 90 116 122 96" stroke="#FFE082" strokeWidth="1.8" strokeDasharray="1 6" strokeLinecap="round" opacity="0.9" />
      <path d="M42 148 Q 90 176 138 148" stroke="#FFE082" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" opacity="0.9" />
      <path d="M28 198 Q 90 232 152 198" stroke="#FFE082" strokeWidth="2.2" strokeDasharray="1 7" strokeLinecap="round" opacity="0.9" />

      {/* Glossy jewel baubles */}
      {[
        [76, 94, 5.2, '#FF4766'],
        [104, 108, 5, '#FFD257'],
        [62, 146, 5.8, '#FFD257'],
        [94, 142, 5.4, '#FF4766'],
        [118, 160, 5.6, '#FFF2DC'],
        [52, 198, 6.2, '#FF4766'],
        [86, 192, 6, '#FFD257'],
        [124, 206, 6.2, '#FF4766'],
        [104, 212, 5.4, '#FFF2DC'],
      ].map(([cx, cy, r, col], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill={col} />
          <circle cx={cx - r * 0.32} cy={cy - r * 0.32} r={r * 0.32} fill="#FFFFFF" opacity="0.72" />
        </g>
      ))}

      {/* Twinkling fairy bulbs */}
      {[
        [90, 74], [68, 114], [112, 118], [52, 164], [126, 168], [42, 212], [138, 214], [90, 170],
      ].map(([lx, ly], i) => (
        <g key={i} className="garland-bulb" style={{ animationDelay: `${i * 0.32}s` }}>
          <circle cx={lx} cy={ly} r="9" fill={`url(#${glowId})`} />
          <circle cx={lx} cy={ly} r="2.2" fill="#FFF9E0" />
        </g>
      ))}

      {/* Radiant 24k Gold Tree-Topper Star */}
      <circle cx="90" cy="30" r="24" fill={`url(#${starId})`} />
      <path
        d="M90 10 L94.8 23.5 L109 23.8 L97.6 32.2 L101.8 45.8 L90 37.5 L78.2 45.8 L82.4 32.2 L71 23.8 L85.2 23.5 Z"
        fill="#FFE380"
        stroke="#FFF8D6"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * Full-viewport corner & bottom celebratory scene framing the main content:
 * - Christmas: Decorated emerald Christmas trees tucked neatly on left & right bottom corners.
 * - New Year:  Gilded clinking champagne flutes, subtle midnight city skyline glow, & 2027 sparkles.
 */
export function FestiveSideBackdrop({ occasion = 'christmas' }) {
  const isChristmas = occasion === 'christmas';

  // Less decoration, more elegance: clean minimal Christmas uses NO side trees or bottom props
  if (isChristmas) {
    return null;
  }

  return (
    <div className="festive-side-backdrop ny-celebration-backdrop" aria-hidden="true">
      {/* Subtle midnight skyline silhouette & golden horizon shimmer */}
      <svg viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax slice" className="ny-skyline-svg">
        <defs>
          <linearGradient id="nyGlowBase" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FFD257" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#8A52E8" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#12347A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="nyCity" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E275E" />
            <stop offset="100%" stopColor="#05112E" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1440" height="160" fill="url(#nyGlowBase)" />
        {/* Delicate celebratory skyline silhouette */}
        <path
          d="M0 160 V112 H36 V92 H64 V118 H98 V74 H134 V104 H168 V84 H196 V126 H244 V96 H276 V132 H330 V106 H364 V140 H440 V120 H490 V142 H950 V122 H1000 V138 H1080 V104 H1116 V130 H1164 V88 H1198 V116 H1238 V66 H1266 V98 H1304 V78 H1338 V112 H1374 V90 H1412 V120 H1440 V160 Z"
          fill="url(#nyCity)"
          opacity="0.72"
        />
        {/* Tiny warm lit window dots */}
        {[
          [44, 102], [52, 102], [108, 86], [120, 86], [108, 98], [176, 94],
          [252, 106], [262, 114], [1174, 98], [1184, 106], [1248, 78],
          [1248, 92], [1312, 90], [1324, 90], [1386, 100], [1396, 108],
        ].map(([wx, wy], i) => (
          <rect
            key={i}
            x={wx}
            y={wy}
            width="4"
            height="5"
            rx="0.8"
            fill="#FFE082"
            opacity={0.55 + (i % 3) * 0.14}
            className="garland-bulb"
            style={{ animationDelay: `${i * 0.28}s` }}
          />
        ))}
      </svg>

      {/* Clinking Golden Champagne Flutes — bottom-left celebration icon */}
      <div className="ny-corner-badge ny-corner-left">
        <svg width="116" height="128" viewBox="0 0 116 128" fill="none">
          <defs>
            <linearGradient id="champagneGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF5CC" />
              <stop offset="50%" stopColor="#FFD059" />
              <stop offset="100%" stopColor="#C98B1C" />
            </linearGradient>
          </defs>
          {/* Radiant burst behind clink */}
          <g stroke="#FFE48F" strokeWidth="1.5" strokeLinecap="round" opacity="0.85">
            <path d="M58 14 V2 M42 22 L33 14 M74 22 L83 14 M36 34 H25 M80 34 H91" />
          </g>
          {/* Left flute */}
          <g transform="rotate(-14 58 70)">
            <path d="M40 28 H56 L53 68 C 52 76, 44 76, 43 68 Z" fill="rgba(255, 224, 130, 0.28)" stroke="url(#champagneGold)" strokeWidth="1.8" />
            <path d="M42.2 46 H53.8 L52.5 67 C 52 74, 44 74, 43.5 67 Z" fill="#FFD25A" opacity="0.72" />
            <line x1="48" y1="75" x2="48" y2="108" stroke="url(#champagneGold)" strokeWidth="2.2" />
            <ellipse cx="48" cy="110" rx="14" ry="3.5" fill="none" stroke="url(#champagneGold)" strokeWidth="1.8" />
          </g>
          {/* Right flute */}
          <g transform="rotate(14 58 70)">
            <path d="M60 28 H76 L73 68 C 72 76, 64 76, 63 68 Z" fill="rgba(255, 224, 130, 0.28)" stroke="url(#champagneGold)" strokeWidth="1.8" />
            <path d="M62.2 46 H73.8 L72.5 67 C 72 74, 64 74, 63.5 67 Z" fill="#FFE082" opacity="0.78" />
            <line x1="68" y1="75" x2="68" y2="108" stroke="url(#champagneGold)" strokeWidth="2.2" />
            <ellipse cx="68" cy="110" rx="14" ry="3.5" fill="none" stroke="url(#champagneGold)" strokeWidth="1.8" />
          </g>
          {/* Rising golden fizz bubbles */}
          <circle cx="58" cy="28" r="2.2" fill="#FFF7D6" className="garland-bulb" />
          <circle cx="52" cy="18" r="1.6" fill="#FFD257" className="garland-bulb" style={{ animationDelay: '0.5s' }} />
          <circle cx="65" cy="16" r="1.8" fill="#FFF7D6" className="garland-bulb" style={{ animationDelay: '1.1s' }} />
        </svg>
      </div>

      {/* Sparkling 2027 Medallion — bottom-right celebration icon */}
      <div className="ny-corner-badge ny-corner-right">
        <div className="ny-2027-badge">
          <span className="ny-2027-top">✦ HAPPY ✦</span>
          <span className="ny-2027-year">2027</span>
          <span className="ny-2027-bot">NEW YEAR</span>
        </div>
      </div>
    </div>
  );
}

function PineBranchCluster({ side = 'left' }) {
  return (
    <g transform={side === 'right' ? 'translate(420, 0) scale(-1, 1)' : undefined}>
      {/* Deep pine needle silhouettes for rich layered emerald volume */}
      <path
        d="M-10 -8 C 70 18, 175 12, 290 6 C 215 36, 130 58, 40 72 C 12 78, -8 86, -12 96 Z"
        fill="#0F5A3B"
        opacity="0.98"
      />
      <path
        d="M-8 10 C 60 28, 140 36, 235 16 C 175 52, 96 76, 18 108 Z"
        fill="#197A50"
        opacity="0.95"
      />
      {/* Delicate hand-drawn emerald pine needles */}
      <g stroke="#2EAE74" strokeWidth="1.75" strokeLinecap="round" opacity="0.92">
        <path d="M18 18 L54 46 M30 14 L68 42 M46 12 L84 38 M64 12 L102 36 M84 12 L120 34 M104 12 L138 30 M126 12 L156 28 M148 12 L176 26" />
        <path d="M18 22 L4 58 M34 26 L16 66 M52 28 L34 68 M72 28 L56 64 M94 26 L82 58 M118 24 L106 50" />
        <path d="M28 54 L66 78 M46 46 L86 70 M68 38 L108 60 M92 30 L132 48" />
        <path d="M170 14 L206 32 M194 12 L228 24 M218 10 L252 18 M242 8 L274 14" />
      </g>
      {/* Brushed champagne gold pine accents */}
      <g stroke="#FFE084" strokeWidth="1.2" strokeLinecap="round" opacity="0.78">
        <path d="M24 22 L52 50 M56 16 L88 44 M94 16 L124 38 M136 14 L164 30 M184 12 L212 24" />
        <path d="M10 40 L34 74 M42 40 L68 68 M78 36 L104 58" />
      </g>
      {/* Crimson velvet holly berries */}
      <g>
        <circle cx="54" cy="36" r="4.6" fill="url(#berryRed)" />
        <circle cx="64" cy="40" r="4.2" fill="url(#berryRed)" />
        <circle cx="58" cy="46" r="3.8" fill="url(#berryRed)" />
        <circle cx="52.5" cy="34.5" r="1.2" fill="#FFD2D8" opacity="0.75" />

        <circle cx="144" cy="24" r="4" fill="url(#berryRed)" />
        <circle cx="152" cy="29" r="3.6" fill="url(#berryRed)" />
        <circle cx="146" cy="33" r="3.4" fill="url(#berryRed)" />

        <circle cx="24" cy="68" r="3.8" fill="url(#berryRed)" />
        <circle cx="32" cy="72" r="3.5" fill="url(#berryRed)" />
      </g>
      {/* Gold berry buds */}
      <g fill="url(#goldBall)">
        <circle cx="98" cy="34" r="3.2" />
        <circle cx="105" cy="38" r="2.6" />
        <circle cx="196" cy="20" r="2.9" />
        <circle cx="76" cy="52" r="2.5" />
      </g>
      {/* Crimson satin ribbon bow */}
      <g transform="translate(88, 22) rotate(-10)">
        <path d="M0 0 C -18 -14, -36 -4, -30 10 C -24 22, -8 12, 0 4 Z" fill="url(#ribbonRed)" stroke="#FFE084" strokeWidth="0.7" />
        <path d="M0 0 C 18 -14, 36 -4, 30 10 C 24 22, 8 12, 0 4 Z" fill="url(#ribbonRed)" stroke="#FFE084" strokeWidth="0.7" />
        <path d="M-4 6 C -14 26, -18 46, -24 62 L-14 54 L-6 64 C -4 44, -2 24, 2 8 Z" fill="url(#ribbonRedDark)" />
        <path d="M4 6 C 14 26, 20 44, 28 58 L16 52 L10 62 C 6 42, 4 24, 0 8 Z" fill="url(#ribbonRedDark)" />
        <ellipse cx="0" cy="3" rx="6.5" ry="5.5" fill="#D61A38" stroke="#FFE084" strokeWidth="0.9" />
      </g>
      {/* Tiny warm glowing fairy lights nestled in the pine */}
      {[
        [34, 26], [72, 20], [124, 18], [176, 16], [226, 12], [40, 56],
      ].map(([lx, ly], i) => (
        <g key={i} className="garland-bulb" style={{ animationDelay: `${i * 0.4}s` }}>
          <circle cx={lx} cy={ly} r="10" fill="url(#fairyGlow)" />
          <circle cx={lx} cy={ly} r="2.2" fill="#FFF7DC" />
        </g>
      ))}
    </g>
  );
}

function HangingBauble({ x, stringLen, radius = 15, variant = 'gold', delay = 0 }) {
  const fill =
    variant === 'wine'
      ? 'url(#wineBall)'
      : variant === 'pearl'
      ? 'url(#pearlBall)'
      : 'url(#goldBall)';
  const cy = stringLen + radius;

  return (
    <g
      className="swaying-ornament"
      style={{
        transformOrigin: `${x}px 0px`,
        animationDelay: `${delay}s`,
      }}
    >
      <line x1={x} y1={0} x2={x} y2={stringLen} stroke="#FFE082" strokeWidth="0.9" opacity="0.78" />
      <rect x={x - 4} y={stringLen - 3} width="8" height="5" rx="1.2" fill="#FFD257" />
      <circle cx={x} cy={stringLen - 4.5} r="2.2" fill="none" stroke="#FFF0B8" strokeWidth="0.9" />
      <circle cx={x} cy={cy} r={radius * 1.9} fill="url(#fairyGlow)" opacity="0.48" />
      <circle cx={x} cy={cy} r={radius} fill={fill} stroke="rgba(255, 244, 205, 0.4)" strokeWidth="0.75" />
      <path
        d={`M${x - radius + 1.5} ${cy} Q${x} ${cy + radius * 0.28} ${x + radius - 1.5} ${cy}`}
        fill="none"
        stroke="rgba(255, 236, 185, 0.6)"
        strokeWidth="0.9"
      />
      <ellipse
        cx={x - radius * 0.32}
        cy={cy - radius * 0.32}
        rx={radius * 0.22}
        ry={radius * 0.14}
        transform={`rotate(-35 ${x - radius * 0.32} ${cy - radius * 0.32})`}
        fill="rgba(255, 255, 255, 0.68)"
      />
      <path
        d={`M${x} ${cy - 4} L${x + 1} ${cy - 1} L${x + 4} ${cy} L${x + 1} ${cy + 1} L${x} ${cy + 4} L${x - 1} ${cy + 1} L${x - 4} ${cy} L${x - 1} ${cy - 1} Z`}
        fill="rgba(255, 246, 214, 0.78)"
      />
    </g>
  );
}

function HangingStarOrnament({ x, stringLen, size = 14, color = '#FFE084', delay = 0 }) {
  const cy = stringLen + size;
  const s = size;
  const starPath = `M${x} ${cy - s} L${x + s * 0.22} ${cy - s * 0.22} L${x + s} ${cy} L${x + s * 0.22} ${cy + s * 0.22} L${x} ${cy + s} L${x - s * 0.22} ${cy + s * 0.22} L${x - s} ${cy} L${x - s * 0.22} ${cy - s * 0.22} Z`;

  return (
    <g
      className="swaying-ornament"
      style={{
        transformOrigin: `${x}px 0px`,
        animationDelay: `${delay}s`,
      }}
    >
      <line x1={x} y1={0} x2={x} y2={stringLen} stroke={color} strokeWidth="0.85" opacity="0.68" />
      <circle cx={x} cy={cy} r={s * 1.6} fill="url(#starHalo)" opacity="0.6" />
      <path d={starPath} fill={color} />
      <path
        d={`M${x - s * 0.45} ${cy - s * 0.45} L${x + s * 0.45} ${cy + s * 0.45} M${x + s * 0.45} ${cy - s * 0.45} L${x - s * 0.45} ${cy + s * 0.45}`}
        stroke={color}
        strokeWidth="0.9"
        opacity="0.72"
      />
    </g>
  );
}

export function TopFestiveGarland({ occasion = 'christmas' }) {
  const isChristmas = occasion === 'christmas';

  // Subtle luxury boutique Christmas: minimal delicate pine sprigs, tiny holly, stars & slender burgundy ribbons
  if (isChristmas) {
    return (
      <div className="top-garland xmas-minimal-garland" aria-hidden="true">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="xMidYMin slice" className="garland-svg-minimal">
          {/* Top-left delicate botanical pine branch & tiny holly sprig */}
          <g stroke="#1F3B2E" strokeWidth="1.15" strokeLinecap="round" fill="none" opacity="0.72">
            <path d="M-4 28 C 46 26, 98 34, 152 18" />
            <path d="M24 28 L42 12 M44 28 L66 14 M66 28 L88 18 M92 28 L114 14 M118 24 L138 12" />
            <path d="M22 30 L34 48 M48 30 L62 50 M76 30 L92 46 M106 27 L122 40" />
            {/* Small holly leaves */}
            <path d="M40 30 C 30 42, 34 52, 46 48 C 48 40, 46 34, 40 30 Z" fill="#1F3B2E" fillOpacity="0.14" />
            <path d="M58 29 C 68 41, 64 51, 52 47 C 50 39, 52 33, 58 29 Z" fill="#1F3B2E" fillOpacity="0.14" />
          </g>
          {/* Tiny burgundy berries & slender red ribbon accent */}
          <g>
            <circle cx="49" cy="31" r="2.6" fill="#5E1624" />
            <circle cx="55" cy="35" r="2.2" fill="#5E1624" />
            <circle cx="44" cy="36" r="2.1" fill="#5E1624" />
            <path d="M84 26 C 78 16, 70 19, 73 26 C 76 30, 81 28, 84 26 Z" fill="#6E1A2B" opacity="0.82" />
            <path d="M84 26 C 90 16, 98 19, 95 26 C 92 30, 87 28, 84 26 Z" fill="#6E1A2B" opacity="0.82" />
            <path d="M82 28 L77 44 M86 28 L91 42" stroke="#6E1A2B" strokeWidth="1.2" strokeLinecap="round" opacity="0.72" />
          </g>

          {/* Top-right mirrored delicate botanical pine branch & tiny holly sprig */}
          <g transform="translate(1440, 0) scale(-1, 1)">
            <g stroke="#1F3B2E" strokeWidth="1.15" strokeLinecap="round" fill="none" opacity="0.72">
              <path d="M-4 28 C 46 26, 98 34, 152 18" />
              <path d="M24 28 L42 12 M44 28 L66 14 M66 28 L88 18 M92 28 L114 14 M118 24 L138 12" />
              <path d="M22 30 L34 48 M48 30 L62 50 M76 30 L92 46 M106 27 L122 40" />
              <path d="M40 30 C 30 42, 34 52, 46 48 C 48 40, 46 34, 40 30 Z" fill="#1F3B2E" fillOpacity="0.14" />
              <path d="M58 29 C 68 41, 64 51, 52 47 C 50 39, 52 33, 58 29 Z" fill="#1F3B2E" fillOpacity="0.14" />
            </g>
            <g>
              <circle cx="49" cy="31" r="2.6" fill="#5E1624" />
              <circle cx="55" cy="35" r="2.2" fill="#5E1624" />
              <circle cx="44" cy="36" r="2.1" fill="#5E1624" />
              <path d="M84 26 C 78 16, 70 19, 73 26 C 76 30, 81 28, 84 26 Z" fill="#6E1A2B" opacity="0.82" />
              <path d="M84 26 C 90 16, 98 19, 95 26 C 92 30, 87 28, 84 26 Z" fill="#6E1A2B" opacity="0.82" />
              <path d="M82 28 L77 44 M86 28 L91 42" stroke="#6E1A2B" strokeWidth="1.2" strokeLinecap="round" opacity="0.72" />
            </g>
          </g>

          {/* Whisper-fine scattered tiny stars */}
          {[
            [210, 42, 4.5], [340, 24, 3.2], [520, 38, 3.6], [920, 34, 3.4], [1095, 22, 3.8], [1225, 44, 4.5],
          ].map(([sx, sy, sr], i) => (
            <path
              key={i}
              d={`M${sx} ${sy - sr} L${sx + sr * 0.25} ${sy - sr * 0.25} L${sx + sr} ${sy} L${sx + sr * 0.25} ${sy + sr * 0.25} L${sx} ${sy + sr} L${sx - sr * 0.25} ${sy + sr * 0.25} L${sx - sr} ${sy} L${sx - sr * 0.25} ${sy - sr * 0.25} Z`}
              fill={i % 2 === 0 ? '#B89A62' : '#1F3B2E'}
              opacity={i % 2 === 0 ? '0.68' : '0.42'}
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="top-garland ny-garland" aria-hidden="true">
      <svg viewBox="0 0 1440 210" preserveAspectRatio="xMidYMin slice" className="garland-svg-rich">
        <defs>
          <radialGradient id="starHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FFD25A" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFD25A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="decoGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#C99220" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <g stroke="url(#decoGold)" strokeWidth="1.15" opacity="0.5">
          {Array.from({ length: 19 }, (_, i) => {
            const angle = (Math.PI * i) / 18;
            const x2 = 720 + Math.cos(angle) * 460;
            const y2 = Math.sin(angle) * 200;
            return <line key={i} x1="720" y1="0" x2={x2} y2={y2} />;
          })}
        </g>

        <path
          d="M0 40 Q 220 92 440 24 Q 720 110 1000 24 Q 1220 92 1440 40"
          fill="none"
          stroke="#FFE084"
          strokeWidth="1.3"
          opacity="0.52"
        />
        <path
          d="M420 0 A 300 120 0 0 0 1020 0"
          fill="none"
          stroke="#E8F0FF"
          strokeWidth="1"
          strokeDasharray="3 8"
          opacity="0.46"
        />

        <g stroke="#FFE084" strokeWidth="1.2" fill="none" opacity="0.58">
          <path d="M0 160 A 160 160 0 0 0 160 0" />
          <path d="M0 125 A 125 125 0 0 0 125 0" strokeDasharray="4 6" />
          <path d="M0 90 A 90 90 0 0 0 90 0" />
          <line x1="0" y1="0" x2="175" y2="95" opacity="0.55" />
          <line x1="0" y1="0" x2="120" y2="150" opacity="0.45" />

          <path d="M1440 160 A 160 160 0 0 1 1280 0" />
          <path d="M1440 125 A 125 125 0 0 1 1315 0" strokeDasharray="4 6" />
          <path d="M1440 90 A 90 90 0 0 1 1350 0" />
          <line x1="1440" y1="0" x2="1265" y2="95" opacity="0.55" />
          <line x1="1440" y1="0" x2="1320" y2="150" opacity="0.45" />
        </g>

        <g className="swaying-ornament" style={{ transformOrigin: '240px 0px', animationDelay: '0.4s' }}>
          <line x1="240" y1="0" x2="240" y2="62" stroke="#FFE084" strokeWidth="0.95" opacity="0.72" />
          <circle cx="240" cy="80" r="26" fill="url(#starHalo)" opacity="0.5" />
          <path d="M244 63 A 18 18 0 1 0 256 91 A 14 14 0 1 1 244 63 Z" fill="#FFE082" />
        </g>

        <HangingStarOrnament x={148} stringLen={84} size={16} color="#FFE084" delay={0} />
        <HangingStarOrnament x={312} stringLen={48} size={12} color="#B8E4FF" delay={1.2} />
        <HangingStarOrnament x={1128} stringLen={48} size={12} color="#FFBCE0" delay={0.8} />
        <HangingStarOrnament x={1200} stringLen={82} size={18} color="#FFE084" delay={1.6} />
        <HangingStarOrnament x={1292} stringLen={114} size={14} color="#D2B0FF" delay={0.3} />
        <HangingStarOrnament x={1242} stringLen={34} size={9} color="#FFFFFF" delay={2.1} />
        <HangingStarOrnament x={196} stringLen={36} size={9} color="#FFFFFF" delay={1.9} />
      </svg>
    </div>
  );
}

export function CardTopCrest({ occasion = 'christmas' }) {
  const isChristmas = occasion === 'christmas';

  if (isChristmas) {
    return (
      <div className="card-top-crest" aria-hidden="true">
        <svg width="220" height="46" viewBox="0 0 220 46" fill="none">
          <path
            d="M16 25 C 46 19, 76 21, 98 23 M204 25 C 174 19, 144 21, 122 23"
            stroke="#16704A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <g fill="#1B8256" fillOpacity="0.24" stroke="#16704A" strokeWidth="1.1">
            <path d="M40 22 C 46 12, 58 11, 64 19 C 56 23, 46 24, 40 22 Z" />
            <path d="M66 21 C 72 10, 84 9, 90 19 C 82 23, 72 23, 66 21 Z" />
            <path d="M48 24 C 52 34, 64 35, 70 26 C 62 23, 54 23, 48 24 Z" />

            <path d="M180 22 C 174 12, 162 11, 156 19 C 164 23, 174 24, 180 22 Z" />
            <path d="M154 21 C 148 10, 136 9, 130 19 C 138 23, 148 23, 154 21 Z" />
            <path d="M172 24 C 168 34, 156 35, 150 26 C 158 23, 166 23, 172 24 Z" />
          </g>
          {/* Mini golden tree accents on flanks */}
          <path d="M24 14 L29 26 H19 Z" fill="#16704A" stroke="#D9A436" strokeWidth="0.7" />
          <path d="M196 14 L201 26 H191 Z" fill="#16704A" stroke="#D9A436" strokeWidth="0.7" />
          {/* Crimson center ribbon bow */}
          <path d="M110 22 C 98 11, 86 15, 90 25 C 93 32, 104 28, 110 24 Z" fill="#C41635" stroke="#EBC05A" strokeWidth="0.8" />
          <path d="M110 22 C 122 11, 134 15, 130 25 C 127 32, 116 28, 110 24 Z" fill="#C41635" stroke="#EBC05A" strokeWidth="0.8" />
          <path d="M107 26 L98 42 L106 38 L110 29 Z" fill="#8C0E26" />
          <path d="M113 26 L122 42 L114 38 L110 29 Z" fill="#8C0E26" />
          <circle cx="110" cy="23" r="4.5" fill="#E01F42" stroke="#FFE084" strokeWidth="0.9" />
          <circle cx="84" cy="27" r="2.8" fill="#CC1432" />
          <circle cx="78" cy="30" r="2.3" fill="#CC1432" />
          <circle cx="136" cy="27" r="2.8" fill="#CC1432" />
          <circle cx="142" cy="30" r="2.3" fill="#CC1432" />
        </svg>
      </div>
    );
  }

  return (
    <div className="card-top-crest ny" aria-hidden="true">
      <svg width="220" height="46" viewBox="0 0 220 46" fill="none">
        <path d="M18 23 H74 M146 23 H202" stroke="#D9A436" strokeWidth="1.3" opacity="0.9" />
        <path d="M40 16 H70 M150 16 H180 M40 30 H70 M150 30 H180" stroke="#7E97C9" strokeWidth="0.9" opacity="0.7" />
        <path d="M110 2 L113.8 17 L129 23 L113.8 29 L110 44 L106.2 29 L91 23 L106.2 17 Z" fill="#E8B84A" />
        <circle cx="110" cy="23" r="6.2" fill="#FFFFFF" stroke="#173F8F" strokeWidth="1.3" />
        <circle cx="110" cy="23" r="2.4" fill="#E8B84A" />
        {/* Side mini fireworks bursts */}
        <g stroke="#173F8F" strokeWidth="1" opacity="0.65">
          <path d="M26 16 L26 30 M19 23 L33 23 M21 18 L31 28 M31 18 L21 28" />
          <path d="M194 16 L194 30 M187 23 L201 23 M189 18 L199 28 M199 18 L189 28" />
        </g>
        <path d="M80 19 L84.5 23 L80 27 L75.5 23 Z" fill="#7C44D4" opacity="0.82" />
        <path d="M140 19 L144.5 23 L140 27 L135.5 23 Z" fill="#7C44D4" opacity="0.82" />
      </svg>
    </div>
  );
}

export function CornerFlourish({ occasion = 'christmas', position = 'top-left', className = '' }) {
  const isChristmas = occasion === 'christmas';
  const transforms = {
    'top-left': '',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      className={`corner-flourish corner-${position} ${className}`}
      style={{ transform: transforms[position] }}
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
    >
      {isChristmas ? (
        <>
          <path
            d="M4 66C6 34 26 12 66 4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.92"
          />
          <path
            d="M12 46C6 38 10 28 22 26C21 35 18 42 12 46Z"
            stroke="#16704A"
            strokeWidth="1.2"
            fill="#1B8256"
            fillOpacity="0.25"
          />
          <path
            d="M28 28C28 17 37 11 47 13C42 22 35 26 28 28Z"
            stroke="#16704A"
            strokeWidth="1.2"
            fill="#1B8256"
            fillOpacity="0.25"
          />
          <circle cx="17" cy="17" r="3.2" fill="#CC1432" />
          <circle cx="25" cy="13" r="2.7" fill="#CC1432" />
          <circle cx="14" cy="24" r="2.4" fill="#E8B84A" />
        </>
      ) : (
        <>
          <path d="M4 62V4H62" stroke="currentColor" strokeWidth="1.45" opacity="0.92" />
          <path d="M12 44V12H44" stroke="#7E97C9" strokeWidth="1.05" opacity="0.78" />
          <path d="M20 20L32 8 M20 20L8 32" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
          <path
            d="M18 10L19.9 15.6L25.5 17.5L19.9 19.4L18 25L16.1 19.4L10.5 17.5L16.1 15.6L18 10Z"
            fill="currentColor"
          />
          <circle cx="50" cy="12" r="1.8" fill="#7C44D4" opacity="0.8" />
          <circle cx="12" cy="50" r="1.8" fill="#7C44D4" opacity="0.8" />
        </>
      )}
    </svg>
  );
}

export function OrnamentalDivider({ occasion = 'christmas', className = '' }) {
  const isChristmas = occasion === 'christmas';
  return (
    <div className={`ornamental-divider ${className}`} aria-hidden="true">
      <span className="divider-line left" />
      {isChristmas ? (
        <svg width="46" height="18" viewBox="0 0 46 18" fill="none">
          <path d="M23 1L25 7L31 9L25 11L23 17L21 11L15 9L21 7L23 1Z" fill="currentColor" />
          <circle cx="7" cy="9" r="2.2" fill="#CC1432" opacity="0.9" />
          <circle cx="39" cy="9" r="2.2" fill="#CC1432" opacity="0.9" />
        </svg>
      ) : (
        <svg width="48" height="18" viewBox="0 0 48 18" fill="none">
          <path d="M24 1L26 7L32 9L26 11L24 17L22 11L16 9L22 7L24 1Z" fill="currentColor" />
          <path d="M8 5L9 8L12 9L9 10L8 13L7 10L4 9L7 8L8 5Z" fill="#7C44D4" opacity="0.85" />
          <path d="M40 5L41 8L44 9L41 10L40 13L39 10L36 9L39 8L40 5Z" fill="#7C44D4" opacity="0.85" />
        </svg>
      )}
      <span className="divider-line right" />
    </div>
  );
}
