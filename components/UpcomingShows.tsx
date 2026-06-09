'use client'
import StageSVG from './svg/StageSVG'

const shows = [
  { day: '15', month: 'JUN', city: 'Bogor, ID', type: 'Private Show' },
  { day: '28', month: 'JUN', city: 'Bandung, ID', type: 'TBA' },
  { day: '12', month: 'JUL', city: 'Jakarta, ID', type: 'TBA' },
  { day: '26', month: 'JUL', city: 'Yogyakarta, ID', type: 'TBA' },
]

export default function UpcomingShows() {
  return (
    <div style={{ padding: '0 6%', borderLeft: '1px solid #2E2820', position: 'relative' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '0.18em', fontWeight: 600, color: '#F2EAD8', textTransform: 'uppercase' }}>
          Upcoming Shows
        </span>
        <button style={{ border: '1px solid #2E2820', borderRadius: 12, padding: '4px 12px', fontFamily: 'var(--font-body)', fontSize: 10, color: '#8A7E70', background: 'transparent', cursor: 'pointer' }}>
          VIEW &amp; LOCATIONS
        </button>
      </div>

      {/* Shows list */}
      <div>
        {shows.map((show) => (
          <div key={`${show.day}-${show.month}`} style={{
            display: 'flex',
            alignItems: 'center',
            padding: '16px 0',
            borderBottom: '1px solid #1E1A16',
            gap: 20,
          }}>
            {/* Date */}
            <div style={{ width: 52, flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, color: '#F2EAD8', lineHeight: 1 }}>{show.day}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.1em', color: '#8A7E70', marginTop: 2 }}>{show.month}</div>
            </div>
            {/* Info */}
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#F2EAD8' }}>{show.city}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#8A7E70' }}>{show.type}</div>
            </div>
            {/* Details button */}
            <button style={{
              border: '1px solid #2E2820',
              borderRadius: 12,
              padding: '4px 14px',
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              color: '#8A7E70',
              background: 'transparent',
              cursor: 'pointer',
              flexShrink: 0,
            }}>DETAILS</button>
          </div>
        ))}
      </div>

      {/* Stage decoration */}
      <div style={{ marginTop: 32, display: 'flex', justifyContent: 'flex-end', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
        <StageSVG />
        <div style={{ fontFamily: 'var(--font-script)', fontSize: 22, color: '#C9A84C', transform: 'rotate(-3deg)' }}>
          see you there
        </div>
      </div>
    </div>
  )
}
