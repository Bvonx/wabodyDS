'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { insertLead } from '@/lib/supabase'
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    tel: '',
    email: '',
    course: '',
    startDate: '',
    branch: ''
  })

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      await insertLead({
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        phone: formData.phone || formData.tel,
        email: formData.email,
        course: formData.course,
        location: formData.branch,
        message: `Preferred Start Date: ${formData.startDate}${formData.tel ? ` | Alt Tel: ${formData.tel}` : ''}`
      })
      setStatus('success')
      setFormData({
        firstName: '',
        lastName: '',
        phone: '',
        tel: '',
        email: '',
        course: '',
        startDate: '',
        branch: ''
      })
    } catch (err: any) {
      console.error('Registration error:', err)
      setStatus('error')
      setErrorMessage(err.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Header Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/registration-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl text-white mb-4 tracking-wider font-bebas">Registration</h1>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-gray-300 max-w-lg mx-auto text-sm md:text-base leading-relaxed font-medium">
            Wabody Driving School offers driving lessons according to NTSA new driving curriculum.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 md:py-24 px-4 flex-1">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-2">
              Enquire About Our <span className="bg-yellow-400 px-2 py-1 text-black skew-x-[-10deg] inline-block"><span className="skew-x-[10deg] inline-block">Classes</span></span>
            </h2>
          </div>

          {status === 'success' ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center animate-fadeInUp">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="text-green-600 w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-green-900 mb-2">Registration Successful!</h3>
              <p className="text-green-700 mb-8">Thank you for enrolling. Our team will contact you shortly to finalize your registration.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="btn-red"
              >
                Enroll Another Student
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3 text-red-700 animate-shake">
                  <AlertCircle size={20} />
                  <p>{errorMessage}</p>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                  />
                </div>
                <div className="space-y-1">
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                  />
                </div>
                <div className="space-y-1">
                  <input
                    type="tel"
                    name="tel"
                    value={formData.tel}
                    onChange={handleChange}
                    placeholder="Tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                />
              </div>

              <div className="space-y-1">
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all text-gray-700"
                >
                  <option value="" disabled>-Select Class-</option>
                  <option value="Class A (Motorbikes)">Class A (Motorbikes)</option>
                  <option value="Class B (Light Vehicles)">Class B (Light Vehicles)</option>
                  <option value="Class C (Heavy Vehicles)">Class C (Heavy Vehicles)</option>
                  <option value="Class D (Van/Bus)">Class D (Van/Bus)</option>
                  <option value="Refresher Course">Refresher Course</option>
                </select>
              </div>

              <div className="space-y-1">
                <input
                  type="text"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  placeholder="Preferred Start Date"
                  onFocus={(e) => e.target.type = 'date'}
                  onBlur={(e) => e.target.type = 'text'}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                />
              </div>

              <div className="space-y-1">
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all text-gray-700"
                >
                  <option value="" disabled>Select Branch</option>
                  <option value="Uthiru">Uthiru (Head Office)</option>
                  <option value="Lower Kabete">Lower Kabete</option>
                  <option value="Dumbuini">Dumbuini</option>
                </select>
              </div>

              {/* reCAPTCHA Placeholder */}
              <div className="border border-gray-200 bg-gray-50 rounded p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="captcha" className="w-5 h-5 accent-red-600" required />
                  <label htmlFor="captcha" className="text-sm font-medium text-gray-700">I'm not a robot</label>
                </div>
                <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="reCAPTCHA" className="w-8 h-8 opacity-50" />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Processing...
                  </>
                ) : (
                  'SUBMIT'
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
