'use client'
import { useEffect, useRef } from 'react'
import { Clock, User, Users, Star, ChevronRight } from 'lucide-react'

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
      icon: '🚗',
      title: 'Beginner\'s Course',
      subtitle: 'Perfect for first-timers',
      desc: 'Start from scratch with our comprehensive beginner program. Learn vehicle controls, road rules, basic maneuvers, and build the confidence to drive safely on Nairobi roads.',
      features: ['Vehicle familiarization', 'Basic road rules & signs', 'Parking techniques', 'Town & highway driving'],
      type: 'Group or Private',
      duration: 'Flexible',
      popular: false,
      color: 'var(--blue)',
    },
    {
      icon: '⭐',
      title: 'Full License Package',
      subtitle: 'Most popular choice',
      desc: 'Our flagship program covering everything from theory to practical — structured specifically to prepare you for the NTSA driving test and life on the road.',
      features: ['Complete theory sessions', 'Highway code mastery', 'NTSA test preparation', 'Mock driving exam'],
      type: 'Group or Private',
      duration: 'Full program',
      popular: true,
      color: 'var(--red)',
    },
    {
      icon: '🎯',
      title: 'Private Lessons',
      subtitle: 'One-on-one training',
      desc: 'Prefer personal attention? Our private driving lessons give you dedicated time with an instructor to focus on your specific weaknesses and build skills faster.',
      features: ['1-on-1 with instructor', 'Custom lesson plan', 'Flexible scheduling', 'Faster skill progression'],
      type: 'Private Only',
      duration: 'Per session',
      popular: false,
      color: '#059669',
    },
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

        <div className="grid md:grid-cols-3 gap-6">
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
                fontSize: '1.6rem',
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
                marginBottom: '16px',
              }}>
                {course.subtitle}
              </div>

              <p style={{
                color: course.popular ? '#4B5563' : 'rgba(255,255,255,0.6)',
                fontSize: '0.9rem',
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
                      fontSize: '0.87rem',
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
      </div>
    </section>
  )
}
