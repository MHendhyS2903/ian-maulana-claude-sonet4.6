'use client'
import { useState } from 'react'
import AlbumArtSVG from './svg/AlbumArtSVG'

function ShuffleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M16 3l4 4-4 4M8 7h12M8 21l-4-4 4-4M20 17H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function SkipBackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M19 20L9 12l10-8v16z" fill="currentColor" />
      <line x1="5" y1="4" x2="5" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
function SkipForwardIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M5 4l10 8-10 8V4z" fill="currentColor" />
      <line x1="19" y1="4" x2="19" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
function RepeatIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M17 2l4 4-4 4M3 11V9a4 4 0 014-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 01-4 4H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
function VolumeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
      <path d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
function QueueIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? '#ef4444' : 'none'}>
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(true)
  const [liked, setLiked] = useState(false)

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      height: 72,
      background: '#161210',
      borderTop: '1px solid rgba(201,168,76,0.19)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
    }}>
      {/* Zone Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 220, flex: '0 0 220px' }}>
        <div style={{ width: 48, height: 48, borderRadius: 4, overflow: 'hidden', flexShrink: 0 }}>
          <AlbumArtSVG size={48} mini />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: '#F2EAD8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>503</div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#8A7E70' }}>Ian Maulana</div>
        </div>
        <button
          onClick={() => setLiked(l => !l)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: liked ? '#ef4444' : '#8A7E70', display: 'flex', flexShrink: 0 }}
        >
          <HeartIcon filled={liked} />
        </button>
      </div>

      {/* Zone Center */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 480, margin: '0 auto' }}>
        {/* Controls */}
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8A7E70', display: 'flex' }}><ShuffleIcon /></button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#F2EAD8', display: 'flex' }}><SkipBackIcon /></button>
          <button
            onClick={() => setPlaying(p => !p)}
            style={{
              width: 36, height: 36, borderRadius: '50%',
              background: '#F2EAD8',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#0D0B09', fontSize: 14,
            }}
          >
            {playing ? '⏸' : '▶'}
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#F2EAD8', display: 'flex' }}><SkipForwardIcon /></button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8A7E70', display: 'flex' }}><RepeatIcon /></button>
        </div>
        {/* Progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', marginTop: 6 }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#8A7E70', flexShrink: 0 }}>1:32</span>
          <div style={{ flex: 1, height: 3, background: '#2E2820', borderRadius: 2, position: 'relative', cursor: 'pointer' }}>
            <div style={{ width: '43%', height: '100%', background: '#C9A84C', borderRadius: 2 }} />
          </div>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#8A7E70', flexShrink: 0 }}>3:41</span>
        </div>
      </div>

      {/* Zone Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 180, justifyContent: 'flex-end' }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8A7E70', display: 'flex' }}><VolumeIcon /></button>
        <div style={{ width: 80, height: 3, background: '#2E2820', borderRadius: 2, cursor: 'pointer' }}>
          <div style={{ width: '70%', height: '100%', background: '#F2EAD8', borderRadius: 2 }} />
        </div>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8A7E70', display: 'flex' }}><QueueIcon /></button>
      </div>
    </div>
  )
}
