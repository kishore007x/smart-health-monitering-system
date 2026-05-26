'use client'

import React from 'react'
import { useVoice } from '@/hooks/useVoice'

export function VoiceAssistant() {
  const { speaking, listening, readVitals, readAlerts, startListening } = useVoice()

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="flex flex-col items-end gap-3">
        <button
          onClick={readVitals}
          className="bg-white p-3 rounded-full shadow hover:bg-gray-50"
          title="Read vitals aloud"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-2v15" />
          </svg>
        </button>

        <button
          onClick={readAlerts}
          className="bg-white p-3 rounded-full shadow hover:bg-gray-50"
          title="Read alerts aloud"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118.6 14H15" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7V6a4 4 0 10-8 0v1" />
          </svg>
        </button>

        <button
          onClick={startListening}
          className={`p-4 rounded-full shadow ${listening ? 'bg-red-500 text-white' : 'bg-white'}`}
          title="Start voice command"
        >
          {listening ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3a1 1 0 102 0V7z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 1v11m0 0l3-3m-3 3l-3-3" />
            </svg>
          )}
        </button>
      </div>

      <div className="mt-2 text-right text-xs text-gray-600">
        {speaking && <span>Speaking…</span>}
        {listening && <span>Listening…</span>}
      </div>
    </div>
  )
}
