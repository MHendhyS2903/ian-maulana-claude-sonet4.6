'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'

const songs = [
  { title: '503', duration: '3:41', g1: '#4A2810', g2: '#1A0805', content: 'text' },
  { title: 'Derana', duration: '4:28', g1: '#1A0F2E', g2: '#08050F', content: 'moon' },
  { title: 'roam n follow u', duration: '3:49', g1: '#0A1520', g2: '#050A10', content: 'stars' },
  { title: 'like im in heaven', duration: '3:57', g1: '#2A1018', g2: '#100508', content: 'wave' },
  { title: 'Puri, Sayang', duration: '4:12', g1: '#2A1A08', g2: '#100A03', content: 'geo' },
  { title: 'only fools fall for u', duration: '3:32', g1: '#081A18', g2: '#030D0C', content: 'line' },
]

function MusicCard({ song, index }: { song: typeof songs[0]; index: number }) {
  return (
    <div
      style={{
        flexShrink: 0,
        width: 200,
        scrollSnapAlign: 'start',
        cursor: 'pointer',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
    >
      {/* Thumbnail */}
      <div style={{ position: 'relative', width: 200, height: 200, borderRadius: 4, overflow: 'hidden', border: '1px solid transparent' }}>
        <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`sg${index}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={song.g1} />
              <stop offset="100%" stopColor={song.g2} />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill={`url(#sg${index})`} />
          {song.content === 'text' && (
            <text x="100" y="118" fontFamily="Georgia" fontSize="72" fontWeight="900" textAnchor="middle" fill="#C9A84C" opacity="0.75">503</text>
          )}
          {song.content === 'moon' && (
            <path d="M120 60 Q140 100 120 140 Q80 145 65 110 Q55 80 80 60 Q95 50 120 60 Z M120 60 Q105 85 108 110 Q95 125 78 118" fill="#5A3090" opacity="0.5" />
          )}
          {song.content === 'stars' && (
            <>
              {[...Array(12)].map((_, i) => (
                <circle key={i} cx={20 + (i * 15) % 170} cy={20 + (i * 13) % 160} r="1.5" fill="#C9A84C" opacity={0.2 + (i % 4) * 0.15} />
              ))}
              <path d="M20 140 Q60 130 100 135 Q140 140 180 132" stroke="#3A6090" strokeWidth="1" fill="none" opacity="0.3" />
            </>
          )}
          {song.content === 'wave' && (
            <path d="M10 100 Q30 75 50 100 Q70 125 90 100 Q110 75 130 100 Q150 125 170 100 Q190 75 200 100" stroke="#8A4060" strokeWidth="2" fill="none" opacity="0.4" />
          )}
          {song.content === 'geo' && (
            <>
              <polygon points="100,50 140,120 60,120" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.25" />
              <polygon points="100,70 130,120 70,120" fill="#C9A84C" opacity="0.08" />
            </>
          )}
          {song.content === 'line' && (
            <>
              <line x1="30" y1="90" x2="170" y2="90" stroke="#2A6060" strokeWidth="1" opacity="0.3" />
              <line x1="30" y1="100" x2="170" y2="100" stroke="#2A6060" strokeWidth="0.5" opacity="0.2" />
              <line x1="30" y1="110" x2="170" y2="110" stroke="#2A6060" strokeWidth="0.5" opacity="0.15" />
            </>
          )}
        </svg>
        {/* Play button */}
        <button style={{
          position: 'absolute',
          bottom: 10,
          left: 10,
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: 'rgba(242,234,216,0.15)',
          border: '1px solid rgba(242,234,216,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: '#F2EAD8',
          fontSize: 12,
        }}>▶</button>
        {/* Duration */}
        <span style={{
          position: 'absolute',
          bottom: 12,
          right: 10,
          fontFamily: 'var(--font-body)',
          fontSize: 11,
          color: '#8A7E70',
        }}>{song.duration}</span>
      </div>
      {/* Title */}
      <div style={{
        fontFamily: 'var(--font-body)',
        fontSize: 13,
        color: '#F2EAD8',
        fontWeight: 500,
        marginTop: 10,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}>{song.title}</div>
    </div>
  )
}

const filters = ['ALL', 'SINGLES', 'EP', 'ALBUMS']

export default function MusicCatalog() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 220, behavior: 'smooth' })
    }
  }

  return (
    <section style={{ background: '#080705', padding: '80px 0' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 6%',
          marginBottom: 40,
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '0.2em', fontWeight: 600, color: '#F2EAD8', textTransform: 'uppercase' }}>
            Music Catalog
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {filters.map((f, i) => (
              <span key={f} style={{
                fontFamily: 'var(--font-body)',
                fontSize: 11,
                color: i === 0 ? '#0D0B09' : '#8A7E70',
                background: i === 0 ? '#F2EAD8' : 'transparent',
                borderRadius: 12,
                padding: i === 0 ? '4px 12px' : undefined,
                cursor: 'pointer',
                letterSpacing: '0.05em',
              }}>{f}</span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button style={{ border: '1px solid #2E2820', color: '#8A7E70', borderRadius: 16, padding: '4px 14px', fontFamily: 'var(--font-body)', fontSize: 11, background: 'transparent', cursor: 'pointer' }}>
            VIEW ALL
          </button>
          <button onClick={() => scroll(-1)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #2E2820', background: 'transparent', color: '#8A7E70', cursor: 'pointer', fontSize: 12 }}>‹</button>
          <button onClick={() => scroll(1)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #2E2820', background: 'transparent', color: '#8A7E70', cursor: 'pointer', fontSize: 12 }}>›</button>
        </div>
      </motion.div>

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="hide-scrollbar"
        style={{
          display: 'flex',
          gap: 20,
          padding: '0 6% 20px',
          overflowX: 'scroll',
          scrollSnapType: 'x mandatory',
        }}
      >
        {songs.map((song, i) => (
          <MusicCard key={song.title} song={song} index={i} />
        ))}
      </div>
    </section>
  )
}
