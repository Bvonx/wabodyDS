'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Shield, Award, Users } from 'lucide-react'
import Image from 'next/image'
import { fetchSiteSettings } from '@/lib/supabase'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [tagline, setTagline] = useState('From first-time drivers to confidence on Nairobi\'s busiest roads — Wabody Driving School delivers professional, patient, and practical training that gets you road-ready.')

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const data = await fetchSiteSettings()
        if (data?.hero_tagline) setTagline(data.hero_tagline)
      } catch (err) {
        console.error('Error loading hero settings:', err)
      }
    }
    loadSettings()

    const el = heroRef.current
    if (!el) return
    const elements = el.querySelectorAll('.anim-hidden')
    elements.forEach((item, i) => {
      setTimeout(() => {
        item.classList.remove('anim-hidden')
        item.classList.add('anim-visible')
      }, i * 150)
    })
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Hero background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/hero-bg.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
        }}
      />

      {/* Dark gradient overlay for text readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,244,255,0.85) 50%, rgba(255,255,255,0.95) 100%)',
          zIndex: 1,
        }}
      />

      {/* Subtle vignette for depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.05) 100%)',
          zIndex: 1,
        }}
      />

      {/* Realistic infinite road with driving car */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '120px', overflow: 'hidden', zIndex: 2 }}
      >
        {/* Road surface with scrolling texture */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: '#1a1a2e',
        }}>
          {/* Road shoulder top */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '8px',
            background: 'linear-gradient(to bottom, #333, #222)',
            borderBottom: '2px solid #555',
            zIndex: 2,
          }} />

          {/* Asphalt texture with scrolling road image */}
          <div
            className="animate-road-scroll"
            style={{
              position: 'absolute',
              top: '10px',
              bottom: '10px',
              left: 0,
              width: '200%',
              backgroundImage: 'url(/road-texture.webp)',
              backgroundSize: '50% 100%',
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'center',
            }}
          />

          {/* Fallback asphalt gradient */}
          <div style={{
            position: 'absolute',
            top: '10px',
            bottom: '10px',
            left: 0,
            right: 0,
            background: 'linear-gradient(to bottom, #2a2a3e 0%, #1e1e32 40%, #1e1e32 60%, #2a2a3e 100%)',
            zIndex: 0,
          }} />

          {/* Center lane dashes (scrolling) */}
          <div
            className="animate-road-scroll"
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translateY(-50%)',
              left: 0,
              width: '200%',
              height: '4px',
              zIndex: 3,
              background: 'repeating-linear-gradient(90deg, #F59E0B 0px, #F59E0B 40px, transparent 40px, transparent 80px)',
            }}
          />

          {/* Top edge line */}
          <div style={{
            position: 'absolute',
            top: '12px',
            left: 0,
            right: 0,
            height: '2px',
            background: 'rgba(255,255,255,0.3)',
            zIndex: 3,
          }} />

          {/* Bottom edge line */}
          <div style={{
            position: 'absolute',
            bottom: '12px',
            left: 0,
            right: 0,
            height: '2px',
            background: 'rgba(255,255,255,0.3)',
            zIndex: 3,
          }} />

          {/* Road shoulder bottom */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '8px',
            background: 'linear-gradient(to top, #333, #222)',
            borderTop: '2px solid #555',
            zIndex: 2,
          }} />
        </div>

        {/* Animated car driving across */}
        <div
          className="animate-car-drive"
          style={{
            position: 'absolute',
            top: '28%',
            transform: 'translateY(-50%)',
            zIndex: 5,
            width: '70px',
            height: '35px',
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.6))',
          }}
        >
          <Image
            src="/car-topdown.webp"
            alt="Driving car"
            width={70}
            height={35}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
            }}
          />
          {/* Headlight glow */}
          <div style={{
            position: 'absolute',
            right: '-10px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '20px',
            height: '12px',
            background: 'radial-gradient(ellipse, rgba(255,255,200,0.4), transparent)',
            borderRadius: '50%',
          }} />
        </div>

        <div
          className="animate-car-drive-2"
          style={{
            position: 'absolute',
            top: '72%',
            transform: 'translateY(-50%)',
            zIndex: 4,
            width: '55px',
            height: '28px',
            filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.5))',
            opacity: 0.85,
          }}
        >
          <Image
            src="/car-topdown.webp"
            alt="Driving car 2"
            width={55}
            height={28}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              filter: 'hue-rotate(200deg) brightness(1.1)',
              transform: 'scaleX(-1)',
            }}
          />
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 flex-1 flex items-center" style={{ paddingTop: '80px', paddingBottom: '120px', position: 'relative', zIndex: 2 }}>
        <div className="grid md:grid-cols-2 gap-12 items-center w-full">
          {/* Left */}
          <div>
            <div className="anim-hidden" style={{ marginBottom: '20px' }}>
              <span style={{
                background: 'rgba(230, 51, 41, 0.15)',
                border: '1px solid rgba(230, 51, 41, 0.4)',
                color: '#FF6B6B',
                padding: '6px 16px',
                fontFamily: 'Barlow Condensed',
                fontWeight: 700,
                fontSize: '0.8rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                borderRadius: '2px',
                display: 'inline-block',
              }}>
                🚗 Nairobi's Trusted Driving School
              </span>
            </div>

            <h1
              className="anim-hidden delay-100"
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                color: 'var(--dark)',
                lineHeight: 0.95,
                letterSpacing: '0.02em',
                marginBottom: '8px',
              }}
            >
              Smart Drivers
            </h1>
            <h1
              className="anim-hidden delay-200"
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                color: 'var(--red)',
                lineHeight: 0.95,
                letterSpacing: '0.02em',
                marginBottom: '24px',
              }}
            >
              Start Here.
            </h1>

            <p
              className="anim-hidden delay-300"
              style={{
                color: 'rgba(13,27,75,0.75)',
                fontSize: '1.1rem',
                lineHeight: 1.7,
                marginBottom: '36px',
                maxWidth: '480px',
                fontWeight: 400,
              }}
            >
              {tagline}
            </p>

            <div className="anim-hidden delay-400" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '48px' }}>
              <Link href="/register" className="btn-red">
                Register Today
              </Link>
              <a href="tel:0721913088" className="btn-outline">
                📞 Call Now
              </a>
            </div>

            {/* Stats row */}
            <div className="anim-hidden delay-500" style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {[
                { icon: <Users size={20} />, value: '500+', label: 'Graduates' },
                { icon: <Award size={20} />, value: '2', label: 'Locations' },
                { icon: <Shield size={20} />, value: '100%', label: 'Certified' },
              ].map((stat, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    color: 'var(--red)',
                    width: 40, height: 40,
                    background: 'rgba(230, 51, 41, 0.12)',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {stat.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.5rem', color: 'var(--dark)', lineHeight: 1 }}>{stat.value}</div>
                    <div style={{ fontFamily: 'Barlow', fontSize: '0.75rem', color: 'rgba(13,27,75,0.6)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual card */}
          <div className="anim-hidden delay-300 w-full mt-8 md:mt-0">
            <div style={{ position: 'relative' }}>
              {/* Schedule card */}
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
                position: 'relative',
                zIndex: 2,
              }}>
                <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.8rem', color: 'var(--dark)', marginBottom: '20px', letterSpacing: '0.05em' }}>
                  Class Schedule
                </div>

                {[
                  { day: 'Mon – Fri', time: '8:30 AM – 5:00 PM', tag: 'Weekday', color: 'var(--blue)' },
                  { day: 'Every Saturday', time: '9:00 AM – 1:00 PM', tag: 'Weekend', color: '#059669' },
                  { day: 'Every Sunday', time: '2:00 PM – 4:00 PM', tag: 'Weekend', color: '#D97706' },
                ].map((s, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '14px 0',
                      borderBottom: i < 2 ? '1px solid #F3F4F6' : 'none',
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, color: 'var(--dark)', fontSize: '1rem', letterSpacing: '0.05em' }}>{s.day}</div>
                      <div style={{ color: '#6B7280', fontSize: '0.85rem', fontWeight: 500 }}>{s.time}</div>
                    </div>
                    <span style={{
                      background: s.color,
                      color: 'white',
                      padding: '4px 10px',
                      borderRadius: '20px',
                      fontSize: '0.72rem',
                      fontFamily: 'Barlow Condensed',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                    }}>
                      {s.tag}
                    </span>
                  </div>
                ))}

                <Link
                  href="/register"
                  className="btn-red"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '20px', borderRadius: '8px' }}
                >
                  Register Today
                </Link>
              </div>

              {/* Floating badge */}
              <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                background: 'var(--red)',
                color: 'white',
                width: '80px', height: '80px',
                borderRadius: '50%',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Bebas Neue',
                boxShadow: '0 8px 24px rgba(230,51,41,0.5)',
                zIndex: 3,
                animation: 'pulse-slow 2s ease-in-out infinite',
              }}>
                <div style={{ fontSize: '1.3rem', lineHeight: 1 }}>ENROLL</div>
                <div style={{ fontSize: '0.65rem', opacity: 0.9 }}>TODAY</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        style={{
          position: 'absolute',
          bottom: '100px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'rgba(13,27,75,0.4)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
          fontSize: '0.7rem',
          fontFamily: 'Barlow Condensed',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          animation: 'fadeInUp 1s ease 1s both',
          zIndex: 2,
        }}
      >
        Scroll
        <ChevronDown size={18} style={{ animation: 'pulse-slow 1.5s ease-in-out infinite' }} />
      </a>
    </section>
  )
}
