'use client'
import { useEffect, useRef, useState } from 'react'
import { CheckCircle, Car, BookOpen, ThumbsUp } from 'lucide-react'
import { fetchSiteSettings } from '@/lib/supabase'

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const [aboutText, setAboutText] = useState('Wabody Driving School was built on one promise — to produce confident, safe, and skilled drivers. We operate across three convenient Nairobi locations and offer flexible schedules to fit your lifestyle.')

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const data = await fetchSiteSettings()
        if (data?.about_text) setAboutText(data.about_text)
      } catch (err) {
        console.error('Error loading about settings:', err)
      }
    }
    loadSettings()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.scroll-anim')
            elements.forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('anim-visible')
                el.classList.remove('anim-hidden')
              }, i * 120)
            })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const features = [
    { icon: <Car size={22} />, title: 'Expert Instructors', desc: 'Patient, certified professionals with years of road experience across Nairobi.' },
    { icon: <BookOpen size={22} />, title: 'Theory + Practical', desc: 'Complete curriculum covering highway code, road signs, and real driving practice.' },
    { icon: <ThumbsUp size={22} />, title: 'Private Classes Available', desc: 'One-on-one sessions for those who prefer personalized, focused training.' },
    { icon: <CheckCircle size={22} />, title: 'License Test Ready', desc: 'We prepare you fully for the NTSA driving test — from parking to highway driving.' },
  ]

  return (
    <section id="about" ref={ref} className="py-16 md:py-24" style={{ background: 'var(--light)' }}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="section-label scroll-anim anim-hidden" style={{ marginBottom: '16px' }}>
              About Wabody
            </div>
            <h2
              className="scroll-anim anim-hidden delay-100"
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                color: 'var(--dark)',
                lineHeight: 0.95,
                marginBottom: '24px',
              }}
            >
              Nairobi's Road-Ready<br />
              <span style={{ color: 'var(--red)' }}>Driving Experts</span>
            </h2>
            <p
              className="scroll-anim anim-hidden delay-200"
              style={{ color: '#4B5563', lineHeight: 1.8, marginBottom: '36px', fontSize: '1.05rem' }}
            >
              {aboutText}
            </p>

            <div className="scroll-anim anim-hidden delay-400" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href="#courses" className="btn-red" style={{ borderRadius: '6px' }}>
                View Courses
              </a>
              <a
                href="tel:0721913088"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '13px 28px',
                  fontFamily: 'Barlow Condensed', fontWeight: 700,
                  fontSize: '0.95rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: 'var(--dark)', border: '2px solid var(--dark)', borderRadius: '6px',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--dark)'
                  e.currentTarget.style.color = 'white'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'var(--dark)'
                }}
              >
                Call Us
              </a>
            </div>
          </div>

          {/* Right — features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={i}
                className={`scroll-anim anim-hidden card-hover delay-${(i + 2) * 100}`}
                style={{
                  background: 'white',
                  padding: '24px',
                  borderRadius: '12px',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                  borderLeft: '4px solid var(--red)',
                }}
              >
                <div style={{
                  color: 'var(--red)',
                  marginBottom: '12px',
                  width: 44, height: 44,
                  background: 'rgba(230,51,41,0.08)',
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {f.icon}
                </div>
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.05rem', color: 'var(--dark)', marginBottom: '6px', letterSpacing: '0.03em' }}>
                  {f.title}
                </div>
                <div style={{ color: '#6B7280', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  {f.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
