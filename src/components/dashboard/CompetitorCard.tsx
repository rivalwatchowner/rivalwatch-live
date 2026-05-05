'use client'

import { refreshCompetitor } from '@/app/dashboard/actions'
import { useState } from 'react'
import Link from 'next/link'

interface CompetitorCardProps {
  competitor: {
    id: string
    name: string
    url: string
    last_scraped_at: string | null
  }
}

export default function CompetitorCard({ competitor }: CompetitorCardProps) {
  const [loading, setLoading] = useState(false)

  const handleRefresh = async () => {
    setLoading(true)
    await refreshCompetitor(competitor.id, competitor.url)
    setLoading(false)
  }

  const formatRelativeTime = (dateString: string | null) => {
    if (!dateString) return 'Never'
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
    
    if (diffInSeconds < 60) return 'Just now'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
    return `${Math.floor(diffInSeconds / 86400)} days ago`
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mr-4 border border-gray-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
              <span className="text-xl font-bold text-blue-800">{competitor.name.charAt(0).toUpperCase()}</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-blue-800 transition-colors">{competitor.name}</h2>
              <a 
                href={competitor.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm text-gray-500 hover:text-blue-600 transition-colors flex items-center mt-1"
              >
                {new URL(competitor.url).hostname}
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              </a>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="p-2 text-gray-400 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all disabled:opacity-50"
            title="Force refresh"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            )}
          </button>
        </div>
        
        <div className="bg-gray-50 rounded-xl p-4 mb-6">
           <div className="flex items-center text-xs text-gray-500 uppercase tracking-wider mb-1">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Last Scanned
           </div>
           <p className="text-sm font-semibold text-gray-700">
             {formatRelativeTime(competitor.last_scraped_at)}
           </p>
        </div>
        
        <Link 
          href={`/dashboard/competitor/${competitor.id}/changes`}
          className="flex items-center justify-center w-full py-3 bg-white border border-gray-200 text-sm font-bold text-gray-700 rounded-xl hover:bg-gray-50 hover:border-blue-200 hover:text-blue-800 transition-all active:scale-[0.98]"
        >
          View Intelligence
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
        </Link>
      </div>
    </div>
  )
}
