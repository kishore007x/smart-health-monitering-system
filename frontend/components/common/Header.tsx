'use client'

import React from 'react'

export function Header() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              🏥 Health Monitoring System
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Intelligent Health Monitoring and Prediction
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-700">Dr. Smith</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  )
}
