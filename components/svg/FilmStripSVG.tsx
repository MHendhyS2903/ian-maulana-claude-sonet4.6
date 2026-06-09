export default function FilmStripSVG() {
  const frames = [
    { g1: '#1A0A20', g2: '#0A0410' }, // concert purple
    { g1: '#1A1206', g2: '#0A0803' }, // studio amber
    { g1: '#061418', g2: '#030A0C' }, // outdoor teal
    { g1: '#180A0A', g2: '#0A0404' }, // warm red
  ]
  return (
    <svg width="90" height="340" viewBox="0 0 90 340" xmlns="http://www.w3.org/2000/svg">
      {/* Film strip base */}
      <rect width="90" height="340" rx="3" fill="#0A0808" />
      {/* Sprocket holes left */}
      {[15, 50, 85, 120, 155, 190, 225, 260, 295, 330].map((y, i) => (
        <rect key={`l${i}`} x="3" y={y - 5} width="10" height="10" rx="2" fill="#1A1410" />
      ))}
      {/* Sprocket holes right */}
      {[15, 50, 85, 120, 155, 190, 225, 260, 295, 330].map((y, i) => (
        <rect key={`r${i}`} x="77" y={y - 5} width="10" height="10" rx="2" fill="#1A1410" />
      ))}
      {/* 4 photo frames */}
      {frames.map((frame, i) => {
        const y = 14 + i * 80
        return (
          <g key={i}>
            <rect x="16" y={y} width="58" height="68" rx="2" fill="#111" />
            <defs>
              <linearGradient id={`fg${i}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={frame.g1} />
                <stop offset="100%" stopColor={frame.g2} />
              </linearGradient>
            </defs>
            <rect x="16" y={y} width="58" height="68" rx="2" fill={`url(#fg${i})`} />
            {/* Scene elements */}
            {i === 0 && (
              /* Concert: dots of light */
              <>
                {[...Array(12)].map((_, j) => (
                  <circle key={j} cx={16 + 8 + (j % 4) * 14} cy={y + 20 + Math.floor(j / 4) * 15} r="1.5" fill="#E8D5A3" opacity={0.3 + (j % 3) * 0.2} />
                ))}
                {/* Stage silhouette */}
                <path d={`M16 ${y + 62} L74 ${y + 62} L74 ${y + 55} C60 ${y + 48} 45 ${y + 45} 30 ${y + 50} Z`} fill="#0A0808" opacity="0.8" />
              </>
            )}
            {i === 1 && (
              /* Studio: desk lamp glow */
              <>
                <ellipse cx="45" cy={y + 35} rx="20" ry="20" fill="#C9A84C" opacity="0.06" />
                <line x1="45" y1={y + 10} x2="45" y2={y + 25} stroke="#C9A84C" strokeWidth="1.5" opacity="0.3" />
                <path d={`M38 ${y + 25} L52 ${y + 25} L52 ${y + 28} L38 ${y + 28} Z`} fill="#C9A84C" opacity="0.25" />
              </>
            )}
            {i === 2 && (
              /* Outdoor: horizon */
              <>
                <rect x="16" y={y + 30} width="58" height="38" rx="0" fill="#0A1218" opacity="0.5" />
                <path d={`M16 ${y + 48} Q35 ${y + 42} 45 ${y + 45} Q55 ${y + 48} 74 ${y + 44} L74 ${y + 68} L16 ${y + 68} Z`} fill="#0A0C10" opacity="0.7" />
                <circle cx="58" cy={y + 20} r="8" fill="#C9A84C" opacity="0.15" />
              </>
            )}
            {i === 3 && (
              /* Warm: solo figure */
              <>
                <ellipse cx="45" cy={y + 30} rx="6" ry="8" fill="#2A1808" />
                <path d={`M39 ${y + 38} L45 ${y + 60} L51 ${y + 38}`} fill="#2A1808" />
              </>
            )}
            {/* White border */}
            <rect x="16" y={y} width="58" height="68" rx="2" fill="none" stroke="#F2EAD8" strokeWidth="0.5" opacity="0.2" />
          </g>
        )
      })}
    </svg>
  )
}
