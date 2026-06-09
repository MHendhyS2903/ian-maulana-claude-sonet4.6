'use client'
import { motion } from 'framer-motion'
import DriedBranchSVG from './svg/DriedBranchSVG'
import StickyNoteSVG from './svg/StickyNoteSVG'
import PolaroidSVG from './svg/PolaroidSVG'

export default function StayClose() {
  return (
    <section style={{ background: '#F2EAD8', padding: '100px 6%', position: 'relative', overflow: 'hidden' }}>
      {/* Branch decoration left */}
      <div style={{ position: 'absolute', left: '2%', top: '8%', transform: 'rotate(-10deg)', zIndex: 1 }}>
        <DriedBranchSVG />
      </div>

      {/* Content center */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}
      >
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(40px, 7vw, 64px)',
          fontWeight: 900,
          color: '#1A1612',
          letterSpacing: '-0.02em',
          lineHeight: 1,
        }}>STAY CLOSE</h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 15,
          color: '#6B5F52',
          lineHeight: 1.6,
          textAlign: 'center',
          marginTop: 12,
        }}>
          Be the first to hear new music,<br />stories, and upcoming shows.
        </p>
        <form
          onSubmit={e => e.preventDefault()}
          style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 40, flexWrap: 'wrap' }}
        >
          <input
            type="email"
            placeholder="your email address"
            style={{
              width: 300,
              height: 48,
              border: '1px solid #C4B898',
              borderRadius: 24,
              background: 'white',
              padding: '0 20px',
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              color: '#1A1612',
              outline: 'none',
            }}
          />
          <button type="submit" style={{
            background: '#1A1612',
            color: '#F2EAD8',
            borderRadius: 24,
            padding: '0 28px',
            height: 48,
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.1em',
            border: 'none',
            cursor: 'pointer',
            textTransform: 'uppercase',
          }}>JOIN THE LIST</button>
        </form>
      </motion.div>

      {/* Right decoration */}
      <div style={{ position: 'absolute', right: '3%', top: '12%', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={{ transform: 'rotate(3deg)' }}>
          <StickyNoteSVG />
        </div>
        <div style={{ transform: 'rotate(-5deg)', marginTop: 8 }}>
          <PolaroidSVG rotate={-5} gradientFrom="#1A1208" gradientTo="#080604" label="thank you ♡" />
        </div>
      </div>
    </section>
  )
}
