import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/dashboard/Sidebar'
import Logo from '@/components/Logo'

export default async function AlertsPage() {
  const supabase = await createClient()

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    redirect('/login')
  }

  // Fetch all competitors for the user
  const { data: competitors } = await supabase
    .from('competitors')
    .select('id, name')
    .eq('user_id', user.id)

  const competitorIds = competitors?.map(c => c.id) || []
  
  // Create a map for easy name lookup
  const competitorMap = new Map(competitors?.map(c => [c.id, c.name]))

  // Fetch all changes for these competitors
  const { data: changes } = await supabase
    .from('changes')
    .select('*')
    .in('competitor_id', competitorIds)
    .order('detected_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar user={user} activePage="alerts" />

      <main className="flex-grow">
        <header className="md:hidden bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
           <Logo className="text-xl" />
        </header>

        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Intelligence Feed</h1>
            <p className="text-gray-500 mt-1">Real-time stream of all detected competitor changes.</p>
          </div>

          <div className="space-y-6">
            {changes && changes.length > 0 ? (
              changes.map((change) => (
                <div key={change.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="px-8 py-4 bg-gray-50 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
                    <div className="flex items-center space-x-3">
                       <div className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                          {competitorMap.get(change.competitor_id)}
                       </div>
                       <span className="text-gray-300">|</span>
                       <div className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {new Date(change.detected_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                       </div>
                    </div>
                    <div className="flex items-center text-blue-600 text-xs font-bold uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">
                       <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                       AI Analyzed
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
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                   <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Feed is empty</h3>
                <p className="text-gray-500 max-w-xs mx-auto">
                  When we detect changes on your tracked sites, they will appear here in real-time.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
