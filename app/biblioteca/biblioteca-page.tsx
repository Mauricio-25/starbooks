'use client'

import React, { useState } from 'react'
import Header from '../../components/layout/Header'
import BookGrid from '../../components/books/BookGrid'

const categories = [
  { id: 'all', name: 'Todos los Libros' },
  { id: 'Libros Gratuitos', name: 'Libros Gratuitos' },
  { id: 'Inteligencia Mental', name: 'Inteligencia Mental' },
  { id: 'Inteligencia Emocional', name: 'Inteligencia Emocional' },
  { id: 'Inteligencia Financiera', name: 'Inteligencia Financiera' },
  { id: 'Inteligencia de Negocios Digitales', name: 'Negocios Digitales' },
]

export default function BibliotecaPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Biblioteca StarBooks</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Descubre nuestra colección completa de audiolibros diseñados para ejecutivos, 
            emprendedores y líderes que buscan acelerar su crecimiento personal y profesional.
          </p>
        </section>

        {/* Category Filter */}
        <section className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </section>

        {/* Books Grid */}
        <section>
          <BookGrid 
            category={selectedCategory === 'all' ? undefined : selectedCategory}
          />
        </section>

        {/* Stats Section */}
        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">50+</h3>
            <p className="text-gray-400">Audiolibros Premium</p>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎧</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">500+</h3>
            <p className="text-gray-400">Horas de Contenido</p>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">4.8</h3>
            <p className="text-gray-400">Rating Promedio</p>
          </div>
        </section>
      </main>
    </div>
  )
}