import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mechly - Your Smart Roadside Companion',
  description: 'AI-powered roadside assistance that gets you help faster. Just tell us what happened and we\'ll send the right service to your location.',
  keywords: 'roadside assistance, car breakdown, towing, jumpstart, emergency fuel, AI assistant',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 