'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface BookCardProps {
  id: string
  title: string
  author: string
  cover: string
  duration: string
  rating: number
  description: string
  isFree?: boolean
}

export default function BookCard({
  id,
  title,
  author,
  cover,
  duration,
  rating,
  description,
  isFree = false
}: BookCardProps) {
  return (
    <div className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-700 transition-all duration-300 group">
      <div className="relative mb-4">
        <div className="w-full h-48 bg-gray-700 rounded-xl overflow-hidden">
          <img
            src={cover.startsWith('/') ? cover : `/${cover}`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgdmlld0JveD0iMCAwIDIwMCAyNjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjYwIiBmaWxsPSIjMzc0MTUxIi8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTMwIiBmaWxsPSIjRkJCRjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiPkxpYnJvPC90ZXh0Pgo8L3N2Zz4K'
            }}
          />
        </div>
        
        {isFree && (
          <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            GRATIS
          </div>
        )}
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-yellow-400 transition-colors">
          {title}
        </h3>
        
        <p className="text-gray-400 text-sm">por {author}</p>
        
        <p className="text-gray-300 text-sm line-clamp-2">
          {description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span className="text-xs text-gray-400">{duration}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
              <span className="text-xs text-gray-400">{rating}</span>
            </div>
          </div>

          <Link 
            href={`/book/${id}`}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 px-4 py-2 rounded-lg text-sm font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all"
          >
            Ver Libro
          </Link>
        </div>
      </div>
    </div>
  )
}