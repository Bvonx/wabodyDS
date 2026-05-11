'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function AdminDashboard() {
  const [editingLead, setEditingLead] = useState<any>(null)

  const stats = [
    { label: 'Total Leads', value: '1,248', change: '+12%', isPositive: true },
    { label: 'Active Chats', value: '42', change: '+5%', isPositive: true },
    { label: 'Classes Scheduled', value: '156', change: '-2%', isPositive: false },
    { label: 'Conversion Rate', value: '24.8%', change: '+4.3%', isPositive: true },
  ]

  const recentLeads = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '0712345678', date: 'Today, 10:42 AM', status: 'New' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '0723456789', date: 'Today, 09:15 AM', status: 'Contacted' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '0734567890', date: 'Yesterday', status: 'Enrolled' },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', phone: '0745678901', date: 'Yesterday', status: 'New' },
    { id: 5, name: 'David Brown', email: 'david@example.com', phone: '0756789012', date: 'May 8, 2026', status: 'Contacted' },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.02em' }}>
          Dashboard Overview
        </h1>
        <p className="text-gray-500 mt-1 text-sm font-medium">
          Welcome back, here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
              {stat.label}
            </div>
            <div className="flex items-baseline gap-4">
              <div className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Bebas Neue' }}>
                {stat.value}
              </div>
              <div className={`text-sm font-bold ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Leads Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Barlow Condensed', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Recent Leads
          </h2>
          <Link href="/admin/leads" className="text-sm font-bold text-[#E63329] hover:text-[#c42820] transition-colors">
            View All →
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          {/* Desktop Table */}
          <table className="w-full text-left text-sm whitespace-nowrap hidden md:table">
            <thead className="bg-gray-50 text-gray-500 font-semibold uppercase tracking-wider text-xs border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {recentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{lead.name}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{lead.email}</div>
                  </td>
                  <td className="px-6 py-4 font-medium">{lead.phone}</td>
                  <td className="px-6 py-4 text-gray-500 font-medium">{lead.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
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
                      className="text-gray-400 hover:text-[#E63329] transition-colors font-medium"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-gray-100">
            {recentLeads.map((lead) => (
              <div key={lead.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="font-bold text-gray-900">{lead.name}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{lead.email}</div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    lead.status === 'New' ? 'bg-blue-100 text-blue-800' :
                    lead.status === 'Contacted' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {lead.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                  <div className="bg-white border border-gray-100 rounded-lg p-2">
                    <div className="text-gray-400 text-[10px] uppercase font-bold tracking-wider mb-1">Phone</div>
                    <div className="font-medium text-gray-900">{lead.phone}</div>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-lg p-2">
                    <div className="text-gray-400 text-[10px] uppercase font-bold tracking-wider mb-1">Date</div>
                    <div className="font-medium text-gray-900 text-xs">{lead.date}</div>
                  </div>
                </div>
                
                <button 
                  onClick={() => setEditingLead(lead)}
                  className="w-full py-2.5 bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-[#E63329] rounded-lg transition-colors font-bold text-sm border border-gray-200"
                >
                  Edit Lead
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingLead && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-fadeInUp">
            <h3 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.05em' }}>
              Edit Lead: {editingLead.name}
            </h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Status</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:border-[#E63329] focus:ring-1 focus:ring-[#E63329] outline-none">
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Enrolled">Enrolled</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Internal Notes</label>
                <textarea 
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 h-24 focus:border-[#E63329] focus:ring-1 focus:ring-[#E63329] outline-none" 
                  placeholder="Add notes about this lead..."
                />
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setEditingLead(null)}
                className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  alert('Changes saved successfully! (Simulated)')
                  setEditingLead(null)
                }}
                className="px-4 py-2 text-sm font-bold bg-[#E63329] text-white rounded-lg hover:bg-[#c42820] transition-colors shadow-sm"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
