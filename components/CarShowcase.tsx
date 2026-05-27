'use client'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

export default function CarShowcase() {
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

  return (
    <section 
      ref={ref}
      className="w-full relative" 
      style={{ 
        background: 'var(--dark)', 
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center relative z-20">
        <div className="section-label scroll-anim anim-hidden delay-100" style={{ justifyContent: 'center', marginBottom: '16px' }}>
          Premium Fleet
        </div>
        <h2 
          className="scroll-anim anim-hidden delay-200"
          style={{ 
            fontFamily: 'Bebas Neue', 
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
            color: 'white', 
            lineHeight: 1,
            marginBottom: '40px' 
          }}
        >
          Learn With The <span style={{ color: 'var(--red)' }}>Best</span>
        </h2>
        
        <div 
          className="scroll-anim anim-hidden delay-300 relative w-full mx-auto rounded-2xl overflow-hidden"
          style={{ 
            aspectRatio: '16/9',
            boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <Image 
            src="/wabody-van-premium.webp" 
            alt="Wabody Driving School Premium Van" 
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1200px"
            priority
            style={{ transition: 'transform 0.7s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
        </div>
      </div>
    </section>
  )
}
