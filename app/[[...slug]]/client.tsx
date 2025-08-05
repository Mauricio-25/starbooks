'use client'

import dynamic from 'next/dynamic'
import { useEffect } from 'react'

// Importar dinámicamente tu aplicación React compilada
// Esto evita el SSR y mantiene el comportamiento client-side
const StarBooksApp = dynamic(() => import('./starbooks-app'), { 
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl font-bold text-black">★</span>
        </div>
        <p className="text-yellow-400 font-semibold">CARGANDO EXPERIENCIA</p>
      </div>
    </div>
  )
})

export function ClientOnly() {
  useEffect(() => {
    // Configurar TailwindCSS dinámicamente si es necesario
    if (typeof window !== 'undefined' && window.tailwind) {
      window.tailwind.config = {
        theme: {
          extend: {
            colors: {
              'gold': {
                400: '#fbbf24',
                500: '#f59e0b',
                600: '#d97706'
              },
              'electric': {
                400: '#60a5fa',
                500: '#3b82f6',
                600: '#2563eb'
              }
            }
          }
        }
      }
    }
  }, [])

  return <StarBooksApp />
}