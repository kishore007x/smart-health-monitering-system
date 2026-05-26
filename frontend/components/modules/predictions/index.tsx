'use client'

import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { api } from '@/services/api'

export function PredictionModule() {
  const [predictions, setPredictions] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchPredictions()
  }, [])

  const fetchPredictions = async () => {
    setLoading(true)
    try {
      const response = await api.post('/predictions/generate', {
        heartRate: 72,
        bloodPressure: '120/80',
        temperature: 37.5,
        spO2: 98,
      })
      setPredictions(response.data)
    } catch (error) {
      console.error('Error fetching predictions:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Health Predictions</h2>
      
      {loading ? (
        <div className="text-center py-8">Analyzing vitals...</div>
      ) : predictions ? (
        <div>
          <div className="mb-6 p-4 bg-blue-50 rounded">
            <p className="text-sm text-gray-600">Overall Health Score</p>
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold text-blue-600">
                {predictions.healthScore}%
              </div>
              <div className="text-sm text-gray-700">
                {predictions.status === 'normal' && '✓ Normal'}
                {predictions.status === 'warning' && '⚠ Warning'}
                {predictions.status === 'critical' && '✕ Critical'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {predictions.risks && predictions.risks.map((risk: any, idx: number) => (
              <div key={idx} className="flex justify-between items-center p-3 border border-yellow-200 rounded bg-yellow-50">
                <span className="font-medium">{risk.name}</span>
                <span className="text-sm text-gray-600">{risk.probability}%</span>
              </div>
            ))}
          </div>

          <button 
            onClick={fetchPredictions}
            className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Refresh Analysis
          </button>
        </div>
      ) : null}
    </div>
  )
}
