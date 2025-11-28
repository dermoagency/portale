import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Star, Clock, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { it } from "date-fns/locale"

interface RecentActivityProps {
  bookings: Array<{
    id: string
    date: Date
    time: string
    status: string
    profile: {
      user: {
        name: string | null
      }
    }
  }>
  reviews: Array<{
    id: string
    createdAt: Date
    ratingOverall: number
    profile: {
      user: {
        name: string | null
      }
    }
  }>
  type: "user" | "professional"
}

export function RecentActivity({ bookings, reviews, type }: RecentActivityProps) {
  const hasActivity = bookings.length > 0 || reviews.length > 0

  if (!hasActivity) {
    return null
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return <Badge variant="default" className="text-xs"><CheckCircle className="h-3 w-3 mr-1" />Confermata</Badge>
      case "PENDING":
        return <Badge variant="secondary" className="text-xs"><Clock className="h-3 w-3 mr-1" />In attesa</Badge>
      case "CANCELLED":
        return <Badge variant="destructive" className="text-xs"><XCircle className="h-3 w-3 mr-1" />Cancellata</Badge>
      default:
        return <Badge variant="secondary" className="text-xs">{status}</Badge>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Attività Recenti</CardTitle>
        <CardDescription>
          Le tue ultime interazioni sul portale
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {bookings.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Prenotazioni
            </h4>
            <div className="space-y-3">
              {bookings.slice(0, 3).map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {type === "user" 
                        ? `Con ${booking.profile.user.name || "Professionista"}`
                        : `Da ${booking.profile.user.name || "Cliente"}`
                      }
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(booking.date), "d MMMM yyyy", { locale: it })} alle {booking.time}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(booking.status)}
                  </div>
                </div>
              ))}
            </div>
            {bookings.length > 3 && (
              <Link href="/dashboard/prenotazioni" className="text-sm text-primary hover:underline mt-2 block">
                Vedi tutte le prenotazioni →
              </Link>
            )}
          </div>
        )}

        {reviews.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <Star className="h-4 w-4" />
              Recensioni
            </h4>
            <div className="space-y-3">
              {reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {type === "user"
                        ? `Recensione per ${review.profile.user.name || "Professionista"}`
                        : `Recensione da ${review.profile.user.name || "Cliente"}`
                      }
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < review.ratingOverall
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(review.createdAt), "d MMM yyyy", { locale: it })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {reviews.length > 3 && (
              <Link href="/dashboard/recensioni" className="text-sm text-primary hover:underline mt-2 block">
                Vedi tutte le recensioni →
              </Link>
            )}
          </div>
        )}

        {!hasActivity && (
          <p className="text-sm text-muted-foreground text-center py-4">
            Nessuna attività recente
          </p>
        )}
      </CardContent>
    </Card>
  )
}

