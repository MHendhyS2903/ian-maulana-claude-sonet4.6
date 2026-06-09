export default function StickyNoteSVG() {
  return (
    <svg width="140" height="90" viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(1px 3px 8px rgba(0,0,0,0.15))' }}>
      {/* Sticky note background */}
      <rect width="140" height="90" rx="2" fill="#F5E6A3" />
      {/* Top fold shadow */}
      <path d="M0 0 L140 0 L140 6 Q70 9 0 6 Z" fill="#E8D48C" opacity="0.6" />
      {/* Lines on note */}
      <line x1="12" y1="36" x2="128" y2="36" stroke="#D4C080" strokeWidth="0.7" opacity="0.6" />
      <line x1="12" y1="52" x2="128" y2="52" stroke="#D4C080" strokeWidth="0.7" opacity="0.6" />
      <line x1="12" y1="68" x2="128" y2="68" stroke="#D4C080" strokeWidth="0.7" opacity="0.6" />
      {/* Text */}
      <text x="14" y="30" fontFamily="'Dancing Script', cursive" fontSize="14" fill="#5A4A20">&quot;thank you</text>
      <text x="14" y="50" fontFamily="'Dancing Script', cursive" fontSize="14" fill="#5A4A20">for listening. ♡&quot;</text>
    </svg>
  )
}
