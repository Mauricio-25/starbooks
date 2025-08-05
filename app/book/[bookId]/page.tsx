import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BookLanding from './book-landing'

// Generar rutas estáticas para todos los libros
export function generateStaticParams() {
  return [
    { bookId: '7-habitos-adolescentes' },
    { bookId: 'lean-startup' },
    // Agregar más libros según sea necesario
  ]
}

export async function generateMetadata({ 
  params 
}: { 
  params: { bookId: string } 
}): Promise<Metadata> {
  // Cargar metadatos del libro desde el JSON
  try {
    const booksData = await import('../../../data/books.json')
    const book = booksData.default.find((b: any) => b.id === params.bookId)
    
    if (!book) {
      return {
        title: 'Libro no encontrado - StarBooks',
      }
    }

    return {
      title: `${book.title} - StarBooks`,
      description: book.description,
      openGraph: {
        title: book.title,
        description: book.description,
        images: [book.cover],
      },
    }
  } catch (error) {
    return {
      title: 'StarBooks - Audiolibros Ejecutivos',
    }
  }
}

export default function BookPage({ params }: { params: { bookId: string } }) {
  return <BookLanding bookId={params.bookId} />
}