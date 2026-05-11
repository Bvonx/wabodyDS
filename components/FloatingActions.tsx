'use client'
import { useState } from 'react'

export default function FloatingActions() {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <>

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          position: 'fixed',
          bottom: '28px',
          left: '28px',
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          background: 'var(--dark)',
          border: '2px solid rgba(255,255,255,0.15)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999,
          cursor: 'pointer',
          fontSize: '1rem',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'var(--red)'
          e.currentTarget.style.borderColor = 'var(--red)'
          e.currentTarget.style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'var(--dark)'
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </>
  )
}
