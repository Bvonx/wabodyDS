'use client'
import { useState, useEffect } from 'react'
import { fetchLeads, updateLeadStatus, Lead } from '@/lib/supabase'
import { Calendar, Mail, Phone, MapPin, BookOpen, Clock, MoreHorizontal, CheckCircle2, UserCheck, UserPlus } from 'lucide-react'

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingLead, setEditingLead] = useState<Lead | null>(null)

  const loadLeads = async () => {
    try {
      setLoading(true)
      const data = await fetchLeads()
      setLeads(data)
    } catch (err) {
      console.error('Error fetching leads:', err)
      setError('Failed to load leads. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLeads()
  }, [])

  const handleStatusUpdate = async (id: string, newStatus: Lead['status']) => {
    try {
      await updateLeadStatus(id, newStatus)
      setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l))
      setEditingLead(null)
    } catch (err) {
      console.error('Error updating status:', err)
      alert('Failed to update status.')
    }
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-[#E63329] rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.02em' }}>
            Manage Leads
          </h1>
          <p className="text-gray-500 mt-1 text-sm font-medium">
            Track and manage prospective students from your contact form.
          </p>
        </div>
        <button 
          onClick={loadLeads}
          className="text-sm font-bold text-gray-500 hover:text-[#E63329] transition-colors flex items-center gap-1"
        >
          <Clock size={14} /> Refresh Data
        </button>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm font-medium">
          {error}
        </div>
      )}

      {leads.length === 0 ? (
        <div className="bg-white p-12 rounded-xl border border-gray-100 shadow-sm text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4 text-2xl">
            📭
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">No Leads Yet</h3>
          <p className="text-gray-500 text-sm max-w-sm">
            When students fill out the enrollment form on the website, they will appear here.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-500 font-semibold uppercase tracking-wider text-xs border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">Preference</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900 flex items-center gap-2">
                        {lead.name}
                      </div>
                      <div className="flex flex-col gap-0.5 mt-1">
                        <a href={`tel:${lead.phone}`} className="text-gray-500 text-xs flex items-center gap-1 hover:text-[#E63329]">
                          <Phone size={10} /> {lead.phone}
                        </a>
                        {lead.email && (
                          <div className="text-gray-400 text-[10px] flex items-center gap-1">
                            <Mail size={10} /> {lead.email}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        {lead.location && (
                          <span className="text-gray-700 text-xs flex items-center gap-1 font-medium capitalize">
                            <MapPin size={10} className="text-[#E63329]" /> {lead.location}
                          </span>
                        )}
                        {lead.course && (
                          <span className="text-gray-500 text-[11px] flex items-center gap-1 capitalize">
                            <BookOpen size={10} /> {lead.course.replace('-', ' ')}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500 font-medium text-xs">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} /> {formatDate(lead.created_at)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        lead.status === 'New' ? 'bg-blue-100 text-blue-800' :
                        lead.status === 'Contacted' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setEditingLead(lead)}
                        className="p-2 text-gray-400 hover:text-[#E63329] transition-colors"
                        title="Update Status"
                      >
                        <MoreHorizontal size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Status Modal */}
      {editingLead && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 animate-fadeInUp">
            <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.05em' }}>
              Update Lead Status
            </h3>
            <p className="text-sm text-gray-500 mb-6">Changing status for <strong>{editingLead.name}</strong></p>
            
            <div className="grid grid-cols-1 gap-3 mb-8">
              <button 
                onClick={() => handleStatusUpdate(editingLead.id, 'New')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border font-bold text-sm transition-all ${
                  editingLead.status === 'New' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <UserPlus size={18} /> Mark as New
              </button>
              <button 
                onClick={() => handleStatusUpdate(editingLead.id, 'Contacted')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border font-bold text-sm transition-all ${
                  editingLead.status === 'Contacted' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <UserCheck size={18} /> Mark as Contacted
              </button>
              <button 
                onClick={() => handleStatusUpdate(editingLead.id, 'Enrolled')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border font-bold text-sm transition-all ${
                  editingLead.status === 'Enrolled' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <CheckCircle2 size={18} /> Mark as Enrolled
              </button>
            </div>

            <button 
              onClick={() => setEditingLead(null)}
              className="w-full py-3 text-sm font-bold text-gray-400 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
