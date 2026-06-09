'use client'
import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const navLinks = ['HOME', 'MUSIC', 'VIDEOS', 'GALLERY', 'SHOWS', 'ABOUT', 'STORE']

function SpotifyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 9.5C10 8.5 14 8.5 17 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7.5 12.5C10 11.5 13.5 11.5 16 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8.5 15.5C10.5 14.7 13 14.7 15 15.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="5" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9L15 12L10 15V9Z" fill="currentColor" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const navBg = useTransform(scrollY, [0, 80], ['rgba(13,11,9,0)', 'rgba(13,11,9,0.92)'])
  const navBorder = useTransform(scrollY, [0, 80], ['rgba(46,40,32,0)', 'rgba(46,40,32,1)'])

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.nav
        style={{
          backgroundColor: navBg,
          borderBottomColor: navBorder,
          backdropFilter: 'blur(12px)',
        }}
        className="fixed top-0 left-0 right-0 z-50 border-b flex items-center justify-between h-16"
      >
        <div className="flex items-center justify-between w-full" style={{ paddingLeft: 40, paddingRight: 40 }}>
          {/* Logo */}
          <span style={{
            fontFamily: 'var(--font-script)',
            fontSize: 22,
            color: '#F2EAD8',
            fontWeight: 600,
          }}>Ian Maulana.</span>

          {/* Nav Links (desktop) */}
          <div className="hidden md:flex items-center" style={{ gap: 32 }}>
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="relative flex flex-col items-center"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  color: link === 'HOME' ? '#F2EAD8' : 'rgba(242,234,216,0.7)',
                  textDecoration: 'none',
                  fontWeight: 500,
                }}
              >
                {link}
                {link === 'HOME' && (
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#C9A84C', marginTop: 3 }} />
                )}
              </a>
            ))}
          </div>

          {/* Right Icons */}
          <div className="hidden md:flex items-center" style={{ gap: 16 }}>
            <button style={{ color: '#F2EAD8', background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><SpotifyIcon /></button>
            <button style={{ color: '#F2EAD8', background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><YouTubeIcon /></button>
            <button style={{ color: '#F2EAD8', background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><InstagramIcon /></button>
            <div style={{ width: 1, height: 20, background: '#2E2820' }} />
            <button onClick={() => setMenuOpen(true)} style={{ color: '#F2EAD8', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 5 }}>
              {[0,1,2].map(i => <span key={i} style={{ width: 20, height: 1.5, background: '#F2EAD8', display: 'block' }} />)}
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(true)}
            style={{ color: '#F2EAD8', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 5 }}
          >
            {[0,1,2].map(i => <span key={i} style={{ width: 22, height: 1.5, background: '#F2EAD8', display: 'block' }} />)}
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: '#0D0B09',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: 36,
          }}
        >
          <button
            onClick={() => setMenuOpen(false)}
            style={{ position: 'absolute', top: 24, right: 24, color: '#F2EAD8', background: 'none', border: 'none', cursor: 'pointer', fontSize: 24 }}
          >✕</button>
          {navLinks.map(link => (
            <a key={link} href="#" onClick={() => setMenuOpen(false)} style={{
              fontFamily: 'var(--font-display)',
              fontSize: 32,
              color: '#F2EAD8',
              textDecoration: 'none',
            }}>{link}</a>
          ))}
        </motion.div>
      )}
    </>
  )
}
