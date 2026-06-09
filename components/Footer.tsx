function SocialIcon({ type }: { type: string }) {
  const size = 14
  if (type === 'spotify') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 9.5C10 8.5 14 8.5 17 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7.5 12.5C10 11.5 13.5 11.5 16 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
  if (type === 'instagram') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
  if (type === 'apple') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.78 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C17.39 10.1 17.41 12.63 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C19.67 18.11 18.71 19.5Z" opacity="0.8" />
    </svg>
  )
  if (type === 'tiktok') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.21 8.21 0 004.79 1.52V6.76a4.85 4.85 0 01-1.02-.07z" opacity="0.8" />
    </svg>
  )
  if (type === 'youtube') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="5" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9L15 12L10 15V9Z" fill="currentColor" />
    </svg>
  )
  if (type === 'email') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 8L12 14L22 8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
  return null
}

const connectLinks = [
  { type: 'spotify', label: 'Spotify' },
  { type: 'instagram', label: 'Instagram' },
  { type: 'apple', label: 'Apple Music' },
  { type: 'tiktok', label: 'TikTok' },
  { type: 'youtube', label: 'YouTube' },
  { type: 'email', label: 'Email' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#080705', borderTop: '1px solid #1E1A16', padding: '64px 6% 32px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 48,
        maxWidth: 1100,
        margin: '0 auto',
      }}>
        {/* Brand */}
        <div>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: 24, color: '#F2EAD8' }}>Ian Maulana.</div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#6B5F52', lineHeight: 1.6, marginTop: 12 }}>
            Independent pop artist from Bogor.<br />
            Writing songs for the nights<br />
            you can&apos;t put into words.
          </p>
        </div>

        {/* Music */}
        <div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.15em', color: '#8A7E70', marginBottom: 16, textTransform: 'uppercase' }}>Music</div>
          {['All Music', 'Singles', 'Albums', 'Playlists'].map(link => (
            <a key={link} href="#" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: 13, color: '#6B5F52', textDecoration: 'none', marginBottom: 10 }}>{link}</a>
          ))}
        </div>

        {/* Info */}
        <div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.15em', color: '#8A7E70', marginBottom: 16, textTransform: 'uppercase' }}>Info</div>
          {['About Ian', 'Shows', 'Gallery', 'Contact'].map(link => (
            <a key={link} href="#" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: 13, color: '#6B5F52', textDecoration: 'none', marginBottom: 10 }}>{link}</a>
          ))}
        </div>

        {/* Connect */}
        <div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.15em', color: '#8A7E70', marginBottom: 16, textTransform: 'uppercase' }}>Connect</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {connectLinks.map(({ type, label }) => (
              <a key={type} href="#" style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: 'var(--font-body)',
                fontSize: 13,
                color: '#6B5F52',
                textDecoration: 'none',
              }}>
                <SocialIcon type={type} />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div style={{
        marginTop: 48,
        paddingTop: 24,
        borderTop: '1px solid #1E1A16',
        textAlign: 'center',
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        color: '#4A4038',
      }}>
        © 2024 Ian Maulana. All rights reserved.
      </div>
    </footer>
  )
}
