'use client'
import GalleryThumbSVG from './svg/GalleryThumbSVG'

const filters = ['ALL', 'STUDIO', 'LIVE', 'BEHIND THE SCENES']

export default function VisualGallery() {
  return (
    <div style={{ padding: '0 6%', borderLeft: '1px solid #D4C4A8', flex: 1 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '0.18em', fontWeight: 600, color: '#1A1612', textTransform: 'uppercase' }}>
          Visual Gallery
        </div>
        <button style={{ border: '1px solid #C4B898', borderRadius: 12, padding: '4px 12px', fontFamily: 'var(--font-body)', fontSize: 10, color: '#6B5F52', background: 'transparent', cursor: 'pointer' }}>
          VIEW GALLERY
        </button>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
        {filters.map((f, i) => (
          <span key={f} style={{
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            color: i === 0 ? '#F2EAD8' : '#8A7E70',
            background: i === 0 ? '#1A1612' : 'transparent',
            borderRadius: 10,
            padding: i === 0 ? '3px 12px' : undefined,
            cursor: 'pointer',
            letterSpacing: '0.05em',
          }}>{f}</span>
        ))}
      </div>

      {/* 2x2 Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 20 }}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{ overflow: 'hidden', borderRadius: 4, cursor: 'pointer' }}>
            <GalleryThumbSVG index={i} />
          </div>
        ))}
      </div>
    </div>
  )
}
