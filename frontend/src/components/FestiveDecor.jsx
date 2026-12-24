/**
 * Festive SVG Artwork
 * - Christmas: Animated Santa & galloping reindeer sleigh gliding across the crimson sky,
 *              realistic articulated reindeer running across the bottom snowdrifts,
 *              soft snowy ground drift layer, and lush frosted holly/berry card crest.
 *              (Snow-frozen trees, crimson sky, & realistic snowman come from bg-christmas-wonderland.png!)
 * - New Year:  UNCHANGED vibrant gold/magenta/cyan/violet hanging starburst chandeliers.
 */

function RunningReindeer({ className = '', scale = 1, glowNose = false, delay = '0s' }) {
  return (
    <svg
      className={`running-reindeer-svg ${className}`}
      style={{ animationDelay: delay }}
      width={Math.round(88 * scale)}
      height={Math.round(62 * scale)}
      viewBox="0 0 88 62"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="deerCoat" x1="20" y1="10" x2="72" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B87642" />
          <stop offset="55%" stopColor="#8C4F23" />
          <stop offset="100%" stopColor="#5E3112" />
        </linearGradient>
      </defs>
      {/* Back legs (articulated stride A) */}
      <g className="deer-leg-back" style={{ transformOrigin: '24px 36px', animationDelay: delay }}>
        <path d="M24 35 L15 47 L9 57" stroke="#6E3B18" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 35 L23 48 L19 58" stroke="#8C4F23" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Front legs (articulated stride B) */}
      <g className="deer-leg-front" style={{ transformOrigin: '54px 34px', animationDelay: delay }}>
        <path d="M52 34 L63 44 L69 54" stroke="#6E3B18" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M58 32 L70 39 L78 46" stroke="#8C4F23" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Fluffy white tail */}
      <ellipse cx="14" cy="30" rx="5" ry="3.2" fill="#FFF8EE" transform="rotate(-24 14 30)" />
      {/* Realistic torso */}
      <path d="M16 32 C 16 22, 34 21, 56 23 C 62 24, 65 28, 63 33 C 58 40, 32 41, 18 36 Z" fill="url(#deerCoat)" />
      {/* Cream belly highlight */}
      <path d="M24 35 C 34 39, 48 39, 56 34" stroke="rgba(255,244,224,0.45)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Festive red collar with gold bell */}
      <path d="M56 22 L62 29" stroke="#C8102E" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="62.5" cy="30" r="2.6" fill="#F5D276" />
      {/* Neck & head */}
      <path d="M56 25 L64 11 L70 12 L64 28 Z" fill="url(#deerCoat)" />
      <ellipse cx="70" cy="14" rx="7.5" ry="4.5" fill="#9A5B2C" transform="rotate(8 70 14)" />
      {/* Ear */}
      <ellipse cx="64" cy="9" rx="3.4" ry="1.8" fill="#8C4F23" transform="rotate(-38 64 9)" />
      {/* Branching Antlers */}
      <path d="M67 9 L64 1 M65 5 L60 4 M66 3 L69 0 M70 9 L72 1 M71 5 L76 3" stroke="#E5C89B" strokeWidth="1.5" strokeLinecap="round" />
      {/* Eye */}
      <circle cx="71.5" cy="12.5" r="1.2" fill="#1A0F08" />
      {/* Nose (glowing Rudolph red on lead reindeer!) */}
      <circle cx="77.2" cy="14.5" r={glowNose ? 2.8 : 1.7} fill={glowNose ? '#FF2E43' : '#2E1A0E'} />
      {glowNose && <circle cx="77.2" cy="14.5" r="6.2" fill="rgba(255, 46, 67, 0.42)" />}
    </svg>
  );
}

