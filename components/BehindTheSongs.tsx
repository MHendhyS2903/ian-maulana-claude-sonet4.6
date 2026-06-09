'use client'
import { motion } from 'framer-motion'
import StoryThumbnailSVG from './svg/StoryThumbnailSVG'

const stories = [
  { title: '503', teaser: 'The story of a number that changed everything.' },
  { title: 'Derana', teaser: 'Tentang rindu yang tak pernah benar-benar pergi.' },
  { title: 'roam n follow u', teaser: 'About chasing moments and letting go.' },
]

export default function BehindTheSongs() {
  return (
    <div style={{ padding: '0 6%', flex: 1 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '0.18em', fontWeight: 600, color: '#1A1612', textTransform: 'uppercase' }}>
            Behind The Songs
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#8A7E70', marginTop: 4, maxWidth: 240, lineHeight: 1.4 }}>
            Stories, thoughts, and little pieces behind every song.
          </div>
        </div>
        <a href="#" style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.1em', color: '#8A7E70', textDecoration: 'underline', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          View All Stories
        </a>
      </div>

      {/* Stories */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 32 }}>
        {stories.map((story, i) => (
          <motion.div
            key={story.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}
          >
            <StoryThumbnailSVG index={i} />
            <div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: '#1A1612' }}>{story.title}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#6B5F52', lineHeight: 1.5, marginTop: 4 }}>{story.teaser}</div>
              <a href="#" style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#C9A84C', textDecoration: 'none', display: 'inline-block', marginTop: 6 }}>
                READ MORE →
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
