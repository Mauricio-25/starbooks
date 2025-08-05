import { Metadata } from 'next'
import StarBooksApp from './starbooks-app'

// Generar rutas estáticas para todas las posibles rutas de la SPA
export function generateStaticParams() {
  return [
    { slug: [] }, // Ruta raíz
  ]
}

export const metadata: Metadata = {
  title: 'StarBooks - Dashboard Ejecutivo',
  description: 'Plataforma de desarrollo personal para ejecutivos y emprendedores',
}

export default function Page({ params }: { params: { slug?: string[] } }) {
  // La aplicación React manejará el routing interno
  return <StarBooksApp />
}