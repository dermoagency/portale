import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-primary">DermoAgency</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/professionisti" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Professionisti
            </Link>
            <Link 
              href="/cerca" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Cerca
            </Link>
            <Link 
              href="/lavoro" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Lavoro
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/login">Accedi</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/register">Registrati</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}

