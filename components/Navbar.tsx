'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/courses', label: 'Courses' },
    { href: '/#schedule', label: 'Schedule' },
    { href: '/#locations', label: 'Locations' },
    { href: '/#contact', label: 'Contact' },
  ]

  return (
    <>
      {/* Top bar */}
      <div style={{ background: 'var(--red)', color: 'white' }} className="py-2 px-4 text-sm hidden md:block">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 600, letterSpacing: '0.05em' }}>
            📍 Uthiru • Lower Kabete • Dumbuini — Nairobi, Kenya
          </span>
          <div className="flex items-center gap-6">
            <a href="tel:0721913088" className="flex items-center gap-1 hover:opacity-80 transition-opacity" style={{ fontFamily: 'Barlow Condensed', fontWeight: 600 }}>
              <Phone size={14} /> 0721 913 088
            </a>
            <a href="tel:0746641706" className="flex items-center gap-1 hover:opacity-80 transition-opacity" style={{ fontFamily: 'Barlow Condensed', fontWeight: 600 }}>
              <Phone size={14} /> 0746 641 706
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0.3)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.08)' : '0 1px 3px rgba(0,0,0,0.05)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', fontWeight: 900,
                color: 'var(--blue)',
                fontFamily: 'Bebas Neue',
                boxShadow: '0 0 0 3px var(--red)',
                transition: 'all 0.3s ease',
              }}
              className="group-hover:scale-110"
            >
              W
            </div>
            <div>
              <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.5rem', color: 'var(--dark)', lineHeight: 1, letterSpacing: '0.05em' }}>
                Wabody
              </div>
              <div style={{ fontFamily: 'Barlow Condensed', fontSize: '0.65rem', color: 'var(--red)', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                Driving School
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: 'var(--dark)',
                  fontFamily: 'Barlow Condensed',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '8px 14px',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                  borderRadius: '6px',
                }}
                className="hover:text-[var(--red)] nav-link"
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = 'var(--red)'
                  el.style.background = 'rgba(0,0,0,0.04)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = 'var(--dark)'
                  el.style.background = 'transparent'
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/register" className="btn-red ml-4" style={{ padding: '10px 24px', fontSize: '0.85rem' }}>
              Book Now
            </Link>
          </div>

          {/* Mobile menu btn */}
          <button
            className="md:hidden text-[var(--dark)] p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          style={{
            overflow: 'hidden',
            maxHeight: isOpen ? '400px' : '0',
            transition: 'max-height 0.4s ease',
            background: 'white',
            borderTop: '1px solid rgba(0,0,0,0.05)',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
          }}
        >
          <div className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                style={{
                  color: 'var(--dark)',
                  fontFamily: 'Barlow Condensed',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '12px 8px',
                  borderBottom: '1px solid rgba(0,0,0,0.05)',
                  display: 'block'
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:0721913088"
              style={{
                background: 'var(--red)',
                color: 'white',
                padding: '14px',
                fontFamily: 'Barlow Condensed',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textAlign: 'center',
                marginTop: '8px',
                fontSize: '1rem',
              }}
            >
              📞 Call to Book
            </a>
          </div>
        </div>
      </nav>
    </>
  )
}
