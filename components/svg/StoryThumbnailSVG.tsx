const configs = [
  { g1: '#2A1808', g2: '#0D0703' },
  { g1: '#180A28', g2: '#080412' },
  { g1: '#081428', g2: '#030810' },
]

export default function StoryThumbnailSVG({ index = 0 }: { index?: number }) {
  const c = configs[index % configs.length]
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, borderRadius: 4 }}>
      <defs>
        <linearGradient id={`stg${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c.g1} />
          <stop offset="100%" stopColor={c.g2} />
        </linearGradient>
      </defs>
      <rect width="80" height="80" rx="4" fill={`url(#stg${index})`} />
      {index === 0 && (
        <>
          <text x="40" y="48" fontFamily="Georgia" fontSize="28" fontWeight="900" textAnchor="middle" fill="#C9A84C" opacity="0.7">503</text>
        </>
      )}
      {index === 1 && (
        <path d="M55 20 Q65 40 55 60 Q45 70 35 60 Q25 50 30 35 Q35 20 50 18 Z" fill="#4A2870" opacity="0.5" />
      )}
      {index === 2 && (
        <>
          {[...Array(6)].map((_, i) => (
            <circle key={i} cx={10 + i * 12} cy={30 + (i % 2) * 15} r="1.5" fill="#C9A84C" opacity="0.4" />
          ))}
          <path d="M10 55 Q40 45 70 55" stroke="#C9A84C" strokeWidth="0.8" fill="none" opacity="0.3" />
        </>
      )}
    </svg>
  )
}
