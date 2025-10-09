import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'India Geography Explorer - Size and Location',
  description: 'Interactive learning experience for India - Size and Location (Chapter 1)',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}

