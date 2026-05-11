'use client'
import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const INITIAL_MESSAGE: Message = {
  role: 'assistant',
  content: "👋 Hi! I'm Wabody's AI assistant. I can help you with:\n\n• Course info & pricing\n• Location details\n• Class schedules\n• Registration help\n\nHow can I help you today?"
}

// Pre-built knowledge base for the driving school
const KNOWLEDGE_BASE: { keywords: string[]; response: string }[] = [
  {
    keywords: ['price', 'cost', 'how much', 'fee', 'pay', 'afford', 'charge', 'pricing'],
    response: "💰 **Course Pricing:**\n\n• **Beginner Course** — Ksh 8,500\n  Covers basics, road signs, and fundamentals\n\n• **Full License Package** — Ksh 15,000\n  Complete training + license processing\n\n• **Private Lessons** — Ksh 1,500/session\n  One-on-one flexible scheduling\n\nWould you like to register for any of these? Just scroll down to our enrollment form! 📝"
  },
  {
    keywords: ['location', 'where', 'branch', 'office', 'find', 'address', 'directions'],
    response: "📍 **Our 3 Locations:**\n\n1. **Uthiru** — Behind the Post Office\n2. **Lower Kabete** — Opposite Zillah's\n3. **Dumbuini** — Next to Acacia Academy\n\nAll locations are along Nairobi's Westlands corridor for easy access. Which branch is most convenient for you?"
  },
  {
    keywords: ['schedule', 'time', 'when', 'hours', 'open', 'class', 'session', 'day'],
    response: "🕐 **Class Schedule:**\n\n• **Mon – Fri:** 8:30 AM – 5:00 PM\n• **Saturday:** 9:00 AM – 1:00 PM\n• **Sunday:** 2:00 PM – 4:00 PM\n\nYou can start any day! We recommend weekday classes for the most flexible scheduling."
  },
  {
    keywords: ['register', 'enroll', 'sign up', 'join', 'start', 'begin', 'book'],
    response: "📝 **Ready to register?**\n\nYou can enroll right now by:\n\n1. **Fill the form** below on this page\n2. **Call us** at 0721 913 088\n3. **WhatsApp** us at 0746 641 706\n\nOur team confirms within 24 hours and you can start as soon as the next business day! Scroll down to the registration form to get started. 🚗"
  },
  {
    keywords: ['license', 'ntsa', 'test', 'exam', 'driving test', 'permit'],
    response: "🪪 **License Process:**\n\nWe handle the full process for you:\n\n1. Training sessions at your preferred branch\n2. NTSA test preparation\n3. Practical driving exam prep\n4. License application assistance\n\nOur **Full License Package (Ksh 15,000)** includes all of this. Want to know more?"
  },
  {
    keywords: ['contact', 'call', 'phone', 'reach', 'whatsapp', 'talk'],
    response: "📞 **Contact Us:**\n\n• **Phone 1:** 0721 913 088\n• **Phone 2:** 0719 180 046\n• **WhatsApp:** 0746 641 706\n\n• **TikTok:** @wabodydrivingschool\n• **Instagram:** @wabody_driving_school\n\nFeel free to call or message us anytime during business hours!"
  },
  {
    keywords: ['course', 'lesson', 'training', 'learn', 'program', 'offer', 'teach'],
    response: "🎓 **Our Courses:**\n\n1. **Beginner Course** — Perfect for first-time drivers. Learn the fundamentals of safe driving.\n\n2. **Full License Package** — Complete training program from basics to getting your driving license.\n\n3. **Private Lessons** — Flexible one-on-one sessions tailored to your schedule and skill level.\n\nAll courses include both theory and practical driving sessions. Which one interests you?"
  },
  {
    keywords: ['hello', 'hi', 'hey', 'good', 'morning', 'evening', 'afternoon', 'sup', 'yo'],
    response: "👋 Hello! Welcome to Wabody Driving School! I'm here to help you with anything you need — course info, pricing, locations, or registration.\n\nWhat would you like to know?"
  },
  {
    keywords: ['thank', 'thanks', 'appreciate', 'great', 'helpful', 'awesome'],
    response: "😊 You're welcome! I'm glad I could help. If you have any more questions, feel free to ask.\n\nReady to start driving? Scroll down to register or call us at **0721 913 088**! 🚗"
  }
]

function getAIResponse(input: string): string {
  const lower = input.toLowerCase()
  
  for (const item of KNOWLEDGE_BASE) {
    if (item.keywords.some(kw => lower.includes(kw))) {
      return item.response
    }
  }
  
  return "🤔 Great question! I might not have the exact answer, but our team can definitely help.\n\n**Reach out directly:**\n• 📞 Call: 0721 913 088\n• 💬 WhatsApp: 0746 641 706\n\nOr try asking me about:\n• Course pricing\n• Locations & directions\n• Class schedules\n• How to register"
}

