import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import CompetitorCard from '@/components/dashboard/CompetitorCard'
import AddCompetitorForm from '@/components/dashboard/AddCompetitorForm'
import Logo from '@/components/Logo'
import Sidebar from '@/components/dashboard/Sidebar'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    redirect('/login')
  }

  // Fetch competitors
  const { data: competitors, error: competitorsError } = await supabase
    .from('competitors')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Fetch changes count for stats
  const { count: changesCount } = await supabase
    .from('changes')
    .select('*', { count: 'exact', head: true })
    .in('competitor_id', competitors?.map(c => c.id) || [])

  // Calculate next digest (Monday 8am)
  const now = new Date()
  const nextMonday = new Date()
  nextMonday.setDate(now.getDate() + (1 + 7 - now.getDay()) % 7)
  if (nextMonday.getDay() === now.getDay() && now.getHours() >= 8) {
     nextMonday.setDate(nextMonday.getDate() + 7)
  }
  nextMonday.setHours(8, 0, 0, 0)
  const nextDigestStr = nextMonday.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar user={user} activePage="dashboard" />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
           <Logo className="text-xl" />
           <form action="/auth/signout" method="post">
              <button className="text-sm text-gray-500 font-medium" type="submit">Logout</button>
           </form>
        </header>

        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Market Overview</h1>
              <p className="text-gray-500 mt-1">Real-time competitive intelligence dashboard.</p>
            </div>
            <div className="flex items-center space-x-2 text-sm bg-blue-50 text-blue-800 px-4 py-2 rounded-full font-bold border border-blue-100">
               <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
               <span>System Active</span>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-10 h-10 bg-blue-50 text-blue-800 rounded-xl flex items-center justify-center mb-4">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </div>
                <p className="text-sm font-medium text-gray-500">Tracked Sites</p>
                <h3 className="text-2xl font-bold text-gray-900">{competitors?.length || 0} / 3</h3>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-10 h-10 bg-blue-50 text-blue-800 rounded-xl flex items-center justify-center mb-4">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <p className="text-sm font-medium text-gray-500">Changes Found</p>
                <h3 className="text-2xl font-bold text-gray-900">{changesCount || 0}</h3>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-10 h-10 bg-blue-50 text-blue-800 rounded-xl flex items-center justify-center mb-4">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <p className="text-sm font-medium text-gray-500">Next Digest</p>
                <h3 className="text-2xl font-bold text-gray-900">{nextDigestStr}</h3>
             </div>
          </div>

          <AddCompetitorForm />

          <div className="flex items-center mb-6">
             <h2 className="text-xl font-bold text-gray-900 mr-4">Competitors</h2>
             <div className="h-px bg-gray-200 flex-grow"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {competitors && competitors.length > 0 ? (
              competitors.map((competitor) => (
                <CompetitorCard key={competitor.id} competitor={competitor} />
              ))
            ) : (
              <div className="col-span-full bg-white border-2 border-dashed border-gray-200 rounded-2xl p-16 text-center shadow-sm">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                   <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Watch list is empty</h3>
                <p className="mt-2 text-gray-500 max-w-sm mx-auto">
                  Add your first competitor URL above to start monitoring for changes and receiving AI summaries.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
