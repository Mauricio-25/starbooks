import { Metadata } from 'next'
import BibliotecaPage from './biblioteca-page'

export const metadata: Metadata = {
  title: 'Biblioteca - StarBooks',
  description: 'Explora nuestra colección completa de audiolibros para ejecutivos y emprendedores',
}

export default function Page() {
  return <BibliotecaPage />
}