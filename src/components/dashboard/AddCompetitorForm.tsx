'use client'

import { addCompetitor } from '@/app/dashboard/actions'
import { useState } from 'react'

export default function AddCompetitorForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(event.currentTarget)
    const result = await addCompetitor(formData)

    if (result?.error) {
      setError(result.error)
    } else {
      ;(event.target as HTMLFormElement).reset()
    }
    setLoading(false)
  }

  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm mb-10 transition-all hover:shadow-md">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
          <svg className="w-6 h-6 text-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-900">Add New Competitor</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="e.g. Acme Corp"
              className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>
          <div>
            <label htmlFor="url" className="block text-sm font-semibold text-gray-700 mb-2">Website URL</label>
            <input
              type="url"
              id="url"
              name="url"
              required
              placeholder="https://example.com"
              className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>
        </div>
        
        {error && (
          <div className="flex items-center text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
             <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
             {error}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="w-full md:w-auto px-8 py-3 bg-blue-800 text-white rounded-xl hover:bg-blue-900 disabled:opacity-50 font-bold shadow-lg transition-all active:scale-95"
          >
            {loading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Adding...
              </span>
            ) : 'Add Competitor'}
          </button>
        </div>
      </form>
    </div>
  )
}
