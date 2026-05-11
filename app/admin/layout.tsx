'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Users, MessageSquare, Settings, LogOut, Menu, X, ShieldAlert, Edit3 } from 'lucide-react'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [isSidebarOpen, setSidebarOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [passcode, setPasscode] = useState('')
  const [error, setError] = useState(false)
  const [isChecking, setIsChecking] = useState(true)

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Leads', href: '/admin/leads', icon: <Users size={20} /> },
    { name: 'Chat Logs', href: '/admin/chats', icon: <MessageSquare size={20} /> },
    { name: 'Site Content', href: '/admin/content', icon: <Edit3 size={20} /> },
    { name: 'Settings', href: '/admin/settings', icon: <Settings size={20} /> },
  ]

  useEffect(() => {
    const auth = sessionStorage.getItem('wabody_admin_auth')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
    // Set sidebar open by default on larger screens
    if (window.innerWidth >= 1024) {
      setSidebarOpen(true)
    }
    setIsChecking(false)
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (passcode === 'wabody-admin-2026') {
      sessionStorage.setItem('wabody_admin_auth', 'true')
      setIsAuthenticated(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('wabody_admin_auth')
    setIsAuthenticated(false)
  }

  if (isChecking) return null;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4" style={{ fontFamily: 'Barlow, sans-serif' }}>
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 transform transition-all relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-[#E63329]" />
          <div className="text-center mb-8 mt-2">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-[#E63329] mx-auto mb-4 shadow-sm border border-gray-200">
              <ShieldAlert size={32} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.05em' }}>
              Secure Area
            </h1>
            <p className="text-gray-500 text-sm font-medium px-4">Please enter the administrator passcode to access the Wabody dashboard.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input
                type="password"
                value={passcode}
                onChange={(e) => { setPasscode(e.target.value); setError(false); }}
                placeholder="Enter Passcode"
                className={`w-full px-4 py-3 rounded-xl border ${error ? 'border-red-500 focus:ring-red-500 bg-red-50' : 'border-gray-200 focus:border-[#E63329] focus:ring-[#E63329]'} focus:ring-2 focus:outline-none transition-all font-medium text-center tracking-widest`}
              />
              {error && <p className="text-red-500 text-xs font-bold mt-2 text-center animate-bounce">Incorrect passcode. Please try again.</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-[#E63329] text-white py-3 rounded-xl font-bold text-lg hover:bg-[#c42820] transition-colors shadow-md flex items-center justify-center gap-2"
              style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.05em' }}
            >
              Access Dashboard
            </button>
          </form>
          
          <div className="mt-8 text-center">
             <Link href="/" className="text-gray-400 hover:text-gray-600 text-sm font-bold transition-colors uppercase tracking-wider">
               &larr; Back to Website
             </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex" style={{ fontFamily: 'Barlow, sans-serif' }}>
      {/* Mobile Backdrop Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 text-gray-900 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 shadow-2xl lg:shadow-none`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#E63329] flex items-center justify-center text-white font-bold text-lg" style={{ fontFamily: 'Bebas Neue' }}>
              W
            </div>
            <span className="font-bold tracking-wider text-gray-900" style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '0.05em' }}>
              ADMIN PANEL
            </span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400 hover:text-[#E63329] transition-colors">
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => {
                  if (window.innerWidth < 1024) setSidebarOpen(false)
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium ${
                  isActive 
                    ? 'bg-[#E63329] text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#E63329]'
                }`}
              >
                {item.icon}
                <span className="font-medium tracking-wide">{item.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-white">
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-3 px-4 py-3 w-full rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors border border-transparent hover:border-red-100"
          >
            <LogOut size={20} />
            <span className="font-bold tracking-wide">Secure Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden relative">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 z-30 shadow-sm">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-gray-500 hover:text-[#E63329] transition-colors lg:hidden p-2 -ml-2"
          >
            <Menu size={24} />
          </button>
          
          <div className="flex-1" />

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-bold text-gray-900">Admin User</div>
              <div className="text-xs text-gray-500 font-medium">Administrator</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-[#E63329] font-bold border-2 border-white shadow-sm" style={{ fontFamily: 'Bebas Neue', fontSize: '1.1rem' }}>
              AU
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-gray-50/50">
          {children}
        </main>
      </div>
    </div>
  )
}
