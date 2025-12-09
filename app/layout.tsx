import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'ViralSense - AI Trend Intelligence',
  description: 'Real-time trend radar + AI creative strategist for marketers',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="border-b bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <a href="/" className="text-xl font-bold text-gray-900">ViralSense</a>
              </div>
              <div className="flex items-center space-x-4">
                <a href="/dashboard" className="text-gray-700 hover:text-gray-900">Dashboard</a>
                <a href="/compare" className="text-gray-700 hover:text-gray-900">Compare</a>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  )
}