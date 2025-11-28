import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Search, MapPin, Star, Shield, Calendar, Award, ArrowRight } from 'lucide-react'
import { prisma } from '@/lib/prisma'

export default async function Home() {
  const session = await getServerSession(authOptions)

  // Redirect automatico alla dashboard se utente loggato
  if (session?.user) {
    redirect("/dashboard")
  }

  // Carica statistiche per social proof
  const [professionalsCount] = await Promise.all([
    prisma.professionalProfile.count({
      where: { isPublic: true },
    }),
  ])

  return (
    <>
      {/* Hero Section - Orientato all'Utente */}
      <section className="w-full bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
        <div className="container">
          <div className="max-w-4xl space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
                Trova il Professionista Perfetto per Te
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Cerca tra i migliori professionisti certificati di dermopigmentazione in Italia. 
                Verificati, recensiti e pronti a offrirti il servizio che cerchi.
              </p>
            </div>
            
            {/* CTA Principale - Evidenziato */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button size="lg" className="text-base group" asChild>
                <Link href="/cerca" className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Cerca Professionisti
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="text-base" asChild>
                <Link href="/register">Registrati Gratis</Link>
              </Button>
            </div>

            {/* Social Proof */}
            {professionalsCount > 0 && (
              <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>{professionalsCount}+ Professionisti Certificati</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-primary" />
                  <span>Recensioni Verificate</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section - Orientata al Valore per l'Utente */}
      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Perché Usare DermoAgency
            </h2>
            <p className="text-muted-foreground text-lg">
              Tutto quello che ti serve per trovare il professionista giusto
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="h-6 w-6 text-primary" />
                  <CardTitle className="text-xl">Solo Professionisti Verificati</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Tutti i professionisti sono certificati e verificati. 
                  Puoi fidarti di chi scegli, con garanzia di qualità e professionalità.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="accent" className="text-sm">Certificazione Garantita</Badge>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="h-6 w-6 text-primary" />
                  <CardTitle className="text-xl">Trovali Vicino a Te</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Usa la geolocalizzazione per trovare professionisti nella tua zona. 
                  Filtra per distanza, specializzazione e valutazioni.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="accent" className="text-sm">Ricerca Intelligente</Badge>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <Calendar className="h-6 w-6 text-primary" />
                  <CardTitle className="text-xl">Prenota Facilmente</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Prenota il tuo appuntamento online in pochi click. 
                  Ricevi conferme e reminder automatici, senza stress.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="accent" className="text-sm">Prenotazione Rapida</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Professionisti - Integrato e Orientato */}
      <section className="w-full py-16 md:py-24 bg-gradient-to-br from-primary/5 to-primary/10 border-t">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Award className="h-8 w-8 text-primary" />
                  <h2 className="text-3xl font-bold tracking-tight">
                    Sei un Professionista?
                  </h2>
                </div>
                <p className="text-lg text-muted-foreground mb-6">
                  Richiedi la certificazione e fatti trovare da migliaia di clienti. 
                  Aumenta la tua visibilità e costruisci la tua reputazione online con un profilo verificato.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span className="text-sm">Profilo pubblico verificato con ID anticontraffazione</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span className="text-sm">Ricevi prenotazioni direttamente online</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span className="text-sm">Gestisci il tuo portfolio e recensioni</span>
                  </div>
                </div>
                <Button size="lg" className="text-base" asChild>
                  <Link href="/register">Richiedi Certificazione</Link>
                </Button>
              </div>
              <div className="hidden md:block">
                <Card className="border-primary/20 bg-background/50">
                  <CardHeader>
                    <CardTitle className="text-xl">Diventa un&apos;Eccellenza</CardTitle>
                    <CardDescription>
                      Unisciti ai professionisti certificati e fatti trovare dai clienti
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Professionisti Certificati</span>
                        <span className="font-semibold">{professionalsCount > 0 ? `${professionalsCount}+` : "Prossimamente"}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Verifica Qualità</span>
                        <span className="font-semibold">Garantita</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">ID Anticontraffazione</span>
                        <span className="font-semibold">Incluso</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
