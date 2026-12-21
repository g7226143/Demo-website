export function TrophyFallback({ compact = false }) {
  return (
    <div
      className="trophy-fallback"
      role="img"
      aria-label="Championship academic gold trophy and medals symbolizing excellence"
    >
      <svg
        viewBox="0 0 420 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="trophy-fallback__svg"
      >
        <defs>
          <linearGradient id="goldTrophy" x1="140" y1="60" x2="280" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5DC9B" />
            <stop offset="48%" stopColor="#DDA94B" />
            <stop offset="100%" stopColor="#9A6918" />
          </linearGradient>
          <linearGradient id="silverMedal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EEF2F7" />
            <stop offset="100%" stopColor="#98A5B8" />
          </linearGradient>
        </defs>

        {/* Ground Studio Shadow */}
        <ellipse cx="210" cy="396" rx="112" ry="12" fill="rgba(4, 8, 18, 0.55)" />

        {/* Left Supporting Gold Medal */}
        {!compact && (
          <g transform="translate(88, 148) rotate(-8)">
            <path d="M-12 -64 L0 -20 L12 -64" stroke="#162952" strokeWidth="14" strokeLinecap="round" />
            <circle cx="0" cy="0" r="28" fill="url(#goldTrophy)" stroke="#F6E3B4" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="20" stroke="rgba(43,27,4,0.35)" strokeWidth="1" />
            <polygon points="0,-11 3,-3 11,-3 5,2 7,10 0,5 -7,10 -5,2 -11,-3 -3,-3" fill="#FFF2D6" />
          </g>
        )}

        {/* Right Supporting Silver Medal */}
        {!compact && (
          <g transform="translate(332, 206) rotate(7)">
            <path d="M-11 -60 L0 -18 L11 -60" stroke="#521B28" strokeWidth="13" strokeLinecap="round" />
            <circle cx="0" cy="0" r="25" fill="url(#silverMedal)" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="18" stroke="rgba(16,27,53,0.3)" strokeWidth="1" />
            <polygon points="0,-9 2.5,-2.5 9,-2.5 4,1.8 6,8.5 0,4.5 -6,8.5 -4,1.8 -9,-2.5 -2.5,-2.5" fill="#FFFFFF" />
          </g>
        )}

        {/* Central Trophy Handles */}
        <path
          d="M150 112 C108 110, 96 156, 118 192 C132 214, 162 222, 184 222"
          stroke="url(#goldTrophy)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M270 112 C312 110, 324 156, 302 192 C288 214, 258 222, 236 222"
          stroke="url(#goldTrophy)"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Chalice Cup */}
        <path
          d="M144 92 H276 C272 174, 246 224, 210 232 C174 224, 148 174, 144 92 Z"
          fill="url(#goldTrophy)"
          stroke="#F8E4B5"
          strokeWidth="1.5"
        />
        <ellipse cx="210" cy="92" rx="66" ry="10" fill="#BA8528" stroke="#F8E4B5" strokeWidth="1.5" />

        {/* Stem & Knop */}
        <path d="M198 230 H222 L228 296 H192 Z" fill="url(#goldTrophy)" />
        <ellipse cx="210" cy="260" rx="20" ry="10" fill="#F2D28B" stroke="#9A6918" strokeWidth="1" />
        <path d="M168 308 C184 294, 236 294, 252 308 Z" fill="url(#goldTrophy)" />

        {/* Plinth Base */}
        <rect x="150" y="308" width="120" height="68" rx="4" fill="#0E172B" stroke="rgba(242,239,231,0.22)" strokeWidth="1.2" />
        <rect x="166" y="328" width="88" height="26" rx="2" fill="url(#goldTrophy)" />
      </svg>
    </div>
  );
}

export default TrophyFallback;
