'use client'

import { useState, useEffect } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function ChatsPage() {
  const [chatLogs, setChatLogs] = useState<Message[]>([])

  useEffect(() => {
    // Load initially
    const loadLogs = () => {
      const saved = localStorage.getItem('wabody_chat_logs')
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          setChatLogs(parsed)
        } catch (e) {
          console.error(e)
        }
      }
    }
    
    loadLogs()

    // Periodically poll for new messages (since localStorage events only fire across tabs)
    const interval = setInterval(loadLogs, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleClearLogs = () => {
    if (confirm('Are you sure you want to clear the chat history?')) {
      localStorage.removeItem('wabody_chat_logs')
      setChatLogs([])
      // Also broadcast storage event manually if we want to reset the public chat
      window.dispatchEvent(new Event('storage'))
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.02em' }}>
            AI Chat Logs
          </h1>
          <p className="text-gray-500 mt-1 text-sm font-medium">
            Live view of interactions with the AI Assistant.
          </p>
        </div>
        <button 
          onClick={handleClearLogs}
          disabled={chatLogs.length <= 1}
          className="text-sm px-4 py-2 bg-red-50 text-red-600 rounded-md font-bold hover:bg-red-100 transition-colors disabled:opacity-50"
        >
          Clear History
        </button>
      </div>
      
      {chatLogs.length <= 1 ? (
        <div className="bg-white p-12 rounded-xl border border-gray-100 shadow-sm text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-4 text-2xl">
            💬
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">No conversations yet</h3>
          <p className="text-gray-500 text-sm max-w-sm">
            When users interact with the AI assistant on the website, their conversations will appear here in real-time.
          </p>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col gap-6">
          {chatLogs.map((msg, i) => (
            <div 
              key={i} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#E63329] text-white rounded-tr-sm' 
                    : 'bg-gray-100 text-gray-800 rounded-tl-sm'
                }`}
                style={{ whiteSpace: 'pre-wrap' }}
              >
                <div className="text-xs font-bold mb-1 opacity-70 uppercase tracking-wider">
                  {msg.role === 'user' ? 'Site Visitor' : 'AI Assistant'}
                </div>
                {msg.content}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
