import { z } from "zod"

// Validazione registrazione
export const registerSchema = z.object({
  name: z.string().min(2, "Il nome deve avere almeno 2 caratteri").max(50),
  email: z.string().email("Email non valida"),
  password: z.string().min(8, "La password deve avere almeno 8 caratteri"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Le password non corrispondono",
  path: ["confirmPassword"],
})

// Validazione login
export const loginSchema = z.object({
  email: z.string().email("Email non valida"),
  password: z.string().min(1, "La password è obbligatoria"),
})

// Validazione richiesta certificazione
export const certificationSchema = z.object({
  bio: z.string().min(10, "La bio deve avere almeno 10 caratteri").max(500),
  phone: z.string().min(10, "Numero di telefono non valido").optional(),
  website: z.string().url("URL non valido").optional().or(z.literal("")),
  address: z.string().min(5, "Indirizzo non valido"),
  city: z.string().min(2, "Città non valida"),
  province: z.string().length(2, "Provincia deve essere di 2 caratteri"),
  postalCode: z.string().regex(/^\d{5}$/, "CAP non valido"),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type CertificationInput = z.infer<typeof certificationSchema>

