'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Check } from 'lucide-react'

export default function CoursesPage() {
  const courseData = [
    {
      title: 'CLASS A',
      category: 'MotorCycles',
      image: '/course-motorbike.png',
      rows: [
        { class: 'A2', details: '(18 years) above 50 cc', rates: '8,000' },
        { class: 'A3', details: '(21 years) above 100cc [PSV/COURIER]', rates: '5,000' },
        { class: 'A2/A3', details: 'Theory & Test Only', rates: '5,000' },
      ]
    },
    {
      title: 'CLASS B',
      category: 'Cars',
      image: '/course-car.png',
      rows: [
        { class: 'B', details: 'Light Manual (18 years)', rates: '14,000' },
        { class: 'B', details: 'B Light Auto(18 years)', rates: '14,000' },
        { class: 'B', details: 'B Light Manual/Half Course/2 driving lessons', rates: '6,500' },
        { class: 'B1', details: 'B Light Auto/Half Course/2 driving lessons', rates: '6,500' },
      ]
    },
    {
      title: 'CLASS C',
      category: 'Trucks',
      image: '/course-truck.png',
      rows: [
        { class: 'C', details: 'C1 Light trucks (22 years)', rates: '14,000' },
        { class: 'C1 + B1', details: 'C1 + B1 (22 years) Combination', rates: '20,000' },
        { class: 'C1/C', details: 'Half Course/Theory & Test/ 2 driving lessons', rates: '6,500' },
      ]
    },
    {
      title: 'Refresher courses minimum of 5 lessons',
      category: 'All Classes',
      image: '/course-refresher.png',
      rows: [
        { class: 'All', details: 'Refresher courses minimum of 5 lessons', rates: '1,000/Lesson' },
      ]
    },
    {
      title: 'CLASS D',
      category: 'Vans',
      image: '/course-truck.png', // Using truck image for vans as well or similar
      rows: [
        { class: 'D', details: 'D1 (Van 22 years) up to 14 seater [PSV] (4 Years Experience/Endorsement)', rates: '8,500' },
        { class: 'D', details: 'B Professional (21 years) Uber/Taxi (3 years experience) Endorsement', rates: '6,500' },
        { class: 'D1', details: 'Bus/PSV Endorsement', rates: '8,500' },
        { class: 'D2', details: 'Taxi/PSV Endorsement', rates: '6,500' },
        { class: 'D', details: 'PSV Full Course', rates: '14,000' },
      ]
    },
    {
      title: 'VIP COURSE',
      category: 'CLASS B ALL INCLUSIVE',
      image: '/course-vip.png',
      rows: [
        { class: 'B', details: 'All Inclusive', rates: '25,000' },
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Header */}
      <div className="bg-gray-50 border-b border-gray-200 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bebas text-red-600 tracking-tight">COURSES</h1>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-16 space-y-24">
        {courseData.map((section, idx) => (
          <div key={idx} className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image on left for odd, right for even? No, the image shows all images on left */}
            <div className="flex justify-center">
              <img 
                src={section.image} 
                alt={section.title} 
                className="max-w-full h-auto object-contain max-h-[300px]"
              />
            </div>

            {/* Content on right */}
            <div>
              <h2 className="text-2xl font-bebas text-gray-800 mb-1">{section.title}</h2>
              <p className="text-red-600 font-bold mb-6">{section.category}</p>

              <div className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
                <table className="w-full text-left">
                  <thead className="bg-yellow-400">
                    <tr>
                      <th className="px-4 py-2 text-sm font-bold border-r border-yellow-500">Class</th>
                      <th className="px-4 py-2 text-sm font-bold border-r border-yellow-500">Details</th>
                      <th className="px-4 py-2 text-sm font-bold">Rates</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {section.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-4 py-3 text-sm font-medium border-r border-gray-200">{row.class}</td>
                        <td className="px-4 py-3 text-sm text-gray-600 border-r border-gray-200">{row.details}</td>
                        <td className="px-4 py-3 text-sm font-bold text-gray-900">{row.rates}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ))}

        {/* Theoretical Driving Lessons & Other Benefits */}
        <div className="grid md:grid-cols-2 gap-16 pt-16 border-t border-gray-100">
          <div>
            <h3 className="text-2xl font-bebas text-red-600 mb-6 border-b-2 border-red-600 inline-block pb-1">Theoretical Driving Lessons</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              While driving on the road there are laws and principles that govern road users. Wabody Driving School instructors understand what is required on the road and pass down this knowledge and skills to each joining student, to make them responsible, competent and confident drivers.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              At Wabody Driving School, we assist every student to:
            </p>
            <ul className="space-y-4">
              {[
                'Maneuver easily on a modern town board',
                'How traffic is controlled on the roads',
                'Categorize of road users'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 group">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:border-red-600 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-gray-400 group-hover:bg-red-600" />
                  </div>
                  <span className="text-sm text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bebas text-red-600 mb-6 border-b-2 border-red-600 inline-block pb-1">Other Benefits:</h3>
            <ul className="space-y-2">
              {[
                'Basics Mechanics',
                'First Aid',
                'Assessment Test',
                'Car Hire',
                'Driving Test',
                'Certificate of Competency'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-gray-400" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Additional Courses & Prestige Services */}
        <div className="grid md:grid-cols-2 gap-16 pt-16 border-t border-gray-100">
          <div>
            <h3 className="text-2xl font-bebas text-red-600 mb-6 inline-block uppercase">Additional Courses</h3>
            <p className="text-red-600 font-bold text-xs mb-4 uppercase tracking-wider">Refresher Classes</p>
            <ul className="space-y-4">
              {[
                'Class B - (manual) KES. 1000 per lesson',
                'Class C1 - (manual) KES. 1000 per lesson',
                'Class B - (auto) KES. 1000 per lesson'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-gray-400" />
                  </div>
                  <span className="text-sm text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bebas text-red-600 mb-6 inline-block uppercase">Extra Prestige Services (On Request)</h3>
            <p className="text-gray-600 text-sm mb-6">
              Wabody Driving School offers extra prestige services on request at an extra fee as follows:
            </p>
            <ul className="space-y-4">
              {[
                'Special request for Lady Instructor',
                'Pick and Drop Service (Door-to-door)',
                'Unlimited Theory Lessons'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-gray-400" />
                  </div>
                  <span className="text-sm text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      {/* Bottom CTA */}
      <section className="bg-black py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/road-texture.png')] opacity-10" />
        <div className="max-w-6xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="text-2xl md:text-3xl text-white font-bebas tracking-wide">
            Smart Drivers Start Here! Lets Get You On The Road
          </h2>
          <Link href="/register" className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-12 rounded transition-all transform hover:scale-105">
            ENROLL NOW
          </Link>
        </div>
        <div className="h-2 bg-yellow-400 absolute bottom-0 left-0 right-0" />
      </section>

      <Footer />
    </div>
  )
}
