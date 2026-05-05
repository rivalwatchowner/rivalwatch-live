import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/dashboard/Sidebar'
import Logo from '@/components/Logo'

export default async function SettingsPage() {
  const supabase = await createClient()

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar user={user} activePage="settings" />

      <main className="flex-grow">
        <header className="md:hidden bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
           <Logo className="text-xl" />
        </header>

        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Account Settings</h1>
            <p className="text-gray-500 mt-1">Manage your account preferences and security.</p>
          </div>

          <div className="space-y-8">
            {/* Account Info */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
               <div className="px-8 py-6 border-b border-gray-100 bg-gray-50">
                  <h2 className="text-lg font-bold text-gray-900">Account Information</h2>
               </div>
               <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-sm font-semibold text-gray-500 mb-1 uppercase tracking-wider">Email Address</label>
                        <p className="text-gray-900 font-medium bg-gray-50 px-4 py-2 rounded-lg border border-gray-100">{user.email}</p>
                     </div>
                     <div>
                        <label className="block text-sm font-semibold text-gray-500 mb-1 uppercase tracking-wider">Account Status</label>
                        <p className="text-green-600 font-bold bg-green-50 px-4 py-2 rounded-lg border border-green-100 inline-block">Active (Free Tier)</p>
                     </div>
                  </div>
               </div>
            </div>

            {/* Notification Preferences */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
               <div className="px-8 py-6 border-b border-gray-100 bg-gray-50">
                  <h2 className="text-lg font-bold text-gray-900">Notification Preferences</h2>
               </div>
               <div className="p-8">
                  <div className="flex items-center justify-between py-4 border-b border-gray-50">
                     <div>
                        <h3 className="font-bold text-gray-900">Weekly Email Digest</h3>
                        <p className="text-sm text-gray-500">Receive a summary of all competitor changes every Monday.</p>
                     </div>
                     <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out">
                        <input type="checkbox" id="toggle" className="opacity-0 w-0 h-0" defaultChecked />
                        <label htmlFor="toggle" className="absolute top-0 left-0 right-0 bottom-0 bg-blue-800 rounded-full cursor-pointer transition-all">
                           <span className="absolute left-1 bottom-1 bg-white w-4 h-4 rounded-full transition-all translate-x-6"></span>
                        </label>
                     </div>
                  </div>
                  <div className="mt-6">
                     <label className="block text-sm font-semibold text-gray-500 mb-1 uppercase tracking-wider">Delivery Schedule</label>
                     <p className="text-gray-700 font-medium">Mondays at 8:00 AM UTC</p>
                  </div>
               </div>
            </div>

            {/* Security */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
               <div className="px-8 py-6 border-b border-gray-100 bg-gray-50">
                  <h2 className="text-lg font-bold text-gray-900">Security</h2>
               </div>
               <div className="p-8">
                  <button className="px-6 py-3 border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all active:scale-95 flex items-center">
                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                     Change Password
                  </button>
                  <p className="mt-4 text-sm text-gray-500">We'll send a password reset link to your email address.</p>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
