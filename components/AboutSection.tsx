'use client'
import { motion } from 'framer-motion'
import ArtistPortraitSVG from './svg/ArtistPortraitSVG'
import FilmStripSVG from './svg/FilmStripSVG'
import PolaroidSVG from './svg/PolaroidSVG'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 },
}

export default function AboutSection() {
  return (
    <section style={{ background: '#0D0B09', padding: '100px 6%', position: 'relative', overflow: 'hidden' }}>
      <motion.div
        {...fadeUp}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 80,
          maxWidth: 1100,
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Portrait */}
        <div style={{ position: 'relative' }}>
          <ArtistPortraitSVG />
        </div>

        {/* Bio */}
        <div style={{ paddingTop: 20 }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.2em', color: '#8A7E70', textTransform: 'uppercase' }}>
            About Ian
          </div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: '#C8BFAF', lineHeight: 1.8, maxWidth: 420, marginTop: 20 }}>
            Ian Maulana is an independent pop artist from Bogor, Indonesia. Through intimate storytelling, dreamy melodies, and honest lyricism, he creates songs that feel like late-night conversations.
          </p>

          {/* Stats */}
          <div style={{
            display: 'flex',
            gap: 32,
            marginTop: 40,
            borderTop: '1px solid #2E2820',
            paddingTop: 32,
            flexWrap: 'wrap',
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: '#F2EAD8', lineHeight: 1 }}>10+</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.1em', color: '#8A7E70', marginTop: 4 }}>SONGS RELEASED</div>
            </div>
            <div style={{ width: 1, background: '#2E2820', alignSelf: 'stretch' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: '#F2EAD8', lineHeight: 1 }}>Independent</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.1em', color: '#8A7E70', marginTop: 4 }}>ARTIST</div>
            </div>
            <div style={{ width: 1, background: '#2E2820', alignSelf: 'stretch' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: '#F2EAD8', lineHeight: 1 }}>Bogor</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.1em', color: '#8A7E70', marginTop: 4 }}>BASED</div>
            </div>
          </div>

          <button style={{
            marginTop: 32,
            border: '1px solid #C9A84C',
            color: '#C9A84C',
            background: 'transparent',
            borderRadius: 20,
            padding: '10px 28px',
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.08em',
            cursor: 'pointer',
            textTransform: 'uppercase',
          }}>Read More</button>
        </div>
      </motion.div>

      {/* Decorative elements */}
      <div style={{
        position: 'absolute',
        right: '2%',
        top: '8%',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        alignItems: 'flex-end',
        zIndex: 1,
      }}>
        <div style={{ transform: 'rotate(-3deg)' }}>
          <FilmStripSVG />
        </div>
        <div style={{ display: 'flex', gap: -10, position: 'relative', marginTop: 8 }}>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <PolaroidSVG rotate={5} gradientFrom="#1A1208" gradientTo="#080604" label="Studio '23" />
          </div>
          <div style={{ position: 'relative', zIndex: 1, marginLeft: -20, marginTop: 12 }}>
            <PolaroidSVG rotate={-4} gradientFrom="#180A20" gradientTo="#08040E" label="Live" />
          </div>
        </div>
        <div style={{
          fontFamily: 'var(--font-script)',
          fontSize: 14,
          color: '#8A7E70',
          lineHeight: 1.5,
          textAlign: 'right',
        }}>
          stories<br />become<br />songs ♡
        </div>
      </div>
    </section>
  )
}
