/* eslint-disable no-console */
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Inizio seeding...')

  // Verifica se l'utente di test esiste già
  const existingUser = await prisma.user.findUnique({
    where: { email: 'test@dermoagency.it' },
  })

  if (existingUser) {
    console.log('✅ Utente di test già esistente')
    return
  }

  // Crea utente di test
  const hashedPassword = await bcrypt.hash('test123456', 12)

  const testUser = await prisma.user.create({
    data: {
      email: 'test@dermoagency.it',
      name: 'Utente Test',
      password: hashedPassword,
    },
  })

  console.log('✅ Utente di test creato:')
  console.log('   Email: test@dermoagency.it')
  console.log('   Password: test123456')
  console.log('   ID:', testUser.id)
}

main()
  .catch((e) => {
    console.error('❌ Errore durante il seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

