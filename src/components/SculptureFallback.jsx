export function SculptureFallback({ compact = false }) {
  return (
    <div
      className="sculpture-fallback"
      role="img"
      aria-label="Abstract translucent lavender and periwinkle sculpture with pearl spheres and orbital rings"
    >
      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sculpture-fallback__svg"
      >
        <defs>
          <radialGradient id="pearlGrad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#DCE6FC" />
            <stop offset="100%" stopColor="#A9B8EC" />
          </radialGradient>
          <linearGradient id="ribbonGrad" x1="120" y1="50" x2="300" y2="370" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C7B9F2" stopOpacity="0.1" />
            <stop offset="35%" stopColor="#C7B9F2" stopOpacity="0.52" />
            <stop offset="68%" stopColor="#A9B8EC" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#A9B8EC" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Orbital Rings */}
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="78"
          transform="rotate(-32 210 210)"
          stroke="rgba(169, 184, 236, 0.72)"
          strokeWidth="1.4"
        />
        {!compact && (
          <ellipse
            cx="210"
            cy="210"
            rx="140"
            ry="66"
            transform="rotate(26 210 210)"
            stroke="rgba(199, 185, 242, 0.62)"
            strokeWidth="1.2"
          />
        )}

        {/* Flowing Satin Ribbon */}
        <path
          d="M175 365 C115 295, 130 220, 208 188 C286 156, 294 92, 224 46 C172 82, 165 148, 222 192 C284 240, 272 315, 175 365 Z"
          fill="url(#ribbonGrad)"
          stroke="rgba(255, 255, 255, 0.65)"
          strokeWidth="1.2"
        />

        {/* Central & Satellite Pearl Spheres */}
        <circle cx="212" cy="210" r="56" fill="url(#pearlGrad)" />
        <circle cx="310" cy="146" r="24" fill="url(#pearlGrad)" />
        <circle cx="110" cy="288" r="20" fill="url(#pearlGrad)" />
        {!compact && <circle cx="298" cy="302" r="17" fill="url(#pearlGrad)" />}
      </svg>
    </div>
  );
}

export default SculptureFallback;
