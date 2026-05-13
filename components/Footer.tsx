'use client'

import Link from 'next/link'
import { Phone, MapPin, Facebook } from 'lucide-react'
import { TikTokIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={{ background: '#060d20', color: 'white' }}>
      {/* CTA banner */}
      <div className="py-12" style={{
        background: 'linear-gradient(90deg, var(--red), #c42820)',
        textAlign: 'center',
      }}>
        <div className="max-w-6xl mx-auto px-4">
          <h3 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white', marginBottom: '12px', lineHeight: 1 }}>
            Ready to Become a Smart Driver?
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '28px', fontSize: '1.05rem' }}>
            Register today and take the first step toward your driving license.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/register"
              style={{
                background: 'white', color: 'var(--red)',
                padding: '14px 32px',
                fontFamily: 'Barlow Condensed', fontWeight: 700,
                fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              📝 Enroll Now
            </Link>
            <a
              href="tel:0721913088"
              style={{
                background: 'transparent', color: 'white',
                padding: '13px 32px',
                fontFamily: 'Barlow Condensed', fontWeight: 700,
                fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                border: '2px solid rgba(255,255,255,0.6)',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
                e.currentTarget.style.borderColor = 'white'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)'
              }}
            >
              📞 Call Us
            </a>
          </div>
        </div>
      </div>

      {/* Footer body */}
      <div className="max-w-6xl mx-auto px-4 pt-16 pb-10">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div style={{ gridColumn: 'span 2' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'var(--red)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Bebas Neue', fontSize: '1.5rem', color: 'white',
              }}>
                W
              </div>
              <div>
                <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.5rem', color: 'white', lineHeight: 1 }}>Wabody</div>
                <div style={{ fontFamily: 'Barlow Condensed', fontSize: '0.65rem', color: 'var(--red)', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Driving School</div>
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '340px', marginBottom: '20px' }}>
              Smart Drivers Start Here. Serving Nairobi's Westlands corridor with professional driving instruction across three convenient locations.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { href: 'https://www.facebook.com/groups/646629615493305/posts/2063008437188742/', icon: <Facebook size={18} />, title: 'Facebook' },
                { href: 'https://www.tiktok.com/@wabodydrivingschool', icon: <TikTokIcon size={18} color="white" />, title: 'TikTok' },
                { href: 'https://www.instagram.com/wabody_driving_school/', icon: <InstagramIcon size={18} color="white" />, title: 'Instagram' },
                { href: 'https://wa.me/254746641706?text=Hi%20Wabody%20Driving%20School!%20I%27d%20like%20to%20register%20for%20driving%20lessons.', icon: <WhatsAppIcon size={18} color="white" />, title: 'WhatsApp' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.title}
                  style={{
                    width: 40, height: 40,
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.1rem',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                    color: 'white'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--red)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', color: 'white', letterSpacing: '0.05em', marginBottom: '16px' }}>
              Locations
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                'Uthiru — Behind Post Office',
                'Lower Kabete — Opp. Zillah\'s',
                'Dumbuini — Next to Acacia Academy',
              ].map((loc, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <MapPin size={14} color="var(--red)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', lineHeight: 1.5 }}>{loc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', color: 'white', letterSpacing: '0.05em', marginBottom: '16px' }}>
              Contact
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { number: '0721 913 088', href: 'tel:0721913088' },
                { number: '0719 180 046', href: 'tel:0719180046' },
                { number: '0746 641 706', href: 'tel:0746641706' },
              ].map((c, i) => (
                <a
                  key={i}
                  href={c.href}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: '0.9rem',
                    transition: 'color 0.2s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'white'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                >
                  <Phone size={13} color="var(--red)" /> {c.number}
                </a>
              ))}
            </div>

            <div style={{ marginTop: '20px' }}>
              <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '8px' }}>
                Hours
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                Mon–Fri: 8:30AM – 5:00PM<br />
                Saturday: 9:00AM – 1:00PM<br />
                Sunday: 2:00PM – 4:00PM
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          marginTop: '48px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem' }}>
            © {currentYear} Wabody Driving School. All rights reserved.
          </div>
          <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem' }}>
            Smart Drivers Start Here 🚗
          </div>
        </div>
      </div>
    </footer>
  )
}
