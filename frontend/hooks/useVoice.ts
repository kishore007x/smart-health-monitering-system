"use client"

import { useState, useRef } from 'react'
import { api } from '@/services/api'

export function useVoice() {
  const [speaking, setSpeaking] = useState(false)
  const [listening, setListening] = useState(false)
  const recognitionRef = useRef<any>(null)

  // Initialize SpeechRecognition if available
  if (typeof window !== 'undefined' && !recognitionRef.current) {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (SpeechRecognition) {
      const r = new SpeechRecognition()
      r.lang = 'en-US'
      r.interimResults = false
      r.maxAlternatives = 1
      recognitionRef.current = r
    }
  }

  const speak = (text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    try {
      setSpeaking(true)
      const utter = new SpeechSynthesisUtterance(text)
      utter.lang = 'en-US'
      utter.onend = () => setSpeaking(false)
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utter)
    } catch (err) {
      console.error('TTS error', err)
      setSpeaking(false)
    }
  }

  const readVitals = async () => {
    try {
      const res = await api.get('/vitals/latest')
      const v = res.data
      const text = `Current vitals. Heart rate ${v.heartRate} beats per minute. Blood pressure ${v.bloodPressure}. Temperature ${v.temperature} degrees Celsius. Oxygen saturation ${v.spO2} percent.`
      speak(text)
    } catch (err) {
      console.error('readVitals error', err)
      speak('Unable to fetch vitals right now')
    }
  }

  const readAlerts = async () => {
    try {
      const res = await api.get('/alerts')
      const alerts = res.data
      if (!alerts || alerts.length === 0) {
        speak('There are no active alerts')
        return
      }
      const lines = alerts.map((a: any, i: number) => `Alert ${i + 1}: ${a.title}. ${a.message}. Severity ${a.severity}.`)
      speak(`There are ${alerts.length} active alerts. ${lines.join(' ' )}`)
    } catch (err) {
      console.error('readAlerts error', err)
      speak('Unable to fetch alerts right now')
    }
  }

  const handleCommand = (cmd: string) => {
    const c = cmd.toLowerCase()
    if (c.includes('vital')) {
      readVitals()
      return
    }
    if (c.includes('alert')) {
      readAlerts()
      return
    }
    if (c.includes('refresh') || c.includes('reload')) {
      speak('Refreshing data')
      // simple approach: reload page
      window.location.reload()
      return
    }
    speak("Sorry, I didn't understand that. Try 'read vitals' or 'read alerts' or 'refresh'.")
  }

  const startListening = () => {
    const r = recognitionRef.current
    if (!r) {
      speak('Speech recognition is not supported in this browser')
      return
    }
    try {
      setListening(true)
      r.start()
      r.onresult = (ev: any) => {
        const transcript = ev.results[0][0].transcript
        setListening(false)
        handleCommand(transcript)
      }
      r.onerror = (e: any) => {
        console.error('Speech recognition error', e)
        setListening(false)
        speak('I could not hear you clearly')
      }
      r.onend = () => setListening(false)
    } catch (err) {
      console.error('startListening error', err)
      setListening(false)
    }
  }

  return { speaking, listening, speak, readVitals, readAlerts, startListening }
}
