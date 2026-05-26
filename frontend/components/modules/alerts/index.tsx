'use client'

import React, { useState, useEffect } from 'react'
import { api } from '@/services/api'

export function AlertsModule() {
  const [alerts, setAlerts] = useState<any[]>([])

  useEffect(() => {
    fetchAlerts()
  }, [])

  const fetchAlerts = async () => {
    try {
      const response = await api.get('/alerts')
      setAlerts(response.data)
    } catch (error) {
      console.error('Error fetching alerts:', error)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 border-red-300'
      case 'warning':
        return 'bg-yellow-100 border-yellow-300'
      case 'info':
        return 'bg-blue-100 border-blue-300'
      default:
        return 'bg-gray-100 border-gray-300'
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Active Alerts</h2>
      
      {alerts.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No active alerts. Patient is healthy.
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className={`border-l-4 p-4 rounded ${getSeverityColor(alert.severity)}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{alert.title}</h3>
                  <p className="text-sm text-gray-700 mt-1">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-2">{alert.timestamp}</p>
                </div>
                <span className="text-sm font-medium px-3 py-1 bg-white rounded">
                  {alert.severity.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
