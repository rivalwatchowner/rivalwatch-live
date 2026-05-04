import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-900">
      <h1 className="text-4xl font-bold mb-4">RivalWatch</h1>
      <p className="text-xl mb-8 text-gray-600">Track your competitors' website changes automatically.</p>
      <div className="space-x-4">
        <Link href="/login" className="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium">
          Get Started
        </Link>
      </div>
    </div>
  )
}
