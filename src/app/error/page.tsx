'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'
import Logo from '@/components/Logo'

function ErrorContent() {
  const searchParams = useSearchParams()
  const message = searchParams.get('message') || 'Sorry, something went wrong. Please try again or contact support.'

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-900 p-6">
      <div className="mb-8">
        <Logo className="text-3xl" />
      </div>
      <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-gray-100 text-center">
        <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
           <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900 mb-4">Something went wrong</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">{message}</p>
        <Link 
          href="/login" 
          className="block w-full py-4 bg-blue-800 text-white rounded-xl font-bold hover:bg-blue-900 transition-all shadow-lg active:scale-95"
        >
          Return to Login
        </Link>
        <p className="mt-6 text-sm text-gray-400">
           Error Code: {searchParams.get('code') || 'UNKNOWN_ERROR'}
        </p>
      </div>
    </div>
  )
}

export default function ErrorPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-800"></div>
      </div>
    }>
      <ErrorContent />
    </Suspense>
  )
}
