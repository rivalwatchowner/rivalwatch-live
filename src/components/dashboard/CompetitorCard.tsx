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

  return (
    <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{competitor.name}</h2>
          <a 
            href={competitor.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm text-indigo-600 hover:underline break-all"
          >
            {competitor.url}
          </a>
        </div>
        <button
          onClick={handleRefresh}
          disabled={loading}
          className="text-gray-400 hover:text-indigo-600 disabled:opacity-50"
          title="Refresh"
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
      
      <div className="mt-4">
        <p className="text-xs text-gray-500">
          Last checked: {competitor.last_scraped_at ? new Date(competitor.last_scraped_at).toLocaleString() : 'Never'}
        </p>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <Link 
          href={`/dashboard/competitor/${competitor.id}/changes`}
          className="text-sm text-indigo-600 font-medium hover:text-indigo-800"
        >
          View Changes
        </Link>
      </div>
    </div>
  )
}
