import Link from 'next/link'

export default function Logo({ className = "text-2xl" }: { className?: string }) {
  return (
    <Link href="/" className={`font-bold tracking-tight ${className}`}>
      <span className="text-blue-800">Rival</span>
      <span className="text-gray-800">Watch</span>
    </Link>
  )
}
