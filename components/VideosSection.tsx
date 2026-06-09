'use client'
import VideoThumbnailSVG from './svg/VideoThumbnailSVG'

const videoList = [
  { title: '503', sub: 'Official Music Video', g: ['#2A1808', '#100803'] as [string, string] },
  { title: 'roam n follow u', sub: 'Live Session', g: ['#0A1520', '#050810'] as [string, string] },
  { title: 'like im in heaven', sub: 'Acoustic Session', g: ['#2A1018', '#100508'] as [string, string] },
  { title: 'Behind The Song: 503', sub: 'Behind The Scenes', g: ['#181208', '#080604'] as [string, string] },
]

export default function VideosSection() {
  return (
    <div style={{ padding: '0 6%' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '0.18em', fontWeight: 600, color: '#F2EAD8', textTransform: 'uppercase' }}>
          Videos
        </span>
        <button style={{ border: '1px solid #2E2820', borderRadius: 12, padding: '4px 12px', fontFamily: 'var(--font-body)', fontSize: 10, color: '#8A7E70', background: 'transparent', cursor: 'pointer' }}>
          WATCH ALL
        </button>
      </div>

      {/* Featured + list layout */}
      <div style={{ display: 'flex', gap: 16 }}>
        {/* Featured video */}
        <div style={{ flex: '0 0 62%' }}>
          <VideoThumbnailSVG title="Derana" gradient={['#1A0F2E', '#08050F']} />
          <div style={{ marginTop: 10 }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: '#F2EAD8' }}>Derana</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#8A7E70' }}>(Official Music Video) · 04:28</div>
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {videoList.map((v, i) => (
            <div key={v.title} style={{
              display: 'flex',
              gap: 10,
              alignItems: 'center',
              padding: '8px 8px',
              background: i % 2 === 0 ? '#111009' : '#0D0B09',
              borderRadius: 3,
              cursor: 'pointer',
            }}>
              <div style={{ flexShrink: 0 }}>
                <VideoThumbnailSVG title={v.title} small gradient={v.g} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#F2EAD8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.title}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#8A7E70' }}>{v.sub}</div>
              </div>
              <span style={{ color: '#8A7E70', fontSize: 14, flexShrink: 0 }}>›</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
