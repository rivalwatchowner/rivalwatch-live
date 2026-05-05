import { createClient } from '@/utils/supabase/server'
import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import Logo from '@/components/Logo'
import Sidebar from '@/components/dashboard/Sidebar'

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

  // Fetch competitor details
  const { data: competitor, error: competitorError } = await supabase
    .from('competitors')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (competitorError || !competitor) {
    notFound()
  }

  // Fetch changes
  const { data: changes, error: changesError } = await supabase
    .from('changes')
    .select('*')
    .eq('competitor_id', id)
    .order('detected_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar user={user} activePage="dashboard" />

      {/* Main Content */}
      <main className="flex-grow">
        <header className="md:hidden bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
           <Logo className="text-xl" />
        </header>

        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="mb-10">
            <Link 
              href="/dashboard" 
              className="inline-flex items-center text-sm font-bold text-blue-800 hover:text-blue-900 mb-6 group"
            >
              <svg className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              Back to Dashboard
            </Link>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
               <div>
                  <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
                    {competitor.name} <span className="text-gray-300 font-light">|</span> Intelligence
                  </h1>
                  <a href={competitor.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center">
                    {competitor.url}
                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </a>
               </div>
               <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm text-sm">
                  <span className="text-gray-500 mr-2">Status:</span>
                  <span className="text-green-600 font-bold uppercase tracking-wider text-xs">Monitoring</span>
               </div>
            </div>
          </div>

          <div className="space-y-8">
            {changes && changes.length > 0 ? (
              changes.map((change) => (
                <div key={change.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="bg-gray-50 px-8 py-4 border-b border-gray-100 flex justify-between items-center">
                    <div className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                       <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                       Detected {new Date(change.detected_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className="text-xs font-bold text-blue-800 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-widest">
                       AI Analysis
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed">
                      <div className="whitespace-pre-wrap font-medium">{change.summary}</div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-20 text-center shadow-sm">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                   <svg className="w-10 h-10 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No changes detected yet</h3>
                <p className="text-gray-500 max-w-xs mx-auto">
                  We're monitoring this site for any shifts in pricing, features, or messaging. Check back soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
