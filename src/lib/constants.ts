// Costanti dell'applicazione

export const APP_NAME = "DermoAgency"
export const APP_DESCRIPTION = "Portale di certificazione e promozione per eccellenze italiane nel settore della dermopigmentazione"

// Certificazione
export const CERTIFICATION_STATUS = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
} as const

// Prenotazioni
export const BOOKING_STATUS = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  CANCELLED: "CANCELLED",
  COMPLETED: "COMPLETED",
} as const

// Candidature
export const APPLICATION_STATUS = {
  PENDING: "PENDING",
  REVIEWED: "REVIEWED",
  ACCEPTED: "ACCEPTED",
  REJECTED: "REJECTED",
} as const

// Valutazioni
export const RATING_MIN = 1
export const RATING_MAX = 5

// Geolocalizzazione
export const DEFAULT_SEARCH_RADIUS_KM = 50

