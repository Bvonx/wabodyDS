export const dynamic = 'force-dynamic'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Courses from '@/components/Courses'
import Schedule from '@/components/Schedule'
import WhyUs from '@/components/WhyUs'
import Locations from '@/components/Locations'
import CarShowcase from '@/components/CarShowcase'
import Footer from '@/components/Footer'
import FloatingActions from '@/components/FloatingActions'
import AIChatbox from '@/components/AIChatbox'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Courses />
        <Schedule />
        <WhyUs />
        <Locations />
        <CarShowcase />
      </main>
      <Footer />
      <FloatingActions />
      <AIChatbox />
    </>
  )
}
