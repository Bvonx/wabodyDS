'use client'
import { useEffect, useRef } from 'react'
import { Clock, Calendar, Sun, Sunset } from 'lucide-react'

export default function Schedule() {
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
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const schedules = [
    {
      icon: '📅',
      days: 'Monday – Friday',
      type: 'Weekday Sessions',
      start: '8:30 AM',
      end: '5:00 PM',
      color: 'var(--blue)',
      bg: 'rgba(26,58,143,0.08)',
      note: 'Full day availability — morning and afternoon slots',
    },
    {
      icon: '🌤️',
      days: 'Every Saturday',
      type: 'Weekend Morning',
      start: '9:00 AM',
      end: '1:00 PM',
      color: '#059669',
      bg: 'rgba(5,150,105,0.08)',
      note: 'Half-day intensive sessions',
    },
    {
      icon: '🌆',
      days: 'Every Sunday',
      type: 'Weekend Afternoon',
      start: '2:00 PM',
      end: '4:00 PM',
      color: '#D97706',
      bg: 'rgba(217,119,6,0.08)',
      note: 'Compact 2-hour afternoon sessions',
    },
  ]

  return (
    <section
      id="schedule"
      ref={ref}
      className="py-16 md:py-24"
      style={{ background: 'white' }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="section-label scroll-anim anim-hidden" style={{ marginBottom: '16px' }}>
              Class Schedule
            </div>
            <h2
              className="scroll-anim anim-hidden delay-100"
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                color: 'var(--dark)',
                lineHeight: 0.95,
                marginBottom: '20px',
              }}
            >
              Flexible Times That<br />
              <span style={{ color: 'var(--red)' }}>Fit Your Life</span>
            </h2>
            <p
              className="scroll-anim anim-hidden delay-200"
              style={{ color: '#4B5563', lineHeight: 1.8, marginBottom: '36px', fontSize: '1.05rem' }}
            >
              We offer sessions 7 days a week so you never have to put your learning on hold.
              Whether you're working weekdays or prefer weekend classes, we have a slot for you.
            </p>

            {/* Highlight box */}
            <div
              className="scroll-anim anim-hidden delay-300"
              style={{
                background: 'var(--dark)',
                borderRadius: '12px',
                padding: '24px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '16px',
              }}
            >
              <div style={{
                fontSize: '2rem', flexShrink: 0,
                width: 52, height: 52,
                background: 'rgba(230,51,41,0.15)',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                🔒
              </div>
              <div>
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, color: 'white', fontSize: '1.1rem', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  Private Class Option
                </div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  Need a personalised schedule? Our private 1-on-1 classes can be arranged at your convenience. Contact us to book a custom slot.
                </div>
              </div>
            </div>

            <div className="scroll-anim anim-hidden delay-400" style={{ marginTop: '28px' }}>
              <a href="#contact" className="btn-red" style={{ borderRadius: '6px' }}>
                📞 Book Your Slot
              </a>
            </div>
          </div>

          {/* Right — schedule cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {schedules.map((s, i) => (
              <div
                key={i}
                className={`scroll-anim anim-hidden card-hover delay-${(i + 2) * 100}`}
                style={{
                  background: s.bg,
                  border: `2px solid ${s.color}20`,
                  borderLeft: `5px solid ${s.color}`,
                  borderRadius: '12px',
                  padding: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <div style={{ fontSize: '2rem', flexShrink: 0 }}>{s.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.3rem', color: 'var(--dark)', letterSpacing: '0.03em', lineHeight: 1 }}>
                    {s.days}
                  </div>
                  <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '0.78rem', color: s.color, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '4px 0 8px' }}>
                    {s.type}
                  </div>
                  <div style={{ color: '#6B7280', fontSize: '0.85rem' }}>{s.note}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.4rem', color: s.color, lineHeight: 1 }}>
                    {s.start}
                  </div>
                  <div style={{ fontFamily: 'Barlow', fontSize: '0.75rem', color: '#9CA3AF', margin: '2px 0' }}>to</div>
                  <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.4rem', color: s.color, lineHeight: 1 }}>
                    {s.end}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
