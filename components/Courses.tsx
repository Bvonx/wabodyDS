'use client'
import { useEffect, useRef } from 'react'
import { Clock, User, Users, Star, ChevronRight, AlertTriangle } from 'lucide-react'

export default function Courses() {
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

  const courses = [
    {
      icon: '🏍️',
      title: 'Class A2 — Motorbike',
      subtitle: 'Two-wheeler license',
      price: '10,000',
      desc: 'Get your motorbike license with comprehensive training covering road rules, defensive riding, and practical on-road experience across Nairobi.',
      features: ['Motorbike handling basics', 'Road rules & highway code', 'Defensive riding skills', 'NTSA test preparation'],
      type: 'Group or Private',
      duration: 'Full program',
      popular: false,
      color: 'var(--blue)',
    },
    {
      icon: '🚗',
      title: 'Class B — Light Vehicle',
      subtitle: 'Most popular choice',
      price: '15,000',
      desc: 'Our flagship program for automatic & manual light vehicles. Complete theory-to-practical training structured to prepare you for the NTSA driving test and confident road driving.',
      features: ['Manual & Automatic training', 'Complete theory sessions', 'NTSA test preparation', 'Town & highway driving'],
      type: 'Group or Private',
      duration: 'Full program',
      popular: true,
      color: 'var(--red)',
    },
    {
      icon: '🚐',
      title: 'Class B3 — PSV',
      subtitle: 'Public service vehicle',
      price: '10,000',
      desc: 'Professional PSV training for those looking to drive matatus and public service vehicles. Covers all NTSA requirements and practical road experience.',
      features: ['PSV regulations & rules', 'Passenger safety training', 'Route navigation skills', 'PSV endorsement prep'],
      type: 'Group or Private',
      duration: 'Full program',
      popular: false,
      color: '#059669',
    },
    {
      icon: '🚛',
      title: 'Class D1 — Van',
      subtitle: 'Van / light commercial',
      price: '10,000',
      desc: 'Specialized van driving course covering vehicle handling, cargo safety, and all NTSA requirements for commercial van operation on Kenyan roads.',
      features: ['Van handling & control', 'Cargo safety basics', 'Commercial driving rules', 'NTSA test preparation'],
      type: 'Group or Private',
      duration: 'Full program',
      popular: false,
      color: '#D97706',
    },
  ]

  const ntsaFees = [
    { item: 'PDL (Provisional Driving License)', fee: '750' },
    { item: 'Test Application Fee', fee: '1,050' },
    { item: 'Assessment Fee', fee: '2,000' },
    { item: 'Interim License', fee: '750' },
    { item: 'Smart Card Driving License', fee: '3,050' },
  ]

  return (
    <section
      id="courses"
      ref={ref}
      className="py-16 md:py-24"
      style={{
        background: 'var(--dark)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(26,58,143,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(230,51,41,0.1) 0%, transparent 50%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />

      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="text-center" style={{ marginBottom: '64px' }}>
          <div className="section-label scroll-anim anim-hidden" style={{ justifyContent: 'center', color: '#FF6B6B' }}>
            Our Courses
          </div>
          <h2
            className="scroll-anim anim-hidden delay-100"
            style={{
              fontFamily: 'Bebas Neue',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              color: 'white',
              lineHeight: 1,
              marginTop: '12px',
            }}
          >
            Choose Your <span style={{ color: 'var(--red)' }}>Learning Path</span>
          </h2>
          <p
            className="scroll-anim anim-hidden delay-200"
            style={{ color: 'rgba(255,255,255,0.6)', marginTop: '16px', maxWidth: '500px', margin: '16px auto 0', lineHeight: 1.7 }}
          >
            Every driver's journey is different. We have a program tailored for wherever you are starting from.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, i) => (
            <div
              key={i}
              className={`scroll-anim anim-hidden card-hover delay-${(i + 2) * 100}`}
              style={{
                background: course.popular ? 'white' : 'rgba(255,255,255,0.05)',
                border: course.popular ? `3px solid ${course.color}` : '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '32px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {course.popular && (
                <div style={{
                  position: 'absolute', top: '16px', right: '16px',
                  background: 'var(--red)',
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontFamily: 'Barlow Condensed',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  letterSpacing: '0.1em',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}>
                  <Star size={10} fill="white" /> POPULAR
                </div>
              )}

              {/* Course decoration */}
              <div style={{
                position: 'absolute', bottom: '-20px', right: '-20px',
                fontSize: '5rem', opacity: 0.06,
                userSelect: 'none',
              }}>
                {course.icon}
              </div>

              <div style={{ fontSize: '2rem', marginBottom: '16px' }}>{course.icon}</div>

              <div style={{
                fontFamily: 'Bebas Neue',
                fontSize: '1.5rem',
                color: course.popular ? 'var(--dark)' : 'white',
                letterSpacing: '0.03em',
                lineHeight: 1,
                marginBottom: '4px',
              }}>
                {course.title}
              </div>
              <div style={{
                fontFamily: 'Barlow Condensed',
                fontWeight: 600,
                fontSize: '0.82rem',
                color: course.color,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}>
                {course.subtitle}
              </div>

              {/* Price */}
              <div style={{
                fontFamily: 'Bebas Neue',
                fontSize: '2.2rem',
                color: course.popular ? 'var(--red)' : 'white',
                lineHeight: 1,
                marginBottom: '4px',
              }}>
                KSh {course.price}
              </div>
              <div style={{
                fontFamily: 'Barlow Condensed',
                fontSize: '0.72rem',
                color: course.popular ? '#9CA3AF' : 'rgba(255,255,255,0.4)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}>
                Full Course Fee
              </div>

              <p style={{
                color: course.popular ? '#4B5563' : 'rgba(255,255,255,0.6)',
                fontSize: '0.85rem',
                lineHeight: 1.7,
                marginBottom: '20px',
              }}>
                {course.desc}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                {course.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: '50%',
                      background: course.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <ChevronRight size={10} color="white" />
                    </div>
                    <span style={{
                      fontSize: '0.85rem',
                      color: course.popular ? '#374151' : 'rgba(255,255,255,0.75)',
                      fontWeight: 500,
                    }}>
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{
                display: 'flex', gap: '16px',
                paddingTop: '16px',
                borderTop: `1px solid ${course.popular ? '#E5E7EB' : 'rgba(255,255,255,0.1)'}`,
                marginBottom: '20px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: course.popular ? '#6B7280' : 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
                  <Users size={14} /> {course.type}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: course.popular ? '#6B7280' : 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
                  <Clock size={14} /> {course.duration}
                </div>
              </div>

              <a
                href="#contact"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '12px',
                  background: course.popular ? course.color : 'rgba(255,255,255,0.1)',
                  color: 'white',
                  fontFamily: 'Barlow Condensed',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  borderRadius: '6px',
                  transition: 'all 0.3s ease',
                  border: course.popular ? 'none' : '1px solid rgba(255,255,255,0.2)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.opacity = '0.85'
                  e.currentTarget.style.transform = 'scale(1.01)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.opacity = '1'
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                Enroll Now
              </a>
            </div>
          ))}
        </div>

        {/* NTSA Fees Section */}
        <div
          className="scroll-anim anim-hidden"
          style={{
            marginTop: '60px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '32px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
            <AlertTriangle size={20} color="#F59E0B" />
            <div style={{
              fontFamily: 'Bebas Neue',
              fontSize: '1.5rem',
              color: 'white',
              letterSpacing: '0.03em',
            }}>
              NTSA Fees <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1rem' }}>(Not Inclusive)</span>
            </div>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', marginBottom: '20px', lineHeight: 1.6 }}>
            The following NTSA fees are paid separately and are not included in the course fees above.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {ntsaFees.map((nf, i) => (
              <div
                key={i}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  borderRadius: '10px',
                  padding: '16px',
                  textAlign: 'center',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div style={{
                  fontFamily: 'Bebas Neue',
                  fontSize: '1.6rem',
                  color: '#F59E0B',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}>
                  KSh {nf.fee}
                </div>
                <div style={{
                  fontFamily: 'Barlow Condensed',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  color: 'rgba(255,255,255,0.5)',
                  letterSpacing: '0.05em',
                  lineHeight: 1.3,
                }}>
                  {nf.item}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
