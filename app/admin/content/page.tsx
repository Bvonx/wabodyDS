'use client'
import { useState, useEffect } from 'react'
import { Save, CheckCircle2, Loader2, AlertCircle } from 'lucide-react'
import { fetchSiteSettings, updateSiteSettings, SiteSettings } from '@/lib/supabase'

export default function ContentManagementPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [savedMessage, setSavedMessage] = useState('')

  // Form states
  const [settings, setSettings] = useState<Partial<SiteSettings>>({
    students_count: '500+',
    locations_count: '3',
    days_count: '7',
    instructors_percent: '100%',
    hero_tagline: 'The Road to Safety Begins Here',
    about_text: 'We are Nairobi\'s premier driving school offering comprehensive driver training programs.'
  })

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true)
        const data = await fetchSiteSettings()
        if (data) {
          setSettings(data)
        }
      } catch (err) {
        console.error('Error loading settings:', err)
        setError('Failed to load current settings.')
      } finally {
        setLoading(false)
      }
    }
    loadSettings()
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setSaving(true)
      setError(null)
      await updateSiteSettings(settings)
      setSavedMessage('Content successfully updated!')
      setTimeout(() => setSavedMessage(''), 3000)
    } catch (err) {
      console.error('Error saving settings:', err)
      setError('Failed to save changes. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const updateField = (field: keyof SiteSettings, value: string) => {
    setSettings(prev => ({ ...prev, [field]: value }))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-10 h-10 text-[#E63329] animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 relative">
      {savedMessage && (
        <div className="fixed top-4 right-4 z-50 bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2 border border-green-200 shadow-lg animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 size={18} /> {savedMessage}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2">
          <AlertCircle size={18} /> {error}
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.02em' }}>
          Site Content Management
        </h1>
        <p className="text-gray-500 mt-1 text-sm font-medium">
          Edit the public-facing text and statistics on your website.
        </p>
      </div>
      
      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Banner Statistics */}
        <div className="bg-white p-6 md:p-8 rounded-xl border border-gray-100 shadow-sm">
          <div className="mb-6 border-b pb-4">
            <h2 className="text-xl font-bold text-gray-900">Banner Statistics (Red Bar)</h2>
            <p className="text-sm text-gray-500 mt-1">Update the four key metrics displayed on the homepage.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <span>🎓</span> Students Trained
              </label>
              <input 
                type="text" 
                value={settings.students_count}
                onChange={(e) => updateField('students_count', e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors text-lg font-bold"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <span>📍</span> Nairobi Locations
              </label>
              <input 
                type="text" 
                value={settings.locations_count}
                onChange={(e) => updateField('locations_count', e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors text-lg font-bold"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <span>📅</span> Days a Week
              </label>
              <input 
                type="text" 
                value={settings.days_count}
                onChange={(e) => updateField('days_count', e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors text-lg font-bold"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <span>✅</span> Certified Instructors
              </label>
              <input 
                type="text" 
                value={settings.instructors_percent}
                onChange={(e) => updateField('instructors_percent', e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors text-lg font-bold"
              />
            </div>
          </div>
        </div>

        {/* Other Website Details */}
        <div className="bg-white p-6 md:p-8 rounded-xl border border-gray-100 shadow-sm">
          <div className="mb-6 border-b pb-4">
            <h2 className="text-xl font-bold text-gray-900">Website Copy</h2>
            <p className="text-sm text-gray-500 mt-1">Edit the main text descriptions on the site.</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Hero Tagline</label>
              <input 
                type="text" 
                value={settings.hero_tagline}
                onChange={(e) => updateField('hero_tagline', e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">About Us Snippet</label>
              <textarea 
                rows={4}
                value={settings.about_text}
                onChange={(e) => updateField('about_text', e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63329] focus:bg-white transition-colors resize-none"
              />
            </div>
          </div>
        </div>

        {/* Save Actions */}
        <div className="flex justify-end pt-4 pb-12">
          <button 
            type="submit" 
            disabled={saving}
            className="bg-[#E63329] text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors shadow-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} />}
            {saving ? 'Publishing...' : 'Publish Content Changes'}
          </button>
        </div>

      </form>
    </div>
  )
}
