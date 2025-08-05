'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Header from '../../../components/layout/Header'
import LoadingSpinner from '../../../components/ui/LoadingSpinner'
import AudioPlayer from '../../../components/audio/AudioPlayer'

interface Book {
  id: string
  title: string
  author: string
  cover: string
  description: string
  duration: string
  rating: number
}

export default function BookLanding({ bookId }: { bookId: string }) {
  const [book, setBook] = useState<Book | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Cargar datos del libro
    fetch('/data/books.json')
      .then(res => res.json())
      .then(data => {
        const foundBook = data.find((b: Book) => b.id === bookId)
        setBook(foundBook || null)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error loading book data:', error)
        setLoading(false)
      })
  }, [bookId])

  if (loading) {
    return <LoadingSpinner message="Cargando libro..." />
  }

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Libro no encontrado</h1>
          <Link href="/" className="text-yellow-400 hover:text-yellow-300">
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  // Renderizar el contenido del main.html pero como componente React
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white min-h-screen">
      {/* Header */}
      <header className="bg-gray-800/50 backdrop-blur-xl border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center">
                <span className="text-xl font-bold text-black">★</span>
              </div>
              <h1 className="text-xl font-bold text-gradient">STARBOOKS</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">Inicio</Link>
              <Link href="/biblioteca" className="text-gray-300 hover:text-white transition-colors">Biblioteca</Link>
              <Link href="/perfil" className="text-gray-300 hover:text-white transition-colors">Perfil</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-3xl p-8 overflow-hidden relative">
              {/* Background Effects */}
              <div className="absolute top-0 left-1/4 w-32 h-32 bg-yellow-400/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                <div className="order-2 md:order-1">
                  <div className="inline-flex items-center gap-2 bg-yellow-500/20 rounded-full px-3 py-1 text-sm text-yellow-400 mb-4">
                    <span>⭐</span>
                    Destacado
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{book.title}</h2>
                  <p className="text-gray-300 mb-4">{book.description}</p>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      <span className="text-sm text-gray-400">{book.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                      </svg>
                      <span className="text-sm text-gray-400">{book.rating}</span>
                    </div>
                  </div>
                  <Link 
                    href={`/book/${bookId}/viewer`}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3 rounded-xl text-gray-900 font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path>
                    </svg>
                    Comenzar Ahora
                  </Link>
                </div>
                <div className="order-1 md:order-2 flex justify-center items-center">
                  <div className="relative w-48 h-64 md:w-64 md:h-80 flex-shrink-0">
                    {/* Book Cover */}
                    <div className="relative z-10 w-full h-full bg-gray-800 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-yellow-400/30 hover:ring-yellow-400/60 transition-all duration-500">
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-contain object-center transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎧</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Audio Premium</h3>
            <p className="text-gray-400">Narración profesional con calidad de estudio</p>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Contenido Ejecutivo</h3>
            <p className="text-gray-400">Adaptado para líderes y emprendedores modernos</p>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Experiencia Élite</h3>
            <p className="text-gray-400">Recursos descargables y contenido exclusivo</p>
          </div>
        </section>
      </main>
    </div>
  )
}