export default function AIChatbox() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('wabody_chat_logs')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed.length > 0) setMessages(parsed)
      } catch (e) {
        console.error('Failed to parse chat logs')
      }
    }
  }, [])

  // Save to local storage whenever messages change
  useEffect(() => {
    localStorage.setItem('wabody_chat_logs', JSON.stringify(messages))
  }, [messages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  const handleSend = async () => {
    if (!input.trim()) return
    const userMsg: Message = { role: 'user', content: input.trim() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    // Simulate AI "thinking" delay
    await new Promise(r => setTimeout(r, 800 + Math.random() * 700))
    
    const response = getAIResponse(userMsg.content)
    setIsTyping(false)
    setMessages(prev => [...prev, { role: 'assistant', content: response }])
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-7 right-7 md:right-[60px] lg:right-[100px] z-[998]"
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--blue) 0%, #2952cc 100%)',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(26, 58, 143, 0.5)',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          color: 'white',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.08)'
          e.currentTarget.style.boxShadow = '0 6px 28px rgba(26, 58, 143, 0.6)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)'
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(26, 58, 143, 0.5)'
        }}
        aria-label="AI Assistant"
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a8.5 8.5 0 0 0-8.5 8.5c0 1.8.6 3.5 1.6 4.9L3 21l5.6-2.1c1.1.5 2.2.8 3.4.8a8.5 8.5 0 0 0 0-17z" />
            <circle cx="9" cy="11" r="1" fill="white" />
            <circle cx="12" cy="11" r="1" fill="white" />
            <circle cx="15" cy="11" r="1" fill="white" />
          </svg>
        )}
      </button>

      {/* Notification dot when closed */}
      {!isOpen && (
        <div 
          className="fixed bottom-[74px] right-7 md:right-[60px] lg:right-[100px] z-[999]"
          style={{
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          background: 'var(--red)',
          border: '2px solid white',
          animation: 'pulse-slow 1.5s ease-in-out infinite',
        }} />
      )}

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="fixed bottom-[96px] right-4 md:right-[60px] lg:right-[100px] z-[998] flex flex-col"
          style={{
          width: '380px',
          maxWidth: 'calc(100vw - 32px)',
          maxHeight: '520px',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 12px 48px rgba(0,0,0,0.25)',
          animation: 'fadeInUp 0.3s ease',
          background: '#f9fafb',
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, var(--dark) 0%, var(--blue) 100%)',
            padding: '18px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'var(--red)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Bebas Neue', fontSize: '1.2rem', color: 'white',
              flexShrink: 0,
            }}>
              W
            </div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: 'Barlow Condensed', fontWeight: 700, color: 'white',
                fontSize: '1rem', letterSpacing: '0.05em',
              }}>
                Wabody AI Assistant
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)',
                fontFamily: 'Barlow',
              }}>
                <div style={{
                  width: 7, height: 7, borderRadius: '50%',
                  background: '#4ade80',
                }} />
                Online • Replies instantly
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                borderRadius: '8px',
                width: 32, height: 32,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                color: 'white',
                transition: 'background 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '340px',
            minHeight: '250px',
          }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div style={{
                  maxWidth: '85%',
                  padding: '10px 14px',
                  borderRadius: msg.role === 'user'
                    ? '16px 16px 4px 16px'
                    : '16px 16px 16px 4px',
                  background: msg.role === 'user'
                    ? 'linear-gradient(135deg, var(--blue), #2952cc)'
                    : 'white',
                  color: msg.role === 'user' ? 'white' : '#374151',
                  fontSize: '0.88rem',
                  lineHeight: 1.6,
                  fontFamily: 'Barlow, sans-serif',
                  boxShadow: msg.role === 'user'
                    ? 'none'
                    : '0 1px 4px rgba(0,0,0,0.06)',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}>
                  {msg.content.split(/(\*\*[^*]+\*\*)/).map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return <strong key={j}>{part.slice(2, -2)}</strong>
                    }
                    return part
                  })}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{
                  padding: '12px 18px',
                  borderRadius: '16px 16px 16px 4px',
                  background: 'white',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                  display: 'flex',
                  gap: '5px',
                  alignItems: 'center',
                }}>
                  {[0, 1, 2].map(i => (
                    <div
                      key={i}
                      style={{
                        width: 7, height: 7,
                        borderRadius: '50%',
                        background: '#9ca3af',
                        animation: `typingDot 1.4s ease-in-out ${i * 0.2}s infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div style={{
              padding: '0 16px 8px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
            }}>
              {['💰 Pricing', '📍 Locations', '🕐 Schedule', '📝 Register'].map((q, i) => (
                <button
                  key={i}
                  onClick={() => {
                    const text = q.replace(/^[^\s]+ /, '')
                    setInput('')
                    const userMsg: Message = { role: 'user', content: text }
                    setMessages(prev => [...prev, userMsg])
                    setIsTyping(true)
                    setTimeout(() => {
                      const response = getAIResponse(text)
                      setIsTyping(false)
                      setMessages(prev => [...prev, { role: 'assistant', content: response }])
                    }, 800 + Math.random() * 700)
                  }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '20px',
                    border: '1px solid #e5e7eb',
                    background: 'white',
                    color: '#374151',
                    fontSize: '0.78rem',
                    fontFamily: 'Barlow, sans-serif',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'var(--blue)'
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.borderColor = 'var(--blue)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'white'
                    e.currentTarget.style.color = '#374151'
                    e.currentTarget.style.borderColor = '#e5e7eb'
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{
            padding: '12px 16px',
            borderTop: '1px solid #e5e7eb',
            background: 'white',
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
          }}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about courses, pricing..."
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid #e5e7eb',
                background: '#f9fafb',
                fontSize: '0.9rem',
                fontFamily: 'Barlow, sans-serif',
                outline: 'none',
                transition: 'border-color 0.2s ease',
                color: '#111827',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--blue)'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              style={{
                width: 40, height: 40,
                borderRadius: '12px',
                background: input.trim() ? 'var(--red)' : '#e5e7eb',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: input.trim() ? 'pointer' : 'default',
                transition: 'all 0.2s ease',
                flexShrink: 0,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={input.trim() ? 'white' : '#9ca3af'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>
    </>
  )
}
