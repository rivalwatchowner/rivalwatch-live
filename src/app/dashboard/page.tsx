import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import CompetitorCard from '@/components/dashboard/CompetitorCard'
import AddCompetitorForm from '@/components/dashboard/AddCompetitorForm'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    redirect('/login')
  }

  const { data: competitors, error: competitorsError } = await supabase
    .from('competitors')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500">{user.email}</span>
          <form action="/auth/signout" method="post">
            <button className="text-sm text-red-600 hover:underline" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </div>

      <AddCompetitorForm />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {competitors && competitors.length > 0 ? (
          competitors.map((competitor) => (
            <CompetitorCard key={competitor.id} competitor={competitor} />
          ))
        ) : (
          <div className="col-span-full border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
            <h3 className="text-lg font-medium text-gray-900">No competitors added yet</h3>
            <p className="mt-2 text-sm text-gray-500">
              Add your first competitor using the form above to start tracking changes.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
