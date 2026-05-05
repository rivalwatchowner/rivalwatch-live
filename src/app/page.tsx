import Link from 'next/link'
import Logo from '@/components/Logo'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 py-4 px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo />
          <div className="hidden md:flex space-x-8">
            <a href="#how-it-works" className="text-gray-600 hover:text-blue-800 font-medium transition-colors">How it works</a>
            <a href="#pricing" className="text-gray-600 hover:text-blue-800 font-medium transition-colors">Pricing</a>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="text-gray-600 hover:text-blue-800 font-medium transition-colors px-4 py-2">
              Log in
            </Link>
            <Link href="/login" className="bg-blue-800 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-900 transition-all shadow-md active:scale-95">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-800 to-blue-600 text-white py-20 px-6">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Know every move your <br className="hidden md:block" /> competitors make
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Automated website monitoring with AI-powered summaries. Stay ahead of pricing changes, feature releases, and messaging shifts without lifting a finger.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/login" className="bg-white text-blue-800 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-lg active:scale-95">
                Start for Free
              </Link>
              <a href="#how-it-works" className="bg-blue-700 bg-opacity-50 text-white border border-blue-400 border-opacity-30 px-8 py-4 rounded-xl font-bold text-lg hover:bg-opacity-60 transition-all active:scale-95">
                See How it Works
              </a>
            </div>
            <div className="mt-16 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 shadow-2xl max-w-5xl mx-auto overflow-hidden">
               <div className="h-64 md:h-96 w-full bg-gray-900 rounded-xl flex items-center justify-center relative overflow-hidden">
                  {/* Dashboard Preview Simulation */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-transparent"></div>
                  <div className="z-10 text-center p-8">
                     <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c3.478 0 6.522 1.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                     </div>
                     <p className="text-blue-200 font-mono text-sm">Monitoring acme-competitor.com...</p>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* How it Works Section */}
        <section id="how-it-works" className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Simple, automated intelligence</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">We handle the grunt work so you can focus on strategy.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center group hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-blue-100 text-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-4">1. Add Competitors</h3>
                <p className="text-gray-600 leading-relaxed">Simply enter the URLs of the competitors you want to track. We'll start monitoring them immediately.</p>
              </div>
              <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center group hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-blue-100 text-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-4">2. AI Analysis</h3>
                <p className="text-gray-600 leading-relaxed">Our scraper detects changes and Claude AI summarizes them into actionable bullet points for you.</p>
              </div>
              <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center group hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-blue-100 text-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-4">3. Weekly Reports</h3>
                <p className="text-gray-600 leading-relaxed">Every Monday morning, receive a clean digest email with everything that changed in the last week.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h2>
              <p className="text-gray-600 text-lg">Scale your intelligence as your business grows.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free Tier */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Free</h3>
                <p className="text-4xl font-extrabold text-gray-900 mb-6">$0<span className="text-base font-normal text-gray-500">/mo</span></p>
                <ul className="mb-8 space-y-4 flex-grow text-gray-600">
                  <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> 3 Competitor URLs</li>
                  <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Weekly Checks</li>
                  <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> AI Summaries</li>
                </ul>
                <Link href="/login" className="w-full text-center py-3 border border-blue-800 text-blue-800 font-bold rounded-xl hover:bg-blue-50 transition-colors">
                  Get Started
                </Link>
              </div>
              {/* Pro Tier */}
              <div className="bg-white p-8 rounded-2xl border-2 border-blue-800 shadow-xl flex flex-col relative transform md:scale-105 z-10">
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-blue-800 text-white px-4 py-1 rounded-full text-sm font-bold">MOST POPULAR</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Pro</h3>
                <p className="text-4xl font-extrabold text-gray-900 mb-6">$29<span className="text-base font-normal text-gray-500">/mo</span></p>
                <ul className="mb-8 space-y-4 flex-grow text-gray-600">
                  <li className="flex items-center font-bold text-gray-900"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> 20 Competitor URLs</li>
                  <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Daily Checks</li>
                  <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> AI Summaries</li>
                  <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Email & Slack Alerts</li>
                </ul>
                <Link href="/login" className="w-full text-center py-3 bg-blue-800 text-white font-bold rounded-xl hover:bg-blue-900 transition-colors shadow-lg active:scale-95">
                  Start Pro Trial
                </Link>
              </div>
              {/* Agency Tier */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Agency</h3>
                <p className="text-4xl font-extrabold text-gray-900 mb-6">$99<span className="text-base font-normal text-gray-500">/mo</span></p>
                <ul className="mb-8 space-y-4 flex-grow text-gray-600">
                  <li className="flex items-center font-bold text-gray-900"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> 100 Competitor URLs</li>
                  <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Hourly Checks</li>
                  <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> AI Summaries</li>
                  <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> White-label Reports</li>
                </ul>
                <Link href="/login" className="w-full text-center py-3 border border-blue-800 text-blue-800 font-bold rounded-xl hover:bg-blue-50 transition-colors">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-gray-200 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <Logo className="mb-4 md:mb-0" />
          <p className="text-gray-500 text-sm">© 2026 RivalWatch. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
