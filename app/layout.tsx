import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Wabody Driving School — Smart Drivers Start Here',
  description: 'Professional driving lessons in Nairobi. Locations at Uthiru, Lower Kabete & Dumbuini. Book your lesson today!',
  keywords: 'driving school nairobi, driving lessons uthiru, wabody driving school, learn to drive kenya',
  openGraph: {
    title: 'Wabody Driving School',
    description: 'Smart Drivers Start Here. Professional driving lessons in Nairobi.',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
