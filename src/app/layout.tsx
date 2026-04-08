import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import WalletConnect from '@/components/WalletConnect'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Transparent NGO Treasury | Soroban Powered',
  description: 'Decentralized platform for transparent NGO funding on Stellar Network',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          {/* Navigation Header */}
          <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center">
                  <h1 className="text-xl font-bold text-gray-900">NGO Treasury</h1>
                </div>
                <div className="flex items-center space-x-4">
                  <a 
                    href="/dashboard" 
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Dashboard
                  </a>
                  <a 
                    href="/projects" 
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Projects
                  </a>
                  <WalletConnect />
                </div>
              </div>
            </div>
          </nav>
          
          {/* Main Content */}
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
