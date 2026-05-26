import { useState, useEffect } from 'react'
import { api } from '@/services/api'

export function usePatientData() {
  const [patients, setPatients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      setLoading(true)
      const response = await api.get('/patients')
      setPatients(response.data)
      setError(null)
    } catch (err: any) {
      setError(err.message)
      console.error('Error fetching patients:', err)
    } finally {
      setLoading(false)
    }
  }

  return { patients, loading, error, refetch: fetchPatients }
}
