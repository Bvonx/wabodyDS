'use client'
import { useEffect, useRef, useState } from 'react'
import { CheckCircle, Play, Facebook, Share2 } from 'lucide-react'
import { fetchSiteSettings } from '@/lib/supabase'
import Image from 'next/image'
import Link from 'next/link'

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
    <section id="about" ref={ref} className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Top Section: Video/FB Widget & Promotional Cards */}
        <div className="grid lg:grid-cols-12 gap-8 mb-24">
          {/* Left: Video & FB Widget Placeholder */}
          <div className="lg:col-span-7 scroll-anim anim-hidden">
            <div className="bg-[#f5f6f7] rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              {/* FB Header Mockup */}
              <div className="p-4 flex items-center justify-between border-b border-gray-200 bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center text-white font-bold text-xl">W</div>
                  <div>
                    <a 
                      href="https://www.facebook.com/groups/646629615493305/posts/2063008437188742/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 font-bold text-sm leading-tight hover:underline cursor-pointer"
                    >
                      Wabody Driving School
                    </a>
                    <div className="text-gray-500 text-xs">20,014 followers</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a 
                    href="https://www.facebook.com/groups/646629615493305/posts/2063008437188742/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#f0f2f5] px-3 py-1.5 rounded flex items-center gap-2 text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    <Facebook size={16} className="text-blue-600" /> Follow Page
                  </a>
                  <a 
                    href="https://www.facebook.com/groups/646629615493305/posts/2063008437188742/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#f0f2f5] px-3 py-1.5 rounded flex items-center gap-2 text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    <Share2 size={16} /> Share
                  </a>
                </div>
              </div>

              {/* Video/Image Area */}
              <div className="relative aspect-video group cursor-pointer overflow-hidden bg-black">
                <Image 
                  src="/about-car.png" 
                  alt="Wabody Driving School Car" 
                  fill
                  className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30">
                    <Play fill="white" size={32} className="text-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-md text-xs font-medium border border-white/20">
                  INSTANT BRAKES • KEEP DISTANCE
                </div>
              </div>
            </div>
          </div>

          {/* Right: Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="scroll-anim anim-hidden delay-200 flex-1 bg-gray-50/50 p-8 rounded-2xl border border-gray-100 flex flex-col justify-center transition-all duration-300 hover:shadow-xl hover:border-red-100">
              <h3 className="text-red-600 font-bold text-2xl mb-3 tracking-tight">Become an instructor</h3>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Get a buzz from teaching? Kick start a rewarding career with tailor-made training options to suit your needs.
              </p>
              <Link 
                href="/register" 
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-lg w-fit transition-all duration-300 uppercase tracking-widest text-sm"
              >
                Click here
              </Link>
            </div>

            <div className="scroll-anim anim-hidden delay-300 flex-1 bg-gray-50/50 p-8 rounded-2xl border border-gray-100 flex flex-col justify-center transition-all duration-300 hover:shadow-xl hover:border-red-100">
              <h3 className="text-red-600 font-bold text-2xl mb-3 tracking-tight">Improve your driving</h3>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Whether recently passed or more experienced, we'll help you become a more confident, safety-savvy driver.
              </p>
              <Link 
                href="/courses" 
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-lg w-fit transition-all duration-300 uppercase tracking-widest text-sm"
              >
                Train With Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section: Detailed Values & Info */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="scroll-anim anim-hidden">
            <p className="text-red-600 font-bold text-lg mb-6 uppercase tracking-widest border-b-2 border-red-100 pb-2 w-fit">
              Our Mission
            </p>
            <p className="text-gray-700 text-xl leading-relaxed italic mb-12">
              "We're on a mission to eradicate car crashes. We do this by helping people become safe, confident drivers for life."
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">Why The Modern Driving School?</h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                {aboutText}
              </p>
              <p>
                We do this by focusing on the areas most important to our customers:
              </p>
              <ul className="space-y-4 ml-2">
                {[
                  'Professionally trained, state-certified driving instructors',
                  'Clean, late-model cars equipped with the latest safety equipment',
                  'Engaging, always-updated online courses',
                  'Online scheduling and booking to provide world-class convenience',
                  'Friendly and extremely knowledgeable phone, email and chat support'
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <CheckCircle className="text-red-500 mt-1 shrink-0" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="font-semibold text-gray-800 pt-4">
                Focusing on what's important to you has allowed us to become the fastest-growing and largest behind-the-wheel driving school in Nairobi.
              </p>
            </div>
          </div>

          <div className="scroll-anim anim-hidden delay-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">Our core values</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We have lived by these three core values since the day we opened our doors:
            </p>
            
            <div className="space-y-10">
              {[
                { title: 'People First', desc: 'Our drive is to provide a better experience for more students, everywhere.' },
                { title: 'Transparency', desc: 'Wabody is built on feedback — we give, receive, and request feedback often.' },
                { title: 'Efficiency', desc: 'We build software to allow our team and our customers to do more in less time.' }
              ].map((val, idx) => (
                <div key={idx} className="border-l-4 border-yellow-400 pl-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{idx + 1}. {val.title}</h4>
                  <p className="text-gray-600 text-lg leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 bg-red-600 text-white p-10 rounded-3xl shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 transition-transform duration-700 group-hover:scale-150"></div>
              <h3 className="text-3xl font-bold mb-4 relative z-10">People-first means safety-first</h3>
              <p className="text-red-50 leading-relaxed mb-6 relative z-10">
                You can't start a company to rid the world of car crashes without obsessing over safety. We believe the key to safety is finding and hiring the best instructors, and delivering to them the highest standard of instructor training.
              </p>
              <div className="flex items-center gap-2 font-bold text-yellow-400 relative z-10 uppercase tracking-widest text-sm">
                <CheckCircle size={18} /> Safety Verified
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scroll-anim {
          transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .anim-hidden {
          opacity: 0;
          transform: translateY(30px);
        }
        .anim-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }
        .delay-400 { transition-delay: 400ms; }
      `}</style>
    </section>
  )
}

