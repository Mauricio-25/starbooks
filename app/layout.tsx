import type { Metadata } from 'next'
import './globals.css'
// import BackgroundAudioProvider from '../components/audio/BackgroundAudioProvider'

export const metadata: Metadata = {
  title: 'StarBooks - Plataforma de Audiolibros Ejecutivos',
  description: 'Plataforma premium de audiolibros para ejecutivos y emprendedores',
  keywords: 'audiolibros, desarrollo personal, liderazgo, emprendimiento',
  authors: [{ name: 'Henry Orellana' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" 
          rel="stylesheet" 
        />
        <script src="https://cdn.tailwindcss.com" defer></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            tailwind.config = {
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
          `
        }} />
      </head>
      <body className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white min-h-screen">
        {children}
      </body>
    </html>
  )
}