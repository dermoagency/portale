import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { 
  User, 
  Calendar, 
  Star, 
  Briefcase, 
  Image, 
  Clock, 
  ExternalLink,
  TrendingUp
} from "lucide-react"
import { prisma } from "@/lib/prisma"
import { RecentActivity } from "./recent-activity"
import { NotificationsAlerts } from "./notifications-alerts"

interface DashboardCertifiedProps {
  userId: string
  profileId: string
}

export async function DashboardCertified({ profileId }: DashboardCertifiedProps) {
  // Carica dati completi per dashboard
  const [profile, bookingsCount, reviewsCount, recentBookings, recentReviews, pendingBookingsCount] = await Promise.all([
    prisma.professionalProfile.findUnique({
      where: { id: profileId },
      select: {
        isPublic: true,
        viewCount: true,
        averageRating: true,
      },
    }),
    prisma.booking.count({
      where: { profileId, status: { not: "CANCELLED" } },
    }),
    prisma.review.count({
      where: { profileId, isPublished: true },
    }),
    prisma.booking.findMany({
      where: { profileId },
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { name: true },
        },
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
      where: { profileId, isPublished: true },
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { name: true },
        },
        profile: {
          include: {
            user: {
              select: { name: true },
            },
          },
        },
      },
    }),
    prisma.booking.count({
      where: { 
        profileId, 
        status: "PENDING",
        date: { gte: new Date() }
      },
    }),
  ])

  // Prepara notifiche
  const notifications = []

  // Prenotazioni in attesa di conferma
  if (pendingBookingsCount > 0) {
    notifications.push({
      type: "info" as const,
      title: `${pendingBookingsCount} Prenotazione${pendingBookingsCount > 1 ? "i" : ""} in Attesa`,
      message: `Hai ${pendingBookingsCount} prenotazione${pendingBookingsCount > 1 ? "i" : ""} in attesa di conferma.`,
      action: {
        label: "Gestisci",
        href: "/dashboard/prenotazioni",
      },
    })
  }

  // Nuove recensioni (ultime 24h)
  const recentReviewsCount = recentReviews.filter(
    (r) => new Date(r.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  ).length
  if (recentReviewsCount > 0) {
    notifications.push({
      type: "success" as const,
      title: `${recentReviewsCount} Nuova${recentReviewsCount > 1 ? "e" : ""} Recensione${recentReviewsCount > 1 ? "i" : ""}`,
      message: `Hai ricevuto ${recentReviewsCount} nuova${recentReviewsCount > 1 ? "e" : ""} recensione${recentReviewsCount > 1 ? "i" : ""} nelle ultime 24 ore.`,
      action: {
        label: "Visualizza",
        href: "/dashboard/recensioni",
      },
    })
  }

  // Profilo non pubblico
  if (!profile?.isPublic) {
    notifications.push({
      type: "warning" as const,
      title: "Profilo Privato",
      message: "Il tuo profilo non è pubblico. Attivalo per essere trovato nella ricerca.",
      action: {
        label: "Attiva Profilo",
        href: "/dashboard/profilo",
      },
    })
  }

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard Professionista</h1>
            <p className="text-muted-foreground">
              Gestisci il tuo profilo pubblico e le tue attività
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={profile?.isPublic ? "default" : "secondary"} className="text-sm">
              {profile?.isPublic ? "Profilo Pubblico" : "Profilo Privato"}
            </Badge>
            {profile?.isPublic && (
              <Button variant="outline" size="sm" asChild>
                <Link href={`/professionisti/${profileId}`} target="_blank">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Vedi Profilo
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Notifiche e Avvisi */}
      {notifications.length > 0 && (
        <div className="mb-8">
          <NotificationsAlerts notifications={notifications} />
        </div>
      )}

      {/* Quick Action - Gestisci Prenotazioni (più in evidenza) */}
      {pendingBookingsCount > 0 && (
        <Card className="mb-8 border-primary/50 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <CardTitle className="text-2xl">Prenotazioni da Gestire</CardTitle>
                <CardDescription className="text-base">
                  Hai {pendingBookingsCount} prenotazione{pendingBookingsCount > 1 ? "i" : ""} in attesa di conferma
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/dashboard/prenotazioni">Gestisci Prenotazioni</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Statistiche Rapide - Non invasive */}
      {profile && (profile.viewCount > 0 || bookingsCount > 0 || reviewsCount > 0) && (
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          {profile.viewCount > 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Visualizzazioni</p>
                    <p className="text-2xl font-bold">{profile.viewCount}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          )}
          {bookingsCount > 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Prenotazioni</p>
                    <p className="text-2xl font-bold">{bookingsCount}</p>
                  </div>
                  <Calendar className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          )}
          {reviewsCount > 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Recensioni</p>
                    <div className="flex items-baseline gap-1">
                      <p className="text-2xl font-bold">
                        {profile.averageRating ? profile.averageRating.toFixed(1) : "0.0"}
                      </p>
                      <p className="text-sm text-muted-foreground">({reviewsCount})</p>
                    </div>
                  </div>
                  <Star className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Attività Recenti */}
      {(recentBookings.length > 0 || recentReviews.length > 0) && (
        <div className="mb-8">
          <RecentActivity 
            bookings={recentBookings.map(b => ({
              id: b.id,
              date: b.date,
              time: b.time,
              status: b.status,
              profile: {
                user: {
                  name: b.user.name,
                },
              },
            }))} 
            reviews={recentReviews.map(r => ({
              id: r.id,
              createdAt: r.createdAt,
              ratingOverall: r.ratingOverall,
              profile: {
                user: {
                  name: r.user.name,
                },
              },
            }))}
            type="professional"
          />
        </div>
      )}

      {/* Azioni Principali - Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card className="hover:border-primary/50 transition-colors group" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="h-6 w-6 text-primary" />
              <CardTitle>Prenotazioni Ricevute</CardTitle>
            </div>
            <CardDescription>
              Gestisci le prenotazioni dei tuoi clienti
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full group-hover:bg-primary/90" asChild>
              <Link href="/dashboard/prenotazioni">Gestisci</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors group" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <User className="h-6 w-6 text-primary" />
              <CardTitle>Gestisci Profilo</CardTitle>
            </div>
            <CardDescription>
              Modifica informazioni, bio, contatti e localizzazione
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/dashboard/profilo">Modifica</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors group" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              {/* eslint-disable-next-line jsx-a11y/alt-text */}
              <Image className="h-6 w-6 text-primary" aria-hidden="true" />
              <CardTitle>Portfolio</CardTitle>
            </div>
            <CardDescription>
              Gestisci la galleria dei tuoi lavori
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/dashboard/portfolio">Gestisci</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors group" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Clock className="h-6 w-6 text-primary" />
              <CardTitle>Orari e Disponibilità</CardTitle>
            </div>
            <CardDescription>
              Imposta i tuoi orari e disponibilità per le prenotazioni
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/dashboard/disponibilita">Configura</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors group" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Star className="h-6 w-6 text-primary" />
              <CardTitle>Recensioni Ricevute</CardTitle>
            </div>
            <CardDescription>
              Visualizza e rispondi alle recensioni dei clienti
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/dashboard/recensioni">Visualizza</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors group" role="article">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="h-6 w-6 text-primary" />
              <CardTitle>Annunci Lavoro</CardTitle>
            </div>
            <CardDescription>
              Pubblica annunci e gestisci candidature
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/dashboard/lavoro">Gestisci</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
