const configs = [
  { g1: '#1A1208', g2: '#0A0804', label: 'Studio' },
  { g1: '#0A0820', g2: '#040410', label: 'Live' },
  { g1: '#1A1008', g2: '#0A0804', label: 'BTS' },
  { g1: '#080D1A', g2: '#040608', label: 'Outdoor' },
]

export default function GalleryThumbSVG({ index = 0 }: { index?: number }) {
  const c = configs[index % configs.length]
  return (
    <svg width="140" height="110" viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', borderRadius: 4 }}>
      <defs>
        <linearGradient id={`gth${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c.g1} />
          <stop offset="100%" stopColor={c.g2} />
        </linearGradient>
      </defs>
      <rect width="140" height="110" rx="4" fill={`url(#gth${index})`} />
      {index === 0 && (
        /* Studio: microphone + desk */
        <>
          <ellipse cx="70" cy="40" rx="12" ry="18" fill="#2A1E0E" opacity="0.7" stroke="#C9A84C" strokeWidth="0.5" strokeOpacity="0.2" />
          <line x1="70" y1="58" x2="70" y2="80" stroke="#2A1E0E" strokeWidth="2" />
          <path d="M55 80 L85 80" stroke="#2A1E0E" strokeWidth="2" />
          <ellipse cx="70" cy="50" rx="25" ry="15" fill="#C9A84C" opacity="0.05" />
        </>
      )}
      {index === 1 && (
        /* Concert: crowd + lights */
        <>
          {[...Array(20)].map((_, j) => (
            <circle key={j} cx={10 + (j % 5) * 26} cy={55 + Math.floor(j / 5) * 12} r="1.5" fill="#F2EAD8" opacity={0.1 + (j % 4) * 0.1} />
          ))}
          <ellipse cx="70" cy="20" rx="30" ry="15" fill="#C9A84C" opacity="0.08" />
          <line x1="70" y1="0" x2="55" y2="45" stroke="#F2EAD8" strokeWidth="0.5" opacity="0.15" />
          <line x1="70" y1="0" x2="85" y2="45" stroke="#F2EAD8" strokeWidth="0.5" opacity="0.15" />
        </>
      )}
      {index === 2 && (
        /* BTS: 2 people */
        <>
          <ellipse cx="50" cy="45" rx="10" ry="14" fill="#2A1A08" opacity="0.65" />
          <path d="M40 59 L50 85 L60 59" fill="#2A1A08" opacity="0.6" />
          <ellipse cx="90" cy="48" rx="10" ry="14" fill="#2A1A08" opacity="0.65" />
          <path d="M80 62 L90 85 L100 62" fill="#2A1A08" opacity="0.6" />
        </>
      )}
      {index === 3 && (
        /* Outdoor: night sky + silhouette */
        <>
          {[...Array(8)].map((_, j) => (
            <circle key={j} cx={20 + j * 15} cy={15 + (j % 3) * 8} r="1" fill="#F2EAD8" opacity={0.3 + (j % 2) * 0.2} />
          ))}
          <ellipse cx="70" cy="70" rx="12" ry="22" fill="#120A04" opacity="0.8" />
          <path d="M58 92 L70 110 L82 92" fill="#120A04" opacity="0.7" />
          <path d="M0 85 Q35 78 70 82 Q105 86 140 80 L140 110 L0 110 Z" fill="#0A0806" opacity="0.5" />
        </>
      )}
      {/* Subtle overlay */}
      <rect width="140" height="110" rx="4" fill="#000" opacity="0.15" />
    </svg>
  )
}
