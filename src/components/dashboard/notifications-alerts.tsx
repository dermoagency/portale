import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, Clock, Bell } from "lucide-react"
import Link from "next/link"

interface Notification {
  type: "info" | "warning" | "success" | "pending"
  title: string
  message: string
  action?: {
    label: string
    href: string
  }
}

interface NotificationsAlertsProps {
  notifications: Notification[]
}

export function NotificationsAlerts({ notifications }: NotificationsAlertsProps) {
  if (notifications.length === 0) {
    return null
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "pending":
        return <Clock className="h-5 w-5 text-blue-500" />
      case "info":
        return <Bell className="h-5 w-5 text-primary" />
      default:
        return <Bell className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getVariant = (type: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (type) {
      case "warning":
        return "outline"
      case "success":
        return "default"
      case "pending":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notifiche e Avvisi
        </CardTitle>
        <CardDescription>
          Informazioni importanti e azioni richieste
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {notifications.map((notification, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 border rounded-lg bg-muted/30"
          >
            <div className="mt-0.5">
              {getIcon(notification.type)}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="text-sm font-semibold">{notification.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {notification.message}
                  </p>
                </div>
                <Badge variant={getVariant(notification.type)} className="text-xs">
                  {notification.type === "pending" && "In attesa"}
                  {notification.type === "warning" && "Attenzione"}
                  {notification.type === "success" && "Completato"}
                  {notification.type === "info" && "Info"}
                </Badge>
              </div>
              {notification.action && (
                <Button variant="outline" size="sm" className="mt-2" asChild>
                  <Link href={notification.action.href}>
                    {notification.action.label}
                  </Link>
                </Button>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

