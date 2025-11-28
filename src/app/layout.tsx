import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Providers } from '@/components/providers/session-provider'

// Ottimizzazione font: preload solo quando necessario
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap', // Evita blocchi durante il caricamento
  preload: true,
})

export const metadata: Metadata = {
  title: 'DermoAgency - Portale Dermopigmentazione',
  description: 'Portale di certificazione e promozione per eccellenze italiane nel settore della dermopigmentazione',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}

