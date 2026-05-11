'use client'
import { useEffect, useRef } from 'react'
import { MapPin, Phone, Navigation, ExternalLink } from 'lucide-react'

export default function Locations() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.scroll-anim')
            els.forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('anim-visible')
                el.classList.remove('anim-hidden')
              }, i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const locations = [
    {
      name: 'Uthiru Branch',
      detail: 'Behind the Post Office',
      landmark: 'Near Uthiru Post Office',
      mapsUrl: 'https://maps.app.goo.gl/eh2xwi5DU3Vfd3Ee7',
      color: 'var(--red)',
      number: '01',
    },
    {
      name: 'Lower Kabete Branch',
      detail: 'Opposite Zillah\'s Minimart',
      landmark: 'Along Lower Kabete Road',
      mapsUrl: 'https://maps.app.goo.gl/eh2xwi5DU3Vfd3Ee7',
      color: 'var(--blue)',
      number: '02',
    },
    {
      name: 'Dumbuini Branch',
      detail: 'Next to Acacia Green Academy',
      landmark: 'Dumbuini Area, Nairobi',
      mapsUrl: 'https://maps.app.goo.gl/eh2xwi5DU3Vfd3Ee7',
      color: '#059669',
      number: '03',
    },
  ]

  const contacts = [
    { label: 'Primary Line', number: '0721 913 088', href: 'tel:0721913088' },
    { label: 'Secondary Line', number: '0719 180 046', href: 'tel:0719180046' },
    { label: 'WhatsApp', number: '0746 641 706', href: 'https://wa.me/254746641706' },
  ]

  return (
    <section
      id="locations"
      ref={ref}
      className="py-16 md:py-24"
      style={{ background: 'var(--light)' }}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center" style={{ marginBottom: '64px' }}>
          <div className="section-label scroll-anim anim-hidden" style={{ justifyContent: 'center' }}>
            Find Us
          </div>
          <h2
            className="scroll-anim anim-hidden delay-100"
            style={{
              fontFamily: 'Bebas Neue',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              color: 'var(--dark)',
              lineHeight: 1,
              marginTop: '12px',
            }}
          >
            3 Convenient <span style={{ color: 'var(--red)' }}>Locations</span>
          </h2>
          <p
            className="scroll-anim anim-hidden delay-200"
            style={{ color: '#6B7280', marginTop: '16px', maxWidth: '480px', margin: '16px auto 0', lineHeight: 1.7 }}
          >
            We're spread across Nairobi's Westlands corridor so you can attend classes close to home or work.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6" style={{ marginBottom: '60px' }}>
          {locations.map((loc, i) => (
            <div
              key={i}
              className={`scroll-anim anim-hidden card-hover delay-${(i + 2) * 100}`}
              style={{
                background: 'white',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}
            >
              {/* Top strip */}
              <div style={{ background: loc.color, padding: '20px 24px', position: 'relative' }}>
                <div style={{
                  position: 'absolute', top: '50%', right: '20px',
                  transform: 'translateY(-50%)',
                  fontFamily: 'Bebas Neue', fontSize: '4rem',
                  color: 'rgba(255,255,255,0.15)', lineHeight: 1,
                  userSelect: 'none',
                }}>
                  {loc.number}
                </div>
                <div style={{
                  width: 40, height: 40,
                  background: 'rgba(255,255,255,0.2)',
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '10px',
                }}>
                  <MapPin size={20} color="white" />
                </div>
                <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.4rem', color: 'white', letterSpacing: '0.03em', lineHeight: 1 }}>
                  {loc.name}
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}>
                  <MapPin size={16} color={loc.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--dark)', fontSize: '0.95rem' }}>{loc.detail}</div>
                    <div style={{ color: '#6B7280', fontSize: '0.85rem', marginTop: '2px' }}>{loc.landmark}</div>
                  </div>
                </div>

                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    color: loc.color,
                    fontFamily: 'Barlow Condensed',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginTop: '8px',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  <Navigation size={14} /> Get Directions <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Map embed */}
        <div
          className="scroll-anim anim-hidden"
          style={{
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 8px 40px rgba(0,0,0,0.12)',
            marginBottom: '60px',
          }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.783!2d36.720!3d-1.270!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTYnMTIuMCJTIDM2wrA0MycxMi4wIkU!5e0!3m2!1sen!2ske!4v1234567890"
            className="w-full h-[280px] sm:h-[350px] md:h-[450px]"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Wabody Driving School Locations"
          />
        </div>

        {/* Contact strip */}
        <div
          id="contact"
          className="scroll-anim anim-hidden"
          style={{
            background: 'var(--dark)',
            borderRadius: '16px',
            padding: '40px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '2rem', color: 'white', lineHeight: 1 }}>Contact Us</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginTop: '6px' }}>We're always happy to help</div>
          </div>
          {contacts.map((c, i) => (
            <a
              key={i}
              href={c.href}
              target={c.href.startsWith('https') ? '_blank' : undefined}
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '14px 20px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(230,51,41,0.15)'
                e.currentTarget.style.borderColor = 'rgba(230,51,41,0.4)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: '8px',
                background: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Phone size={16} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  {c.label}
                </div>
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.05rem', color: 'white', letterSpacing: '0.05em' }}>
                  {c.number}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
