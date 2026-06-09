'use client'
export default function WaveformSVG() {
  const bars = [
    { delay: '0s', duration: '0.8s' },
    { delay: '0.1s', duration: '1.0s' },
    { delay: '0.2s', duration: '0.7s' },
    { delay: '0.15s', duration: '0.9s' },
    { delay: '0.05s', duration: '1.1s' },
    { delay: '0.25s', duration: '0.75s' },
    { delay: '0.1s', duration: '0.85s' },
    { delay: '0.3s', duration: '0.95s' },
  ]
  return (
    <svg width="80" height="24" viewBox="0 0 80 24" xmlns="http://www.w3.org/2000/svg">
      {bars.map((bar, i) => (
        <rect
          key={i}
          x={i * 10 + 2}
          y="2"
          width="6"
          height="20"
          rx="3"
          fill="#C9A84C"
          style={{
            transformOrigin: `${i * 10 + 5}px 12px`,
            animation: `wave ${bar.duration} ${bar.delay} ease-in-out infinite alternate`,
          }}
        />
      ))}
    </svg>
  )
}
