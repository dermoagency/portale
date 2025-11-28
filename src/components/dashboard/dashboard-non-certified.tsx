import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Search, Calendar, Star, Briefcase, Award, Sparkles } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { RecentActivity } from "./recent-activity"
import { NotificationsAlerts } from "./notifications-alerts"
import { getUserCertificationStatus } from "@/lib/user-helpers"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

interface DashboardNonCertifiedProps {
  userId: string
}

export async function DashboardNonCertified({ userId }: DashboardNonCertifiedProps) {
  // Carica dati utente e attività
  const [session, recentBookings, recentReviews, certificationStatus, user] = await Promise.all([
    getServerSession(authOptions),
    prisma.booking.findMany({
      where: { userId },
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        profile: {
          include: {
            user: {
              select: { name: true },
            },
          },
        },
      },
    }),
    prisma.review.findMany({
      where: { userId },
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        profile: {
          include: {
            user: {
              select: { name: true },
            },
          },
        },
      },
    }),
    getUserCertificationStatus(userId),
    prisma.user.findUnique({
      where: { id: userId },
      select: { name: true, createdAt: true },
    }),
  ])

  // Verifica se è un nuovo utente (account creato nelle ultime 24h)
  const isNewUser = user && new Date(user.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  const hasNoActivity = recentBookings.length === 0 && recentReviews.length === 0
  const userName = session?.user?.name || user?.name || "Utente"

  // Prepara notifiche
  const notifications = []
  
  if (certificationStatus.certificationStatus === "PENDING") {
    notifications.push({
      type: "pending" as const,
      title: "Certificazione in Revisione",
      message: "La tua richiesta di certificazione è in fase di revisione. Ti notificheremo appena avremo una risposta.",
      action: {
        label: "Vedi Stato",
        href: "/dashboard/certificazione",
      },
    })
  }

  if (certificationStatus.certificationStatus === "REJECTED") {
    notifications.push({
      type: "warning" as const,
      title: "Certificazione Rifiutata",
      message: "La tua richiesta di certificazione è stata rifiutata. Controlla i dettagli e puoi riprovare.",
      action: {
        label: "Vedi Dettagli",
        href: "/dashboard/certificazione",
      },
    })
  }

  // Prenotazioni in attesa di conferma
  const pendingBookings = recentBookings.filter((b) => b.status === "PENDING")
  if (pendingBookings.length > 0) {
    notifications.push({
      type: "info" as const,
      title: `${pendingBookings.length} Prenotazione${pendingBookings.length > 1 ? "i" : ""} in Attesa`,
      message: `Hai ${pendingBookings.length} prenotazione${pendingBookings.length > 1 ? "i" : ""} in attesa di conferma.`,
      action: {
        label: "Visualizza",
        href: "/dashboard/prenotazioni",
      },
    })
  }
  return (
    <>
      {/* Welcome Section - Personalizzata */}
      <div className="mb-8">
        {isNewUser ? (
          <>
            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="h-6 w-6 text-primary" />
              <h1 className="text-3xl font-bold tracking-tight">
                Benvenuto, {userName.split(' ')[0]}!
              </h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Inizia a esplorare il portale. Cerca professionisti certificati, prenota appuntamenti e scopri tutte le funzionalità disponibili.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold tracking-tight">
              Ciao, {userName.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground">
              Continua a esplorare il portale e accedi a tutte le funzionalità
            </p>
          </>
        )}
      </div>

      {/* Notifiche e Avvisi */}
      {notifications.length > 0 && (
        <div className="mb-8">
          <NotificationsAlerts notifications={notifications} />
        </div>
      )}

      {/* Quick Action - Cerca Professionisti (più in evidenza) - Solo se nuovo utente o senza attività */}
      {(isNewUser || hasNoActivity) && (
        <Card className="mb-8 border-primary/50 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Search className="h-8 w-8 text-primary" />
              <div>
                <CardTitle className="text-2xl">
                  {isNewUser ? "Inizia da qui: Cerca Professionisti" : "Cerca Professionisti Certificati"}
                </CardTitle>
                <CardDescription className="text-base">
                  {isNewUser 
                    ? "Trova i migliori professionisti certificati nella tua zona. Usa la geolocalizzazione per trovarli rapidamente."
                    : "Trova i migliori professionisti nella tua zona con geolocalizzazione e filtri avanzati"
                  }
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/cerca">Cerca Ora</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Attività Recenti */}
      {(recentBookings.length > 0 || recentReviews.length > 0) && (
        <div className="mb-8">
          <RecentActivity 
            bookings={recentBookings} 
            reviews={recentReviews}
            type="user"
          />
        </div>
      )}

      {/* Azioni Principali - Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {!hasNoActivity && (
          <Card className="hover:border-primary/50 transition-colors group" role="article">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Search className="h-6 w-6 text-primary" />
                <CardTitle>Cerca Professionisti</CardTitle>
              </div>
              <CardDescription>
                Trova professionisti certificati nella tua zona con geolocalizzazione e filtri avanzati
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full group-hover:bg-primary/90" asChild>
                <Link href="/cerca">Cerca Ora</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        <Card className="hover:border-primary/50 transition-colors group" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="h-6 w-6 text-primary" />
              <CardTitle>Le Mie Prenotazioni</CardTitle>
            </div>
            <CardDescription>
              {recentBookings.length > 0
                ? "Visualizza e gestisci le tue prenotazioni con professionisti certificati"
                : "Dopo aver trovato un professionista, le tue prenotazioni appariranno qui"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link href={recentBookings.length > 0 ? "/dashboard/prenotazioni" : "/cerca"}>
                {recentBookings.length > 0 ? "Visualizza" : "Cerca Professionisti"}
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors group" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Star className="h-6 w-6 text-primary" />
              <CardTitle>Le Mie Recensioni</CardTitle>
            </div>
            <CardDescription>
              {recentReviews.length > 0
                ? "Visualizza le recensioni che hai lasciato ai professionisti"
                : "Dopo una prenotazione, potrai lasciare una recensione verificata"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link href={recentReviews.length > 0 ? "/dashboard/recensioni" : "/cerca"}>
                {recentReviews.length > 0 ? "Visualizza" : "Inizia a Cercare"}
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors group" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="h-6 w-6 text-primary" />
              <CardTitle>Ricerca Lavoro</CardTitle>
            </div>
            <CardDescription>
              Cerca offerte di lavoro, spazi o collaborazioni nel settore
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/lavoro">Cerca Offerte</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors group md:col-span-2 lg:col-span-1" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Award className="h-6 w-6 text-primary" />
              <CardTitle>Il Mio Profilo</CardTitle>
            </div>
            <CardDescription>
              Gestisci le informazioni del tuo account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/dashboard/profilo">Modifica</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Card Certificazione - Prominente (soprattutto per nuovi utenti) */}
      <Card className={`border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10 ${isNewUser ? 'mb-8' : ''}`}>
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <Award className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">
                {isNewUser ? "Sei un Professionista?" : "Diventa un Professionista Certificato"}
              </CardTitle>
              <CardDescription className="text-base mt-1">
                {isNewUser
                  ? "Richiedi la certificazione per avere un profilo pubblico e ricevere prenotazioni dai clienti"
                  : "Richiedi la certificazione per avere un profilo pubblico e ricevere prenotazioni"
                }
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm font-medium">Con la certificazione potrai:</p>
            <ul className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Avere un profilo pubblico visibile nella ricerca</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Ricevere prenotazioni dai clienti</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Gestire il tuo portfolio e specializzazioni</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Pubblicare annunci di lavoro</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Ricevere recensioni verificate</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Ottenere un ID anticontraffazione univoco</span>
              </li>
            </ul>
            <Button size="lg" className="mt-4" asChild>
              <Link href="/dashboard/certificazione">Richiedi Certificazione</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
