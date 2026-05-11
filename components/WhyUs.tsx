'use client'
import { useEffect, useRef, useState } from 'react'
import { fetchSiteSettings, SiteSettings } from '@/lib/supabase'

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null)
  const [dbStats, setDbStats] = useState<Partial<SiteSettings>>({
    students_count: '500+',
    locations_count: '3',
    days_count: '7',
    instructors_percent: '100%'
  })

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchSiteSettings()
        if (data) setDbStats(data)
      } catch (err) {
        console.error('Error loading stats:', err)
      }
    }
    loadStats()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.scroll-anim')
            els.forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('anim-visible')
                el.classList.remove('anim-hidden')
              }, i * 80)
            })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: dbStats.students_count, label: 'Students Trained', icon: '🎓' },
    { value: dbStats.locations_count, label: 'Nairobi Locations', icon: '📍' },
    { value: dbStats.days_count, label: 'Days a Week', icon: '📅' },
    { value: dbStats.instructors_percent, label: 'Certified Instructors', icon: '✅' },
  ]

  const reasons = [
    { emoji: '🧑‍🏫', title: 'Patient & Professional Instructors', desc: 'Our instructors are trained to work with learners of all levels, from nervous first-timers to experienced drivers needing a refresher.' },
    { emoji: '🗺️', title: 'Real Nairobi Road Experience', desc: 'We train on actual Nairobi streets so you\'re prepared for matatu chaos, roundabouts, and everything the city throws at you.' },
    { emoji: '📋', title: 'NTSA Test Preparation', desc: 'Our curriculum is aligned with the NTSA driving test requirements, giving you the best chance of passing first time.' },
    { emoji: '💸', title: 'Affordable & Transparent Pricing', desc: 'No hidden fees. Clear pricing for group and private sessions with options to suit every budget.' },
    { emoji: '📱', title: 'Easy to Reach Us', desc: 'WhatsApp, phone call, or walk-in — booking a session with Wabody is fast, easy, and friendly.' },
    { emoji: '🏆', title: 'Proven Track Record', desc: 'Hundreds of graduates are driving confidently across Nairobi thanks to Wabody training. Join the family.' },
  ]

  return (
    <section
      ref={ref}
      style={{
        background: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Stats bar */}
      <div className="py-10 md:py-16" style={{ background: 'var(--red)' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div
                key={i}
                className={`scroll-anim anim-hidden text-center delay-${i * 100}`}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{s.icon}</div>
                <div style={{ fontFamily: 'Bebas Neue', fontSize: '3rem', color: 'white', lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{
                  fontFamily: 'Barlow Condensed',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.75)',
                  marginTop: '4px',
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <div className="section-label scroll-anim anim-hidden" style={{ justifyContent: 'center' }}>
              Why Wabody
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
              Why Hundreds Choose <span style={{ color: 'var(--red)' }}>Wabody</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reasons.map((r, i) => (
              <div
                key={i}
                className={`scroll-anim anim-hidden card-hover delay-${(i % 3) * 100 + 200}`}
                style={{
                  padding: '28px',
                  borderRadius: '14px',
                  background: 'var(--light)',
                  border: '1px solid #E5E7EB',
                }}
              >
                <div style={{ fontSize: '2.2rem', marginBottom: '14px' }}>{r.emoji}</div>
                <div style={{
                  fontFamily: 'Barlow Condensed',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: 'var(--dark)',
                  letterSpacing: '0.03em',
                  marginBottom: '10px',
                }}>
                  {r.title}
                </div>
                <div style={{ color: '#6B7280', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {r.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
