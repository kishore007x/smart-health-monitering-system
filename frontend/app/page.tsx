import React from 'react'
import { PatientDashboard } from '@/components/modules/dashboard'
import { Header } from '@/components/common/Header'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <PatientDashboard />
    </main>
  )
}
