'use client'

import React from 'react'
import Link from 'next/link'

interface HeaderProps {
  showNavigation?: boolean
}

export default function Header({ showNavigation = true }: HeaderProps) {
  return (
    <header className="bg-gray-800/50 backdrop-blur-xl border-b border-gray-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center">
              <span className="text-xl font-bold text-black">★</span>
            </div>
            <Link href="/">
              <h1 className="text-xl font-bold text-gradient cursor-pointer">STARBOOKS</h1>
            </Link>
          </div>
          
          {showNavigation && (
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                Inicio
              </Link>
              <Link href="/biblioteca" className="text-gray-300 hover:text-white transition-colors">
                Biblioteca
              </Link>
              <Link href="/perfil" className="text-gray-300 hover:text-white transition-colors">
                Perfil
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}