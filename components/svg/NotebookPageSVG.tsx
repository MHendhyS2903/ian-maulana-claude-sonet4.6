export default function NotebookPageSVG() {
  const lineY = [50, 74, 98, 122, 146, 170, 194, 218, 242, 266]
  return (
    <svg width="280" height="310" viewBox="0 0 280 310" xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(3px 6px 20px rgba(0,0,0,0.15))' }}>
      <defs>
        <filter id="paperShadow">
          <feDropShadow dx="2" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.12" />
        </filter>
      </defs>
      {/* Paper base */}
      <path d="M20 8 C20 4 24 2 28 2 L272 2 C276 2 278 4 278 8 L278 302 C278 306 276 308 272 308 L24 308 C24 308 18 306 16 300 L12 280 C8 240 10 160 20 40 Z"
        fill="#FAF4E8" />
      {/* Spiral binding dots */}
      {[30, 60, 90, 120, 150, 180, 210, 240, 270].map((y, i) => (
        <g key={i}>
          <circle cx="20" cy={y} r="6" fill="#E8E0CC" stroke="#C8B898" strokeWidth="1" />
          <circle cx="20" cy={y} r="3" fill="#FAF4E8" />
        </g>
      ))}
      {/* Margin line */}
      <line x1="40" y1="2" x2="40" y2="308" stroke="#D4C9B0" strokeWidth="0.8" opacity="0.6" />
      {/* Horizontal lines */}
      {lineY.map((y, i) => (
        <line key={i} x1="40" y1={y} x2="270" y2={y} stroke="#D4C9B0" strokeWidth="0.7" />
      ))}

      {/* Handwritten text */}
      <text x="50" y="82" fontFamily="'Dancing Script', cursive" fontSize="18" fill="#3D2E1A" opacity="0.9">Kau masih</text>
      <text x="50" y="110" fontFamily="'Dancing Script', cursive" fontSize="18" fill="#3D2E1A" opacity="0.9">di sini, dalam</text>
      <text x="50" y="138" fontFamily="'Dancing Script', cursive" fontSize="18" fill="#3D2E1A" opacity="0.9">setiap 503</text>
      <text x="50" y="166" fontFamily="'Dancing Script', cursive" fontSize="18" fill="#3D2E1A" opacity="0.9">yang ku lewati.</text>

      {/* Dried flower decoration top right */}
      <g transform="translate(190, 10)">
        {/* Main stem */}
        <path d="M40 5 C38 30 35 60 30 90" stroke="#8B6914" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Branch 1 */}
        <path d="M38 25 C50 20 58 18 62 22" stroke="#8B6914" strokeWidth="0.8" fill="none" />
        <ellipse cx="62" cy="21" rx="5" ry="3" fill="#C4A35A" opacity="0.8" transform="rotate(-20 62 21)" />
        {/* Branch 2 */}
        <path d="M36 40 C26 35 18 34 14 38" stroke="#8B6914" strokeWidth="0.8" fill="none" />
        <ellipse cx="13" cy="37" rx="5" ry="3" fill="#C4A35A" opacity="0.7" transform="rotate(15 13 37)" />
        {/* Branch 3 */}
        <path d="M34 60 C46 55 52 52 54 56" stroke="#8B6914" strokeWidth="0.8" fill="none" />
        <ellipse cx="54" cy="55" rx="4" ry="2.5" fill="#C4A35A" opacity="0.75" transform="rotate(-10 54 55)" />
        {/* Branch 4 */}
        <path d="M32 75 C22 68 15 66 12 70" stroke="#8B6914" strokeWidth="0.8" fill="none" />
        <ellipse cx="11" cy="69" rx="4" ry="2.5" fill="#C4A35A" opacity="0.65" transform="rotate(20 11 69)" />
        {/* Small leaves on main stem */}
        <ellipse cx="39" cy="50" rx="3" ry="2" fill="#A07820" opacity="0.6" transform="rotate(-30 39 50)" />
        <ellipse cx="37" cy="70" rx="3" ry="1.8" fill="#A07820" opacity="0.5" transform="rotate(25 37 70)" />
      </g>
    </svg>
  )
}
