'use client'
import { motion } from 'framer-motion'
import ArtistHeroSVG from './svg/ArtistHeroSVG'
import WaveformSVG from './svg/WaveformSVG'

function PlatformIcon({ type }: { type: string }) {
  if (type === 'spotify') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M7 9.5C10 8.5 14 8.5 17 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7.5 12.5C10 11.5 13.5 11.5 16 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8.5 15.5C10.5 14.7 13 14.7 15 15.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
  if (type === 'apple') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" opacity="0.8">
      <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.78 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
    </svg>
  )
  if (type === 'youtube') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="5" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9L15 12L10 15V9Z" fill="currentColor" />
    </svg>
  )
  if (type === 'instagram') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  )
  return null
}

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
}

export default function HeroSection() {
  return (
    <section style={{
      position: 'relative',
      height: '100vh',
      minHeight: 600,
      background: 'radial-gradient(ellipse at 65% 45%, #2C1F10 0%, #1A1108 40%, #0D0B09 100%)',
      overflow: 'hidden',
    }}>
      {/* Artist Photo */}
      <div style={{
        position: 'absolute',
        right: 0,
        top: 0,
        width: '58%',
        height: '100%',
      }}>
        <ArtistHeroSVG />
        {/* Left fade overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, #0D0B09 0%, rgba(13,11,9,0.5) 30%, transparent 60%)',
        }} />
      </div>

      {/* Hero content left */}
      <div style={{
        position: 'absolute',
        bottom: '14%',
        left: '6%',
        zIndex: 10,
      }}>
        {/* Tagline handwriting */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: 18,
            color: '#C9A84C',
            lineHeight: 1.4,
            transform: 'rotate(-2deg)',
            marginBottom: 16,
            display: 'inline-block',
          }}
        >
          Music for the nights<br />you can&apos;t put<br />into words.
        </motion.div>

        {/* Name */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(72px, 11vw, 130px)',
            color: '#F2EAD8',
            lineHeight: 0.88,
            letterSpacing: '-0.02em',
          }}>
            IAN<br />MAULANA
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}
        >
          <button style={{
            background: '#C9A84C',
            color: '#0D0B09',
            borderRadius: 24,
            padding: '12px 28px',
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.1em',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}>
            ▶ LISTEN NOW
          </button>
          <button style={{
            background: 'transparent',
            color: '#F2EAD8',
            borderRadius: 24,
            padding: '12px 24px',
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.1em',
            border: '1.5px solid #F2EAD8',
            cursor: 'pointer',
          }}>
            WATCH MUSIC VIDEOS
          </button>
        </motion.div>
      </div>

      {/* Now Playing widget */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        style={{
          position: 'absolute',
          top: '28%',
          right: '4%',
          background: 'rgba(26,22,18,0.75)',
          border: '1px solid #2E2820',
          borderRadius: 4,
          padding: '12px 16px',
          minWidth: 160,
          zIndex: 10,
          backdropFilter: 'blur(8px)',
        }}
      >
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 9, letterSpacing: '0.15em', color: '#8A7E70', marginBottom: 4 }}>NOW PLAYING</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: '#F2EAD8', marginBottom: 6 }}>503</div>
        <WaveformSVG />
        <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
          {['spotify', 'apple', 'youtube', 'instagram'].map(t => (
            <span key={t} style={{ color: '#8A7E70', display: 'flex' }}>
              <PlatformIcon type={t} />
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
