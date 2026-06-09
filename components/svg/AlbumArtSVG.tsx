interface AlbumArtSVGProps {
  size?: number
  mini?: boolean
}

export default function AlbumArtSVG({ size = 280, mini = false }: AlbumArtSVGProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="albumBg" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#5A3218" />
          <stop offset="50%" stopColor="#2E1808" />
          <stop offset="100%" stopColor="#120804" />
        </radialGradient>
        <radialGradient id="albumVignette" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.6" />
        </radialGradient>
        <filter id="albumGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <rect width="280" height="280" rx={mini ? 4 : 4} fill="url(#albumBg)" />
      {/* Subtle texture lines */}
      <line x1="0" y1="70" x2="280" y2="70" stroke="#C9A84C" strokeWidth="0.3" opacity="0.1" />
      <line x1="0" y1="140" x2="280" y2="140" stroke="#C9A84C" strokeWidth="0.3" opacity="0.1" />
      <line x1="0" y1="210" x2="280" y2="210" stroke="#C9A84C" strokeWidth="0.3" opacity="0.1" />
      {/* Big text 503 */}
      <text
        x="140" y="168"
        fontFamily="Georgia, serif"
        fontSize="100"
        fontWeight="900"
        textAnchor="middle"
        fill="#C9A84C"
        opacity="0.85"
        letterSpacing="-4"
      >503</text>
      {/* Artist name bottom */}
      <text
        x="20" y="262"
        fontFamily="Georgia, serif"
        fontSize="12"
        fontWeight="400"
        fill="#F2EAD8"
        opacity="0.7"
        letterSpacing="2"
      >IAN MAULANA</text>
      {/* Vignette */}
      <rect width="280" height="280" fill="url(#albumVignette)" />
      {/* Grain */}
      <rect width="280" height="280" fill="#C9A84C" opacity="0.03" filter="url(#albumGrain)" />
    </svg>
  )
}