export function TopFestiveGarland({ occasion = 'christmas' }) {
  const isChristmas = occasion === 'christmas';

  if (isChristmas) {
    // Twinkling warm golden fairy lights subtly arcing across top corners +
    // Magical flying Santa & 3 galloping reindeer sleigh gliding across the crimson sky!
    const lights = [
      { cx: 110, cy: 22, c: '#FFF2B2', g: '#FFD24C', d: '0s' },
      { cx: 240, cy: 36, c: '#FFFFFF', g: '#FFF5CC', d: '0.7s' },
      { cx: 375, cy: 22, c: '#FFE47A', g: '#FFD24C', d: '1.2s' },
      { cx: 1065, cy: 22, c: '#FFE47A', g: '#FFD24C', d: '0.4s' },
      { cx: 1200, cy: 36, c: '#FFFFFF', g: '#FFF5CC', d: '1.1s' },
      { cx: 1330, cy: 22, c: '#FFF2B2', g: '#FFD24C', d: '0.2s' },
    ];

    return (
      <>
        <div className="top-garland-wrap is-christmas" aria-hidden="true">
          <svg className="top-garland-svg" viewBox="0 0 1440 120" fill="none" preserveAspectRatio="xMidYMin slice">
            <path
              d="M-10 8 Q 220 58, 500 8 M940 8 Q 1220 58, 1450 8"
              stroke="rgba(255, 232, 168, 0.38)"
              strokeWidth="1.1"
            />
            {lights.map((b, i) => (
              <g key={i} className="fairy-bulb" style={{ animationDelay: b.d }}>
                <circle cx={b.cx} cy={b.cy} r="10" fill={b.g} opacity="0.25" />
                <circle cx={b.cx} cy={b.cy} r="2.8" fill={b.c} />
              </g>
            ))}
          </svg>
        </div>

        {/* Animated Santa & 3 Running Reindeer Pulling the Sleigh */}
        <div className="santa-sky-track" aria-hidden="true">
          <div className="santa-sleigh-group">
            {/* Golden dust trail behind sleigh */}
            <svg width="160" height="72" viewBox="0 0 160 72" fill="none" className="sleigh-part">
              <defs>
                <linearGradient id="santaDust" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(255,232,145,0)" />
                  <stop offset="100%" stopColor="rgba(255,232,145,0.65)" />
                </linearGradient>
              </defs>
              <path d="M0 44 Q 24 38, 48 44" stroke="url(#santaDust)" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 6" />
              <circle cx="14" cy="36" r="1.6" fill="#FFFFFF" opacity="0.85" />
              <circle cx="32" cy="50" r="1.4" fill="#FFE07D" opacity="0.9" />
              {/* Sleigh runners */}
              <path d="M44 58 Q 84 64, 124 56 Q 138 53, 134 42" stroke="#F8DF95" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M56 50 L62 59 M104 50 L102 58" stroke="#F8DF95" strokeWidth="2" />
              {/* Crimson & Gold Sleigh body */}
              <path d="M46 36 C 46 50, 66 54, 106 54 C 122 54, 128 45, 128 32 L116 32 C 114 40, 102 42, 82 42 C 66 42, 58 32, 52 26 Z" fill="#B81224" stroke="#F8DF95" strokeWidth="1.4" />
              {/* Gift sack overflowing */}
              <ellipse cx="70" cy="30" rx="12" ry="11" fill="#8D5524" stroke="#6E3B18" strokeWidth="1" />
              <rect x="58" y="20" width="9" height="9" rx="1.5" fill="#147A4B" stroke="#F5D276" strokeWidth="0.9" />
              <rect x="74" y="18" width="8" height="10" rx="1.5" fill="#FFFFFF" stroke="#C8102E" strokeWidth="0.9" />
              {/* Santa Claus */}
              <path d="M88 38 C 88 26, 108 26, 109 42 L88 44 Z" fill="#D62839" stroke="#8E0B1D" strokeWidth="0.9" />
              <circle cx="99" cy="24" r="6.5" fill="#FFD9BF" />
              {/* Fluffy white beard */}
              <path d="M93 25 C 93 34, 106 34, 107 25 C 103 28, 97 28, 93 25 Z" fill="#FFFFFF" />
              {/* Classic Santa Hat */}
              <path d="M92 20 C 96 9, 108 10, 114 17 L105 20 Z" fill="#D62839" />
              <rect x="91" y="18.5" width="16" height="3.2" rx="1.6" fill="#FFFFFF" />
              <circle cx="115" cy="17" r="2.6" fill="#FFFFFF" />
              {/* Golden reins leading to deer */}
              <path d="M108 32 Q 134 38, 160 32" stroke="#F8DF95" strokeWidth="1.3" />
            </svg>
            <div className="sleigh-reindeer-team">
              <RunningReindeer scale={0.76} delay="0s" />
              <RunningReindeer scale={0.8} delay="0.14s" />
              <RunningReindeer scale={0.84} glowNose delay="0.28s" />
            </div>
          </div>
        </div>
      </>
    );
  }

  // New Year: UNCHANGED vibrant gold, magenta, cyan & violet hanging chandelier stars
  const nyStars = [
    { x: 64, y: 92, s: 15, c: '#FFE066', d: '0s' },
    { x: 140, y: 66, s: 11, c: '#FF5FA2', d: '0.7s' },
    { x: 220, y: 114, s: 13, c: '#4CE8FF', d: '0.3s' },
    { x: 304, y: 74, s: 9, c: '#C48CFF', d: '1.1s' },
    { x: 1136, y: 74, s: 9, c: '#C48CFF', d: '0.4s' },
    { x: 1220, y: 114, s: 13, c: '#4CE8FF', d: '1.2s' },
    { x: 1300, y: 66, s: 11, c: '#FF5FA2', d: '0.6s' },
    { x: 1376, y: 92, s: 15, c: '#FFE066', d: '0.9s' },
  ];

  return (
    <div className="top-garland-wrap is-new-year" aria-hidden="true">
      <svg className="top-garland-svg" viewBox="0 0 1440 180" fill="none" preserveAspectRatio="xMidYMin slice">
        <defs>
          <filter id="nyGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M-10 20 Q 190 88, 410 4 M1030 4 Q 1250 88, 1450 20"
          stroke="rgba(255, 224, 102, 0.45)"
          strokeWidth="1.2"
        />
        {nyStars.map((st, idx) => (
          <g key={idx} className="twinkle-drop" style={{ animationDelay: st.d }} filter="url(#nyGlow)">
            <line x1={st.x} y1="0" x2={st.x} y2={st.y - st.s} stroke={st.c} strokeWidth="0.9" opacity="0.55" />
            <path
              d={`M${st.x} ${st.y - st.s} L${st.x + st.s * 0.24} ${st.y - st.s * 0.24} L${st.x + st.s} ${st.y} L${st.x + st.s * 0.24} ${st.y + st.s * 0.24} L${st.x} ${st.y + st.s} L${st.x - st.s * 0.24} ${st.y + st.s * 0.24} L${st.x - st.s} ${st.y} L${st.x - st.s * 0.24} ${st.y - st.s * 0.24} Z`}
              fill={st.c}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

function FrostedPineTree({ side = 'left' }) {
  const id = side;
  return (
    <svg
      className={`side-snow-tree tree-${side}`}
      viewBox="0 0 260 460"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`fir-${id}`} x1="130" y1="40" x2="130" y2="410" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#287A56" />
          <stop offset="48%" stopColor="#17523A" />
          <stop offset="100%" stopColor="#0C2E20" />
        </linearGradient>
        <linearGradient id={`snowCap-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#E6F2FA" />
          <stop offset="100%" stopColor="#BDD6E8" />
        </linearGradient>
        <radialGradient id={`starGlow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF8C4" stopOpacity="0.95" />
          <stop offset="42%" stopColor="#FFD24C" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FFD24C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`orbR-${id}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FF7A88" />
          <stop offset="50%" stopColor="#C8102E" />
          <stop offset="100%" stopColor="#5C0612" />
        </radialGradient>
        <radialGradient id={`orbG-${id}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF6C4" />
          <stop offset="55%" stopColor="#E5B647" />
          <stop offset="100%" stopColor="#855D12" />
        </radialGradient>
        <radialGradient id={`orbB-${id}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#D4F0FF" />
          <stop offset="55%" stopColor="#68A8D8" />
          <stop offset="100%" stopColor="#24567A" />
        </radialGradient>
      </defs>

      {/* Soft star aura */}
      <circle cx="130" cy="42" r="44" fill={`url(#starGlow-${id})`} className="fairy-bulb" />

      {/* Trunk with bark shadow */}
      <rect x="110" y="394" width="40" height="58" rx="6" fill="#4A2714" />
      <rect x="114" y="394" width="12" height="54" rx="4" fill="#63361C" opacity="0.5" />

      {/* Layered evergreen fir tiers */}
      <path d="M130 225 C 88 286, 40 344, 10 388 Q 70 408 130 398 Q 190 408 250 388 C 220 344, 172 286, 130 225 Z" fill={`url(#fir-${id})`} />
      <path d="M130 165 C 94 218, 52 272, 24 316 Q 77 334 130 324 Q 183 334 236 316 C 208 272, 166 218, 130 165 Z" fill={`url(#fir-${id})`} />
      <path d="M130 108 C 98 156, 62 206, 38 244 Q 84 260 130 250 Q 176 260 222 244 C 198 206, 162 156, 130 108 Z" fill={`url(#fir-${id})`} />
      <path d="M130 56 C 106 96, 78 138, 58 172 Q 94 186 130 178 Q 166 186 202 172 C 182 138, 154 96, 130 56 Z" fill={`url(#fir-${id})`} />

      {/* Realistic thick frozen snow draped across every tier & edge */}
      <path d="M130 56 C 114 82, 96 106, 78 128 Q 92 140 108 132 Q 124 146 138 134 Q 154 146 170 134 Q 180 130 184 128 C 166 106, 146 82, 130 56 Z" fill={`url(#snowCap-${id})`} />
      <path d="M58 172 Q 74 162 90 176 Q 110 164 130 178 Q 150 164 170 176 Q 186 162 202 172 Q 190 190 174 184 Q 156 196 138 184 Q 120 196 102 184 Q 84 196 68 184 Z" fill={`url(#snowCap-${id})`} />
      <path d="M38 244 Q 58 232 76 248 Q 100 234 126 250 Q 152 234 178 248 Q 200 234 222 244 Q 206 266 186 258 Q 162 272 138 258 Q 112 272 88 258 Q 64 270 46 256 Z" fill={`url(#snowCap-${id})`} />
      <path d="M24 316 Q 48 302 72 320 Q 98 304 128 322 Q 158 304 186 320 Q 212 304 236 316 Q 218 340 194 330 Q 166 346 138 332 Q 108 346 80 330 Q 52 342 32 328 Z" fill={`url(#snowCap-${id})`} />
      <path d="M10 388 Q 38 372 68 392 Q 100 374 130 394 Q 162 374 194 392 Q 224 374 250 388 Q 230 412 202 402 Q 170 418 136 402 Q 100 418 68 402 Q 38 414 18 400 Z" fill={`url(#snowCap-${id})`} />

      {/* Warm golden tinsel garland swoops */}
      <path d="M74 166 Q 130 192 186 164 M56 238 Q 130 272 204 234 M38 310 Q 130 350 222 304 M24 380 Q 130 420 236 374" stroke="#F5D276" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />

      {/* Shimmering baubles */}
      <circle cx="96" cy="188" r="9.5" fill={`url(#orbR-${id})`} />
      <circle cx="158" cy="176" r="8.5" fill={`url(#orbG-${id})`} />
      <circle cx="76" cy="264" r="11" fill={`url(#orbB-${id})`} />
      <circle cx="136" cy="258" r="11.5" fill={`url(#orbR-${id})`} />
      <circle cx="186" cy="260" r="9.5" fill={`url(#orbG-${id})`} />
      <circle cx="62" cy="338" r="12" fill={`url(#orbG-${id})`} />
      <circle cx="118" cy="346" r="12.5" fill={`url(#orbR-${id})`} />
      <circle cx="176" cy="338" r="11" fill={`url(#orbB-${id})`} />
      <circle cx="208" cy="382" r="10.5" fill={`url(#orbR-${id})`} />
      <circle cx="92" cy="390" r="10.5" fill={`url(#orbG-${id})`} />

      {/* Twinkling fairy lights */}
      {[
        [114, 152, '#FFF6C2', '0s'],
        [146, 158, '#FFFFFF', '0.6s'],
        [82, 224, '#FFE07D', '1.1s'],
        [164, 218, '#FFF6C2', '0.3s'],
        [52, 294, '#FFFFFF', '1.4s'],
        [148, 298, '#FFE07D', '0.8s'],
        [198, 302, '#FFF6C2', '0.5s'],
        [44, 366, '#FFE07D', '1.2s'],
        [152, 370, '#FFFFFF', '0.2s'],
        [218, 364, '#FFE07D', '0.9s'],
      ].map(([cx, cy, c, d], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.4" fill={c} className="fairy-bulb" style={{ animationDelay: d }} />
      ))}

      {/* Golden Tree Topper Star */}
      <path
        d="M130 14 L136.5 32 L156 32 L140 43.5 L146 61 L130 50 L114 61 L120 43.5 L104 32 L123.5 32 Z"
        fill="#FFE066"
        stroke="#FFF8D1"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function RealisticSnowman() {
  return (
    <svg className="side-snowman-svg" viewBox="0 0 160 220" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="snowBall" cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EDF5FC" />
          <stop offset="100%" stopColor="#B8D0E4" />
        </radialGradient>
        <linearGradient id="scarfRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E63946" />
          <stop offset="100%" stopColor="#8E0B1D" />
        </linearGradient>
        <linearGradient id="carrot" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF9F1C" />
          <stop offset="100%" stopColor="#D65A00" />
        </linearGradient>
        <linearGradient id="hatBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B3D47" />
          <stop offset="55%" stopColor="#1D1F26" />
          <stop offset="100%" stopColor="#0E1014" />
        </linearGradient>
      </defs>

      {/* Soft shadow under snowman */}
      <ellipse cx="82" cy="204" rx="52" ry="11" fill="rgba(68, 104, 140, 0.34)" />

      {/* Realistic twig arms */}
      <g stroke="#5A351E" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M46 112 L14 88 M24 96 L12 100 M26 98 L26 84" />
        <path d="M116 112 L148 86 M136 96 L150 96 M134 98 L138 82" />
      </g>

      {/* Bottom snow sphere */}
      <circle cx="82" cy="164" r="42" fill="url(#snowBall)" />
      {/* Middle snow sphere */}
      <circle cx="82" cy="112" r="32" fill="url(#snowBall)" />
      {/* Coal buttons */}
      <circle cx="80" cy="106" r="3.4" fill="#1C1E24" />
      <circle cx="80" cy="122" r="3.4" fill="#1C1E24" />
      <circle cx="80" cy="148" r="3.8" fill="#1C1E24" />

      {/* Head snow sphere */}
      <circle cx="82" cy="66" r="24" fill="url(#snowBall)" />
      {/* Rosy cheeks */}
      <circle cx="67" cy="70" r="4.5" fill="rgba(255, 118, 130, 0.34)" />
      <circle cx="94" cy="70" r="4.5" fill="rgba(255, 118, 130, 0.34)" />
      {/* Shiny coal eyes */}
      <circle cx="72" cy="60" r="2.8" fill="#15171C" />
      <circle cx="71" cy="59" r="0.9" fill="#FFFFFF" />
      <circle cx="88" cy="60" r="2.8" fill="#15171C" />
      <circle cx="87" cy="59" r="0.9" fill="#FFFFFF" />
      {/* Carrot nose */}
      <path d="M79 65 L52 70 L79 73 Z" fill="url(#carrot)" />
      {/* Coal smile */}
      <circle cx="70" cy="78" r="1.7" fill="#1D1F26" />
      <circle cx="76" cy="81" r="1.7" fill="#1D1F26" />
      <circle cx="83" cy="81" r="1.7" fill="#1D1F26" />
      <circle cx="89" cy="78" r="1.7" fill="#1D1F26" />

      {/* Fluttering knit crimson scarf */}
      <g className="scarf-tail" style={{ transformOrigin: '62px 92px' }}>
        <path d="M62 92 L46 130 L58 134 L72 95 Z" fill="url(#scarfRed)" />
        <path d="M48 124 L60 128 M51 116 L63 120" stroke="#F8DF95" strokeWidth="1.6" opacity="0.7" />
      </g>
      <path d="M56 86 Q 82 98 108 86 L108 98 Q 82 110 56 98 Z" fill="url(#scarfRed)" />

      {/* Classic Wool Top Hat with Snow Dusting */}
      <g transform="rotate(-6 82 44)">
        <ellipse cx="82" cy="46" rx="28" ry="6.5" fill="url(#hatBody)" />
        <rect x="62" y="14" width="40" height="33" rx="4" fill="url(#hatBody)" />
        <rect x="62" y="38" width="40" height="7" fill="#C8102E" />
        {/* Real snow frosting on top hat brim & crown */}
        <path d="M62 17 Q 76 8 92 16 Q 99 12 102 18 Q 86 22 62 18 Z" fill="#FFFFFF" />
        <path d="M58 45 Q 68 41 78 46 Q 68 49 58 47 Z" fill="rgba(255,255,255,0.88)" />
      </g>
    </svg>
  );
}

/**
 * Bottom snow-ground scene: snow-frozen pine trees on BOTH sides,
 * realistic snowman, articulated running reindeer & thick rolling snowdrifts!
 */
export function FestiveSideBackdrop({ occasion = 'christmas' }) {
  if (occasion !== 'christmas') return null;

  return (
    <div className="christmas-snow-ground" aria-hidden="true">
      {/* Snow-frozen evergreen trees framing left & right edges */}
      <FrostedPineTree side="left" />
      <FrostedPineTree side="right" />

      {/* Realistic snowman standing in the snowdrift */}
      <RealisticSnowman />

      {/* Running reindeer happily galloping across the snowy bottom hills */}
      <div className="ground-deer-runner runner-one">
        <RunningReindeer scale={0.96} delay="0s" />
      </div>
      <div className="ground-deer-runner runner-two">
        <RunningReindeer scale={0.82} glowNose delay="0.22s" />
      </div>

      {/* Soft fallen snow bank along the very bottom edge */}
      <svg className="snow-ground-svg" viewBox="0 0 1440 110" fill="none" preserveAspectRatio="none">
        <path
          d="M0 54 Q 180 20, 390 48 T 820 38 T 1220 50 Q 1350 32, 1440 46 L1440 110 L0 110 Z"
          fill="rgba(216, 234, 248, 0.72)"
        />
        <path
          d="M0 70 Q 220 42, 480 64 T 980 54 T 1440 68 L1440 110 L0 110 Z"
          fill="rgba(255, 255, 255, 0.96)"
        />
      </svg>
    </div>
  );
}

export function CardTopCrest({ occasion = 'christmas' }) {
  const isChristmas = occasion === 'christmas';

  if (isChristmas) {
    return (
      <div className="card-top-crest is-christmas" aria-hidden="true">
        <svg width="210" height="40" viewBox="0 0 210 40" fill="none">
          <path d="M10 20 H70 M140 20 H200" stroke="#C9A24B" strokeWidth="1.1" strokeLinecap="round" opacity="0.85" />
          <path d="M105 21 C 94 12, 81 9, 72 16 C 78 23, 92 25, 105 21 Z" fill="#147A4B" stroke="#084027" strokeWidth="0.9" />
          <path d="M105 21 C 116 12, 129 9, 138 16 C 132 23, 118 25, 105 21 Z" fill="#147A4B" stroke="#084027" strokeWidth="0.9" />
          <path d="M105 18 C 95 7, 85 11, 90 20 C 93 25, 101 23, 105 20 Z" fill="#D62839" />
          <path d="M105 18 C 115 7, 125 11, 120 20 C 117 25, 109 23, 105 20 Z" fill="#D62839" />
          <path d="M103 23 L96 36 L102 32 L105 25 Z" fill="#9E0B1D" />
          <path d="M107 23 L114 36 L108 32 L105 25 Z" fill="#9E0B1D" />
          <circle cx="105" cy="19" r="3.8" fill="#FF4D5E" stroke="#FCE7A2" strokeWidth="0.9" />
          <circle cx="64" cy="20" r="2.4" fill="#D62839" />
          <circle cx="146" cy="20" r="2.4" fill="#D62839" />
        </svg>
      </div>
    );
  }

  return (
    <div className="card-top-crest is-new-year" aria-hidden="true">
      <svg width="210" height="40" viewBox="0 0 210 40" fill="none">
        <path d="M10 20 H74 M136 20 H200" stroke="#D9A436" strokeWidth="1.1" strokeLinecap="round" opacity="0.88" />
        <path d="M105 3 L108.5 15 L121 20 L108.5 25 L105 37 L101.5 25 L89 20 L101.5 15 Z" fill="#F5C84B" stroke="#A87E29" strokeWidth="0.8" />
        <circle cx="105" cy="20" r="4.2" fill="#FFFFFF" />
        <circle cx="105" cy="20" r="2" fill="#FF4D94" />
        <path d="M78 16 L81.5 20 L78 24 L74.5 20 Z" fill="#00C4E8" />
        <path d="M132 16 L135.5 20 L132 24 L128.5 20 Z" fill="#9D4EDD" />
      </svg>
    </div>
  );
}

export function CornerFlourish({ occasion = 'christmas', position = 'top-left', className = '' }) {
  const isChristmas = occasion === 'christmas';
  const transforms = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      className={`corner-flourish corner-${position} ${className}`}
      style={{ transform: transforms[position] }}
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      {isChristmas ? (
        <>
          <path d="M3 58 C5 29, 23 10, 58 3" stroke="#C9A24B" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M10 39 C5 31, 9 23, 19 22 C18 29, 15 35, 10 39 Z" fill="#147A4B" fillOpacity="0.34" stroke="#147A4B" strokeWidth="1.1" />
          <path d="M24 23 C24 14, 31 9, 40 11 C36 18, 29 21, 24 23 Z" fill="#147A4B" fillOpacity="0.34" stroke="#147A4B" strokeWidth="1.1" />
          <circle cx="15" cy="15" r="3" fill="#D62839" />
          <circle cx="23" cy="12" r="2.4" fill="#FF4D5E" />
          <circle cx="12" cy="23" r="2.2" fill="#F5C84B" />
        </>
      ) : (
        <>
          <path d="M3 54 V3 H54" stroke="#D9A436" strokeWidth="1.3" />
          <path d="M10 38 V10 H38" stroke="#9D4EDD" strokeWidth="0.9" opacity="0.65" />
          <path d="M17 9 L18.6 15.4 L25 17 L18.6 18.6 L17 25 L15.4 18.6 L9 17 L15.4 15.4 Z" fill="#F5C84B" />
          <circle cx="44" cy="10" r="2" fill="#FF4D94" />
          <circle cx="10" cy="44" r="2" fill="#00C4E8" />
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
      <svg width="38" height="14" viewBox="0 0 38 14" fill="none">
        {isChristmas ? (
          <>
            <path d="M19 1 L20.8 5.4 L25 7 L20.8 8.6 L19 13 L17.2 8.6 L13 7 L17.2 5.4 Z" fill="#C9A24B" />
            <circle cx="6" cy="7" r="2.2" fill="#D62839" />
            <circle cx="32" cy="7" r="2.2" fill="#D62839" />
          </>
        ) : (
          <>
            <path d="M19 1 L21 5.2 L25 7 L21 8.8 L19 13 L17 8.8 L13 7 L17 5.2 Z" fill="#F5C84B" />
            <path d="M6 4 L7 6 L9 7 L7 8 L6 10 L5 8 L3 7 L5 6 Z" fill="#FF4D94" />
            <path d="M32 4 L33 6 L35 7 L33 8 L32 10 L31 8 L29 7 L31 6 Z" fill="#00C4E8" />
          </>
        )}
      </svg>
      <span className="divider-line right" />
    </div>
  );
}

export function SantaCap() {
  return null;
}
