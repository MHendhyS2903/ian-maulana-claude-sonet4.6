interface PolaroidSVGProps {
  rotate?: number
  gradientFrom?: string
  gradientTo?: string
  label?: string
}

export default function PolaroidSVG({
  rotate = 5,
  gradientFrom = '#1A1208',
  gradientTo = '#080604',
  label = ''
}: PolaroidSVGProps) {
  return (
    <svg width="110" height="130" viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `rotate(${rotate}deg)`, filter: 'drop-shadow(2px 4px 12px rgba(0,0,0,0.4))' }}>
      <defs>
        <linearGradient id={`polBg${rotate}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={gradientFrom} />
          <stop offset="100%" stopColor={gradientTo} />
        </linearGradient>
      </defs>
      {/* White frame */}
      <rect width="110" height="130" rx="2" fill="#F8F4EE" />
      {/* Photo area */}
      <rect x="8" y="8" width="94" height="86" rx="1" fill={`url(#polBg${rotate})`} />
      {/* Photo content - subtle figure */}
      <ellipse cx="55" cy="45" rx="15" ry="18" fill="#2A1A08" opacity="0.6" />
      <path d="M40 72 L55 86 L70 72" fill="#2A1A08" opacity="0.5" />
      {/* Label area */}
      <rect x="0" y="100" width="110" height="30" fill="#F8F4EE" />
      {label && (
        <text x="55" y="118" fontFamily="'Dancing Script', cursive" fontSize="11" fill="#6B5040" textAnchor="middle" opacity="0.8">{label}</text>
      )}
    </svg>
  )
}
