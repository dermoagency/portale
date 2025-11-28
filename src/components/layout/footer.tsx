import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">DermoAgency</h3>
            <p className="text-sm text-muted-foreground">
              Portale di certificazione e promozione per eccellenze italiane nel settore della dermopigmentazione.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Navigazione</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/professionisti" className="text-muted-foreground hover:text-foreground">
                  Professionisti
                </Link>
              </li>
              <li>
                <Link href="/cerca" className="text-muted-foreground hover:text-foreground">
                  Cerca
                </Link>
              </li>
              <li>
                <Link href="/lavoro" className="text-muted-foreground hover:text-foreground">
                  Lavoro
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Informazioni</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/chi-siamo" className="text-muted-foreground hover:text-foreground">
                  Chi Siamo
                </Link>
              </li>
              <li>
                <Link href="/certificazione" className="text-muted-foreground hover:text-foreground">
                  Certificazione
                </Link>
              </li>
              <li>
                <Link href="/contatti" className="text-muted-foreground hover:text-foreground">
                  Contatti
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/termini" className="text-muted-foreground hover:text-foreground">
                  Termini di Servizio
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DermoAgency. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  )
}

