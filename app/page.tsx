import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-7xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">ViralSense</h1>
          <p className="text-2xl font-semibold text-gray-700 mb-2">AI-Powered Trend Intelligence</p>
          <p className="text-lg text-gray-600">Track real-time trends across 7+ platforms with 30-day analysis</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link href="/dashboard" className="group">
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🔍</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Search Trends</h3>
              <p className="text-gray-600 text-sm">Google Trends, GitHub, StackOverflow</p>
            </div>
          </Link>

          <Link href="/dashboard" className="group">
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">📰</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">News Trends</h3>
              <p className="text-gray-600 text-sm">TechCrunch, Hacker News, Reddit</p>
            </div>
          </Link>

          <Link href="/dashboard" className="group">
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🧪</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Job Market</h3>
              <p className="text-gray-600 text-sm">LinkedIn, Indeed, Naukri</p>
            </div>
          </Link>

          <Link href="/dashboard" className="group">
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">📈</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Influencers</h3>
              <p className="text-gray-600 text-sm">Twitter, LinkedIn, YouTube</p>
            </div>
          </Link>

          <Link href="/dashboard" className="group">
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🧰</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Open Source</h3>
              <p className="text-gray-600 text-sm">npm downloads, GitHub stars</p>
            </div>
          </Link>

          <Link href="/dashboard" className="group">
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🤖</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">AI Analysis</h3>
              <p className="text-gray-600 text-sm">AI-powered predictions</p>
            </div>
          </Link>
        </div>

        <div className="text-center">
          <Link 
            href="/dashboard"
            className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-12 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Open Dashboard →
          </Link>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Real-Time Data</h3>
            <p className="text-gray-600 text-sm">Live updates from multiple sources</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-3">📊</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">30-Day Analysis</h3>
            <p className="text-gray-600 text-sm">Track trends over time</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Accurate Insights</h3>
            <p className="text-gray-600 text-sm">AI-powered predictions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
