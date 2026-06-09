'use client'
import { motion } from 'framer-motion'
import AlbumArtSVG from './svg/AlbumArtSVG'
import NotebookPageSVG from './svg/NotebookPageSVG'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 },
}

export default function LatestRelease() {
  return (
    <section style={{ background: '#F2EAD8', padding: '80px 6%' }}>
      <motion.div
        {...fadeUp}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 48,
          alignItems: 'center',
          maxWidth: 1100,
          margin: '0 auto',
        }}
      >
        {/* Album Art */}
        <div style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.25)', borderRadius: 4, overflow: 'hidden', maxWidth: 280 }}>
          <AlbumArtSVG size={280} />
        </div>

        {/* Info */}
        <div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.2em', color: '#8A7E70', marginBottom: 8 }}>LATEST RELEASE</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 56, fontWeight: 700, color: '#1A1612', lineHeight: 1 }}>503</div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#8A7E70', margin: '8px 0 16px' }}>2023 · SINGLE</div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: '#3D3028', lineHeight: 1.6, maxWidth: 340 }}>
            A song about memories that refuse to leave.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
            <button style={{
              background: '#1DB954',
              color: 'white',
              borderRadius: 20,
              padding: '10px 20px',
              fontFamily: 'var(--font-body)',
              fontSize: 12,
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}>
              🎵 LISTEN ON SPOTIFY
            </button>
            <button style={{
              background: '#FF0000',
              color: 'white',
              borderRadius: 20,
              padding: '10px 20px',
              fontFamily: 'var(--font-body)',
              fontSize: 12,
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}>
              ▶ WATCH ON YOUTUBE
            </button>
          </div>
        </div>

        {/* Notebook */}
        <div style={{ transform: 'rotate(1.5deg)', maxWidth: 300 }}>
          <NotebookPageSVG />
        </div>
      </motion.div>
    </section>
  )
}
