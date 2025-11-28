import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { registerSchema } from "@/lib/validations"
import { ZodError } from "zod"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Validazione
    const validatedData = registerSchema.parse(body)

    // Verifica se l'email esiste già
    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "Un account con questa email esiste già" },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(validatedData.password, 12)

    // Crea utente
    const user = await prisma.user.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        password: hashedPassword,
      },
    })

    return NextResponse.json(
      { message: "Account creato con successo", userId: user.id },
      { status: 201 }
    )
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Dati non validi", details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: "Errore durante la registrazione" },
      { status: 500 }
    )
  }
}

