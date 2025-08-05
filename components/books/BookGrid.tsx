'use client'

import React, { useEffect, useState } from 'react'
import BookCard from './BookCard'

interface Book {
  id: string
  title: string
  author: string
  cover: string
  duration: string
  rating: number
  description: string
  isFree?: boolean
  category: string
}

interface BookGridProps {
  category?: string
  limit?: number
}

export default function BookGrid({ category, limit }: BookGridProps) {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/data/books.json')
      .then(res => res.json())
      .then(data => {
        let filteredBooks = data
        
        if (category) {
          filteredBooks = data.filter((book: Book) => book.category === category)
        }
        
        if (limit) {
          filteredBooks = filteredBooks.slice(0, limit)
        }
        
        setBooks(filteredBooks)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error loading books:', error)
        setLoading(false)
      })
  }, [category, limit])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-gray-800 rounded-2xl p-6 animate-pulse">
            <div className="w-full h-48 bg-gray-700 rounded-xl mb-4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-700 rounded w-3/4"></div>
              <div className="h-3 bg-gray-700 rounded w-1/2"></div>
              <div className="h-3 bg-gray-700 rounded w-full"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-700 rounded-xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📚</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-300 mb-2">No hay libros disponibles</h3>
        <p className="text-gray-400">
          {category ? `No se encontraron libros en la categoría "${category}"` : 'No se encontraron libros'}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {books.map((book) => (
        <BookCard
          key={book.id}
          id={book.id}
          title={book.title}
          author={book.author}
          cover={book.cover}
          duration={book.duration}
          rating={book.rating}
          description={book.description}
          isFree={book.isFree}
        />
      ))}
    </div>
  )
}