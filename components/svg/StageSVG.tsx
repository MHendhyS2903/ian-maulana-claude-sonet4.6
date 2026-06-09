export default function StageSVG() {
  return (
    <svg width="200" height="180" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="spotlight1" cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor="#F2EAD8" stopOpacity="0.15" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <radialGradient id="spotlight2" cx="30%" cy="0%" r="60%">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.1" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <rect width="200" height="180" fill="#0A0806" rx="4" />
      {/* Stage floor */}
      <rect x="0" y="130" width="200" height="50" fill="#120E08" />
      {/* Stage edge highlight */}
      <line x1="0" y1="130" x2="200" y2="130" stroke="#C9A84C" strokeWidth="1" opacity="0.2" />
      {/* Spotlight beams */}
      <path d="M100 0 L60 130 L140 130 Z" fill="url(#spotlight1)" />
      <path d="M60 0 L20 130 L100 130 Z" fill="url(#spotlight2)" />
      {/* Spotlight fixtures top */}
      <rect x="88" y="2" width="24" height="8" rx="2" fill="#1C1814" />
      <circle cx="100" cy="6" r="4" fill="#C9A84C" opacity="0.6" />
      <rect x="42" y="2" width="20" height="7" rx="2" fill="#1C1814" />
      <circle cx="52" cy="5" r="3" fill="#C9A84C" opacity="0.4" />
      {/* Stool on stage */}
      {/* Seat */}
      <ellipse cx="100" cy="100" rx="18" ry="5" fill="#2A1E0E" />
      {/* Legs */}
      <line x1="86" y1="102" x2="82" y2="130" stroke="#1C1410" strokeWidth="2" />
      <line x1="114" y1="102" x2="118" y2="130" stroke="#1C1410" strokeWidth="2" />
      <line x1="90" y1="102" x2="86" y2="130" stroke="#1C1410" strokeWidth="1.5" />
      <line x1="110" y1="102" x2="114" y2="130" stroke="#1C1410" strokeWidth="1.5" />
      {/* Cross bar */}
      <line x1="84" y1="118" x2="116" y2="118" stroke="#1C1410" strokeWidth="1.5" />
    </svg>
  )
}
