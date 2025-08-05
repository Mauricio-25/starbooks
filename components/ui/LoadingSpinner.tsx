'use client'

import React from 'react'

interface LoadingSpinnerProps {
  message?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function LoadingSpinner({ 
  message = "Cargando...", 
  size = 'md' 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16', 
    lg: 'w-24 h-24'
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="text-center">
        <div className={`${sizeClasses[size]} bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse`}>
          <span className="text-2xl font-bold text-black">★</span>
        </div>
        <h2 className="text-xl font-bold text-gradient mb-2">STARBOOKS</h2>
        <p className="text-gray-400">{message}</p>
      </div>
    </div>
  )
}