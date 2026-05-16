'use client'
import { useEffect, useRef, useState } from 'react'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { TikTokIcon, InstagramIcon } from './SocialIcons'
import { insertLead } from '@/lib/supabase'

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', location: '', course: '', message: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone) return
    setStatus('loading')
    
    try {
      await insertLead({
        name: form.name,
        phone: form.phone,
        email: form.email || undefined,
        location: form.location || undefined,
        course: form.course || undefined,
        message: form.message || undefined
      })
      setStatus('success')
    } catch (err) {
      console.error('Error submitting lead:', err)
      setStatus('error')
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '13px 16px',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '8px',
    color: 'white',
    fontSize: '0.95rem',
    fontFamily: 'Barlow, sans-serif',
    outline: 'none',
    transition: 'all 0.2s ease',
  }

  const labelStyle = {
    display: 'block',
    fontFamily: 'Barlow Condensed',
    fontWeight: 600,
    fontSize: '0.8rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase' as const,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: '6px',
  }

  return (
    <section
      id="contact"
      className="py-16 md:py-24"
      style={{
        background: 'var(--dark)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background effects */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(230,51,41,0.1) 0%, transparent 50%), radial-gradient(circle at 10% 80%, rgba(26,58,143,0.2) 0%, transparent 50%)',
      }} />

      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — info */}
          <div>
            <div className="section-label scroll-anim anim-hidden" style={{ color: '#FF6B6B', marginBottom: '16px' }}>
              Register Today
            </div>
            <h2
              className="scroll-anim anim-hidden delay-100"
              style={{
                fontFamily: 'Bebas Neue',
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                color: 'white',
                lineHeight: 0.95,
                marginBottom: '20px',
              }}
            >
              Start Your<br />
              <span style={{ color: 'var(--red)' }}>Driving Journey</span>
            </h2>
            <p
              className="scroll-anim anim-hidden delay-200"
              style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '40px', fontSize: '1.05rem' }}
            >
              Ready to hit the road? Fill out the form and our team will get back to you within 24 hours
              to confirm your enrollment and schedule your first session.
            </p>

            {/* Steps */}
            <div className="scroll-anim anim-hidden delay-300" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { step: '01', title: 'Fill the Form', desc: 'Tell us your preferred location and course type.' },
                { step: '02', title: 'Get Confirmed', desc: 'Our team contacts you to finalize your schedule.' },
                { step: '03', title: 'Start Learning', desc: 'Attend your first class and begin your journey.' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{
                    fontFamily: 'Bebas Neue',
                    fontSize: '1.8rem',
                    color: 'var(--red)',
                    lineHeight: 1,
                    flexShrink: 0,
                    width: '44px',
                  }}>
                    {item.step}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, color: 'white', fontSize: '1rem', letterSpacing: '0.05em', marginBottom: '4px' }}>
                      {item.title}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div
              className="scroll-anim anim-hidden delay-400"
              style={{
                marginTop: '48px',
                padding: '24px',
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>
                Follow Us Online
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <a
                  href="https://www.tiktok.com/@wabodydrivingschool"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '10px 16px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    color: 'white',
                    fontFamily: 'Barlow Condensed',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    letterSpacing: '0.05em',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                >
                  <TikTokIcon size={18} color="white" /> TikTok
                </a>
                <a
                  href="https://www.instagram.com/wabody_driving_school/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '10px 16px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    color: 'white',
                    fontFamily: 'Barlow Condensed',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    letterSpacing: '0.05em',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                >
                  <InstagramIcon size={18} color="white" /> Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="scroll-anim anim-hidden delay-200">
            <div style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '20px',
              padding: '40px',
              backdropFilter: 'blur(10px)',
            }}>
              {status === 'success' ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: 'rgba(5,150,105,0.15)',
                    border: '3px solid #059669',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 24px',
                  }}>
                    <CheckCircle size={36} color="#059669" />
                  </div>
                  <div style={{ fontFamily: 'Bebas Neue', fontSize: '2rem', color: 'white', marginBottom: '12px' }}>
                    Registration Received!
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: '28px' }}>
                    Thank you, <strong style={{ color: 'white' }}>{form.name}</strong>! We'll contact you on <strong style={{ color: 'white' }}>{form.phone}</strong> within 24 hours to confirm your enrollment.
                  </p>
                  <button
                    onClick={() => { setStatus('idle'); setForm({ name: '', phone: '', email: '', location: '', course: '', message: '' }) }}
                    className="btn-red"
                    style={{ borderRadius: '8px' }}
                  >
                    Register Another
                  </button>
                </div>
              ) : status === 'error' ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: 'rgba(230,51,41,0.15)',
                    border: '3px solid #E63329',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 24px',
                  }}>
                    <AlertCircle size={36} color="#E63329" />
                  </div>
                  <div style={{ fontFamily: 'Bebas Neue', fontSize: '2rem', color: 'white', marginBottom: '12px' }}>
                    Submission Failed
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: '28px' }}>
                    We encountered an error saving your registration. Please check your connection and try again, or call us directly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-red"
                    style={{ borderRadius: '8px' }}
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.8rem', color: 'white', marginBottom: '28px', letterSpacing: '0.03em' }}>
                    Enrollment Form
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label style={labelStyle}>Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          style={inputStyle}
                          onFocus={e => e.target.style.borderColor = 'var(--red)'}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                          required
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="07XX XXX XXX"
                          style={inputStyle}
                          onFocus={e => e.target.style.borderColor = 'var(--red)'}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle}>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com (optional)"
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = 'var(--red)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label style={labelStyle}>Preferred Location</label>
                        <select
                          name="location"
                          value={form.location}
                          onChange={handleChange}
                          style={{ ...inputStyle, appearance: 'none' as const, cursor: 'pointer' }}
                          onFocus={e => e.target.style.borderColor = 'var(--red)'}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                        >
                          <option value="" style={{ background: '#1a1a2e' }}>Select branch</option>
                          <option value="uthiru" style={{ background: '#1a1a2e' }}>Uthiru — Behind Post Office</option>
                          <option value="kabete" style={{ background: '#1a1a2e' }}>Lower Kabete — Opp. Zilah's Mart</option>
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Course Type</label>
                        <select
                          name="course"
                          value={form.course}
                          onChange={handleChange}
                          style={{ ...inputStyle, appearance: 'none' as const, cursor: 'pointer' }}
                          onFocus={e => e.target.style.borderColor = 'var(--red)'}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                        >
                          <option value="" style={{ background: '#1a1a2e' }}>Select course</option>
                          <option value="a2-motorbike" style={{ background: '#1a1a2e' }}>A2 — Motorbike (KSh 10,000)</option>
                          <option value="b3-psv" style={{ background: '#1a1a2e' }}>B3 — PSV (KSh 10,000)</option>
                          <option value="b-light" style={{ background: '#1a1a2e' }}>B — Light Vehicle (KSh 15,000)</option>
                          <option value="d1-van" style={{ background: '#1a1a2e' }}>D1 — Van (KSh 10,000)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle}>Message / Questions</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Any questions or special requirements..."
                        rows={3}
                        style={{ ...inputStyle, resize: 'vertical', minHeight: '90px' }}
                        onFocus={e => e.target.style.borderColor = 'var(--red)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                      />
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={status === 'loading' || !form.name || !form.phone}
                      className="btn-red"
                      style={{
                        width: '100%',
                        justifyContent: 'center',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        padding: '16px',
                        opacity: (!form.name || !form.phone) ? 0.5 : 1,
                        cursor: (!form.name || !form.phone) ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {status === 'loading' ? (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{
                            width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)',
                            borderTopColor: 'white', borderRadius: '50%',
                            animation: 'spin 0.8s linear infinite',
                          }} />
                          Submitting...
                        </span>
                      ) : (
                        <>
                          <Send size={16} /> Submit Registration
                        </>
                      )}
                    </button>

                    <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem', textAlign: 'center', lineHeight: 1.5 }}>
                      * Required fields. We'll contact you within 24 hours to confirm.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  )
}
