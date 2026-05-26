import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/common/Header'
import { VoiceAssistant } from '@/components/common/VoiceAssistant'

export const metadata: Metadata = {
  title: 'Health Monitoring System',
  description: 'Intelligent Health Monitoring and Prediction System',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 min-h-screen">
        <Header />
        <main>{children}</main>
        <VoiceAssistant />
      </body>
    </html>
  )
}
