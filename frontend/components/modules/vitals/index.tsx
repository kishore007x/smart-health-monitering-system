'use client'

import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { api } from '@/services/api'

export function VitalsModule() {
  const [vitals, setVitals] = useState<any[]>([])
  const [currentVitals, setCurrentVitals] = useState<any | null>(null)

  useEffect(() => {
    fetchVitals()
  }, [])

  const fetchVitals = async () => {
    try {
      const response = await api.get('/vitals/latest')
      setCurrentVitals(response.data)
      
      const historyResponse = await api.get('/vitals/history')
      setVitals(historyResponse.data)
    } catch (error) {
      console.error('Error fetching vitals:', error)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Vital Signs Monitoring</h2>
      
      {currentVitals && (
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded">
            <p className="text-gray-600">Heart Rate</p>
            <p className="text-2xl font-bold text-blue-600">{currentVitals.heartRate} bpm</p>
          </div>
          <div className="bg-red-50 p-4 rounded">
            <p className="text-gray-600">Blood Pressure</p>
            <p className="text-2xl font-bold text-red-600">{currentVitals.bloodPressure}</p>
          </div>
          <div className="bg-green-50 p-4 rounded">
            <p className="text-gray-600">Temperature</p>
            <p className="text-2xl font-bold text-green-600">{currentVitals.temperature}°C</p>
          </div>
          <div className="bg-purple-50 p-4 rounded">
            <p className="text-gray-600">SpO2</p>
            <p className="text-2xl font-bold text-purple-600">{currentVitals.spO2}%</p>
          </div>
        </div>
      )}

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-4">24-Hour Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={vitals}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="heartRate" stroke="#3b82f6" />
            <Line type="monotone" dataKey="temperature" stroke="#ef4444" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
