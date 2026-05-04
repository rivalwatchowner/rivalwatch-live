import { createClient } from '@/utils/supabase/server'
import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'

export default async function CompetitorChangesPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    redirect('/login')
  }

  // Fetch competitor details to verify ownership and show name
  const { data: competitor, error: competitorError } = await supabase
    .from('competitors')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (competitorError || !competitor) {
    notFound()
  }

  // Fetch changes for this competitor
  const { data: changes, error: changesError } = await supabase
    .from('changes')
    .select('*')
    .eq('competitor_id', id)
    .order('detected_at', { ascending: false })

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link 
          href="/dashboard" 
          className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center mb-4"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Changes for {competitor.name}</h1>
        <p className="text-gray-500 text-sm break-all">{competitor.url}</p>
      </div>

      <div className="space-y-6">
        {changes && changes.length > 0 ? (
          changes.map((change) => (
            <div key={change.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Detected on {new Date(change.detected_at).toLocaleString()}
                </span>
              </div>
              <div className="prose prose-sm max-w-none text-gray-700">
                {/* Assuming summary is markdown or plain text with bullet points */}
                <div className="whitespace-pre-wrap">{change.summary}</div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg p-12 text-center">
            <h3 className="text-lg font-medium text-gray-900">No changes detected yet</h3>
            <p className="mt-2 text-sm text-gray-500">
              We'll notify you and list changes here as soon as we detect them.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
