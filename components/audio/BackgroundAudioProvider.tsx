'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useBackgroundAudio } from '../../hooks/useBackgroundAudio'

interface BackgroundAudioContextType {
  isPlaying: boolean
  isLoaded: boolean
  error: string | null
  play: () => void
  pause: () => void
  setVolume: (volume: number) => void
}

const BackgroundAudioContext = createContext<BackgroundAudioContextType | null>(null)

export function useBackgroundAudioContext() {
  const context = useContext(BackgroundAudioContext)
  if (!context) {
    throw new Error('useBackgroundAudioContext must be used within BackgroundAudioProvider')
  }
  return context
}

interface BackgroundAudioProviderProps {
  children: React.ReactNode
}

export default function BackgroundAudioProvider({ children }: BackgroundAudioProviderProps) {
  const [showAudioControl, setShowAudioControl] = useState(false)
  const [userInteracted, setUserInteracted] = useState(false)
  
  // Audio de ambiente para la aplicación
  const backgroundAudio = useBackgroundAudio('/audio/ambient-background.mp3', {
    autoPlay: false, // No autoplay hasta interacción del usuario
    loop: true,
    volume: 0.2,
    fadeIn: true
  })

  useEffect(() => {
    // Detectar primera interacción del usuario
    const handleFirstInteraction = () => {
      if (!userInteracted) {
        setUserInteracted(true)
        setShowAudioControl(true)
        // Opcional: reproducir audio automáticamente después de la primera interacción
        // backgroundAudio.play()
      }
    }

    document.addEventListener('click', handleFirstInteraction, { once: true })
    document.addEventListener('keydown', handleFirstInteraction, { once: true })
    document.addEventListener('touchstart', handleFirstInteraction, { once: true })

    return () => {
      document.removeEventListener('click', handleFirstInteraction)
      document.removeEventListener('keydown', handleFirstInteraction)
      document.removeEventListener('touchstart', handleFirstInteraction)
    }
  }, [userInteracted])

  return (
    <BackgroundAudioContext.Provider value={backgroundAudio}>
      {children}
      
      {/* Control de audio flotante */}
      {showAudioControl && backgroundAudio.isLoaded && (
        <div className="fixed bottom-4 right-4 z-50">
          <div className="bg-gray-800/90 backdrop-blur-sm rounded-full p-3 shadow-lg border border-gray-700">
            <button
              onClick={backgroundAudio.isPlaying ? backgroundAudio.pause : backgroundAudio.play}
              className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-gray-900 hover:from-yellow-400 hover:to-yellow-500 transition-all"
              title={backgroundAudio.isPlaying ? 'Pausar música de fondo' : 'Reproducir música de fondo'}
            >
              {backgroundAudio.isPlaying ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"></path>
                </svg>
              ) : (
                <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path>
                </svg>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Mensaje de error si hay problemas con el audio */}
      {backgroundAudio.error && (
        <div className="fixed top-4 right-4 z-50 bg-red-900/90 border border-red-500/50 rounded-lg p-3 text-red-200 text-sm max-w-sm">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>{backgroundAudio.error}</span>
          </div>
        </div>
      )}
    </BackgroundAudioContext.Provider>
  )
}