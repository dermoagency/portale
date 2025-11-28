import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Ottimizzazione font: preload solo quando necessario
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap', // Evita blocchi durante il caricamento
  preload: true,
})

export const metadata: Metadata = {
  title: 'DermoAgency - Portale Dermopigmentazione',
  description: 'Portale di certificazione e promozione per eccellenze italiane nel settore della dermopigmentazione',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

