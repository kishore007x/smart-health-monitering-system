'use client'

import React, { useState, useEffect } from 'react'
import { VitalsModule } from '../vitals'
import { PredictionModule } from '../predictions'
import { AlertsModule } from '../alerts'
import { usePatientData } from '@/hooks/usePatientData'

export function PatientDashboard() {
  const { patients, loading } = usePatientData()

  if (loading) return <div className="p-8">Loading...</div>

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Health Monitoring Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Total Patients</h2>
          <p className="text-4xl font-bold text-blue-600">{patients.length}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Active Alerts</h2>
          <p className="text-4xl font-bold text-red-600">3</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Last Update</h2>
          <p className="text-lg text-gray-600">Just now</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <VitalsModule />
        <PredictionModule />
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <AlertsModule />
      </div>
    </div>
  )
}
