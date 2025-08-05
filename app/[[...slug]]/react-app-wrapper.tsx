'use client'

import React, { useEffect, useRef } from 'react'

export default function ReactAppWrapper() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scriptLoadedRef = useRef(false)

  useEffect(() => {
    if (scriptLoadedRef.current || !containerRef.current) return

    // Crear el contenedor root para React
    const rootDiv = document.createElement('div')
    rootDiv.id = 'root'
    containerRef.current.appendChild(rootDiv)

    // Cargar el script de la aplicación React existente
    const script = document.createElement('script')
    script.type = 'module'
    script.crossOrigin = 'anonymous'
    script.src = '/assets/index-CPqsH07o.js'
    
    script.onload = () => {
      console.log('StarBooks React App loaded successfully')
      scriptLoadedRef.current = true
    }
    
    script.onerror = (error) => {
      console.error('Error loading StarBooks React App:', error)
    }

    document.head.appendChild(script)

    // Cleanup function
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
      // No remover el script para evitar problemas de re-renderizado
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full min-h-screen"
      style={{ 
        fontFamily: 'Inter, sans-serif',
        background: 'linear-gradient(135deg, #1f2937 0%, #111827 50%, #1f2937 100%)'
      }}
    />
  )
}