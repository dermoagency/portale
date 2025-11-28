import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="container py-12 md:py-24">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center space-y-8 text-center py-12 md:py-24">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            DermoAgency
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Portale di certificazione e promozione per eccellenze italiane 
            nel settore della dermopigmentazione
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" asChild>
            <Link href="/cerca">Cerca Professionisti</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/register">Diventa Certificato</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid gap-6 md:grid-cols-3 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Certificazione</CardTitle>
            <CardDescription>
              Sistema di verifica e certificazione per professionisti qualificati
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Badge variant="accent">ID Anticontraffazione</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Ricerca Avanzata</CardTitle>
            <CardDescription>
              Trova professionisti certificati nella tua zona con geolocalizzazione
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Badge variant="accent">Geolocalizzazione</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Prenotazioni</CardTitle>
            <CardDescription>
              Sistema completo di prenotazioni online con conferme automatiche
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Badge variant="accent">Online</Badge>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

