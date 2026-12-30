import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HomeCare Connect | Find Trusted Home Care in High-Demand Areas',
  description: 'Match families with qualified home care aides in rural Midwest and aging Southern communities where demand exceeds supply.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
