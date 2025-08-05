'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import LoadingSpinner from '../../components/ui/LoadingSpinner'

// El CSS compilado se carga dinámicamente desde public/assets/

// Componente que carga la aplicación React existente
const StarBooksReactApp = dynamic(() => import('./react-app-wrapper'), { 
  ssr: false,
  loading: () => <LoadingSpinner message="Cargando experiencia..." />
})

export default function StarBooksApp() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    
    // Cargar el CSS compilado dinámicamente
    const loadCSS = () => {
      const existingLink = document.querySelector('link[href="/assets/index-Bl5lckVB.css"]')
      if (!existingLink) {
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = '/assets/index-Bl5lckVB.css'
        document.head.appendChild(link)
      }
    }
    
    loadCSS()
  }, [])

  if (!isClient) {
    return <LoadingSpinner message="Inicializando..." />
  }

  return <StarBooksReactApp />
}