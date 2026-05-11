'use client'

import { useState } from 'react'
import { User, Lock, Bell, CheckCircle2 } from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'general' | 'security' | 'notifications'>('general')
  const [savedMessage, setSavedMessage] = useState('')

  // Mock form states
  const [businessName, setBusinessName] = useState('Wabody Driving School')
  const [email, setEmail] = useState('admin@wabody.co.ke')
  const [phone, setPhone] = useState('0721 913 088')
  
  const [emailNotifs, setEmailNotifs] = useState(true)
  const [smsNotifs, setSmsNotifs] = useState(false)
  const [weeklyReport, setWeeklyReport] = useState(true)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSavedMessage('Settings successfully saved!')
    setTimeout(() => setSavedMessage(''), 3000)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.02em' }}>
          Settings & Preferences
        </h1>
        <p className="text-gray-500 mt-1 text-sm font-medium">
          Manage your dashboard configuration and notifications.
        </p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 shrink-0 space-y-2">
          <button
            onClick={() => setActiveTab('general')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${
              activeTab === 'general' ? 'bg-[#E63329] text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <User size={18} /> General Profile
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${
              activeTab === 'security' ? 'bg-[#E63329] text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Lock size={18} /> Security
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${
              activeTab === 'notifications' ? 'bg-[#E63329] text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Bell size={18} /> Notifications
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white p-6 md:p-8 rounded-xl border border-gray-100 shadow-sm relative">
          
          {savedMessage && (
            <div className="absolute top-4 right-4 bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 border border-green-200 shadow-sm animate-in fade-in slide-in-from-top-4">
              <CheckCircle2 size={16} /> {savedMessage}
            </div>
          )}

          {/* GENERAL TAB */}
          {activeTab === 'general' && (
            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-4">Business Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700">Business Name</label>
                    <input 
                      type="text" 
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700">Support Email</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700">Primary Phone</label>
                    <input 
                      type="text" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-4 flex justify-end">
                <button type="submit" className="bg-[#E63329] text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition-colors">
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-4">Update Passcode</h3>
                <div className="max-w-md space-y-4">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700">Current Passcode</label>
                    <input 
                      type="password" 
                      placeholder="Enter current passcode"
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700">New Passcode</label>
                    <input 
                      type="password" 
                      placeholder="Enter new passcode"
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-gray-700">Confirm New Passcode</label>
                    <input 
                      type="password" 
                      placeholder="Re-enter new passcode"
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-4 flex justify-start">
                <button type="submit" className="bg-[#E63329] text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition-colors">
                  Update Passcode
                </button>
              </div>
            </form>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-4">Notification Preferences</h3>
                <div className="space-y-6">
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900">Email Alerts</h4>
                      <p className="text-sm text-gray-500">Receive an email when a new lead is submitted.</p>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => setEmailNotifs(!emailNotifs)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${emailNotifs ? 'bg-[#E63329]' : 'bg-gray-200'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${emailNotifs ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900">SMS Alerts</h4>
                      <p className="text-sm text-gray-500">Get text messages for urgent inquiries.</p>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => setSmsNotifs(!smsNotifs)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${smsNotifs ? 'bg-[#E63329]' : 'bg-gray-200'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${smsNotifs ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900">Weekly Summary</h4>
                      <p className="text-sm text-gray-500">Receive a weekly digest of all dashboard activities.</p>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => setWeeklyReport(!weeklyReport)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${weeklyReport ? 'bg-[#E63329]' : 'bg-gray-200'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${weeklyReport ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>

                </div>
              </div>
              <div className="pt-4 flex justify-end">
                <button type="submit" className="bg-[#E63329] text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition-colors">
                  Save Preferences
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  )
}
