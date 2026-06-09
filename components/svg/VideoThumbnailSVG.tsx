interface VideoThumbnailSVGProps {
  title?: string
  small?: boolean
  gradient?: [string, string]
}

export default function VideoThumbnailSVG({
  title = 'Derana',
  small = false,
  gradient = ['#1A0F2E', '#08050F'],
}: VideoThumbnailSVGProps) {
  const w = small ? 64 : 400
  const h = small ? 48 : 225
  const playR = small ? 12 : 28
  const playSize = small ? 8 : 20

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', borderRadius: small ? 3 : 6 }}>
      <defs>
        <linearGradient id={`vtg_${title.replace(/\s/g, '')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={gradient[0]} />
          <stop offset="100%" stopColor={gradient[1]} />
        </linearGradient>
        <linearGradient id={`vtgOverlay_${title.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#vtg_${title.replace(/\s/g, '')})`} />
      {/* Subtle scene */}
      {!small && (
        <>
          <ellipse cx={w * 0.6} cy={h * 0.4} rx={w * 0.2} ry={h * 0.25} fill="#C9A84C" opacity="0.05" />
          <ellipse cx={w * 0.4} cy={h * 0.5} rx={w * 0.12} ry={h * 0.35} fill="#8A5EC8" opacity="0.08" />
        </>
      )}
      <rect width={w} height={h} fill={`url(#vtgOverlay_${title.replace(/\s/g, '')})`} />
      {/* Play button */}
      <circle cx={w / 2} cy={h / 2} r={playR} fill={small ? 'rgba(242,234,216,0.2)' : 'rgba(201,168,76,0.88)'} />
      <polygon
        points={`${w / 2 - playSize * 0.4},${h / 2 - playSize * 0.5} ${w / 2 + playSize * 0.6},${h / 2} ${w / 2 - playSize * 0.4},${h / 2 + playSize * 0.5}`}
        fill={small ? '#F2EAD8' : '#0D0B09'}
      />
      {/* Title (large only) */}
      {!small && (
        <text x="16" y={h - 16} fontFamily="'Playfair Display', Georgia, serif" fontSize="20" fontWeight="700" fill="#F2EAD8">{title}</text>
      )}
    </svg>
  )
}
