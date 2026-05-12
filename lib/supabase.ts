import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'

if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  if (process.env.NODE_ENV === 'production') {
    console.error('CRITICAL: Supabase credentials missing in production environment!')
  } else {
    console.warn('Supabase URL or Anon Key is missing. Check your .env.local file.')
  }
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// --- Types ---

export interface Lead {
  id: string
  created_at: string
  name: string
  phone: string
  email?: string
  location?: string
  course?: string
  message?: string
  status: 'New' | 'Contacted' | 'Enrolled'
}

export interface SiteSettings {
  id: string
  hero_tagline: string
  about_text: string
  students_count: string
  locations_count: string
  days_count: string
  instructors_percent: string
  updated_at: string
}

// --- Helper Functions ---

export async function insertLead(lead: Omit<Lead, 'id' | 'created_at' | 'status'>) {
  const { data, error } = await supabase
    .from('leads')
    .insert([{ ...lead, status: 'New' }])
    .select()
  
  if (error) throw error
  return data?.[0]
}

export async function fetchLeads() {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data as Lead[]
}

export async function updateLeadStatus(id: string, status: Lead['status']) {
  const { data, error } = await supabase
    .from('leads')
    .update({ status })
    .eq('id', id)
    .select()
  
  if (error) throw error
  return data?.[0]
}

export async function fetchSiteSettings() {
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 'current')
    .single()
  
  if (error && error.code !== 'PGRST116') throw error // PGRST116 is "No rows found"
  return data as SiteSettings | null
}

export async function updateSiteSettings(settings: Partial<Omit<SiteSettings, 'id' | 'updated_at'>>) {
  const { data, error } = await supabase
    .from('site_settings')
    .update({ ...settings, updated_at: new Date().toISOString() })
    .eq('id', 'current')
    .select()
  
  if (error) throw error
  return data?.[0]
}
