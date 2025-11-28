"use client"

import Link from 'next/link'
import { UserMenu } from './user-menu'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold text-primary">DermoAgency</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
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
          <UserMenu />
        </div>
      </div>
    </header>
  )
}

