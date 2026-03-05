import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Cambia questi valori con le tue credenziali desiderate
  const email = 'admin@arteevisioni.it'
  const password = 'cambiami123' // Cambia questa password!
  const name = 'Admin'

  // Verifica se l'utente esiste già
  const existingUser = await prisma.user.findUnique({
    where: { email }
  })

  if (existingUser) {
    console.log('\x1b[33m%s\x1b[0m', `\n⚠️  L'utente ${email} esiste già!`)
    console.log('Se vuoi aggiornare la password, elimina prima l\'utente dal database.')
    return
  }

  // Hash della password
  const hashedPassword = await bcrypt.hash(password, 12)

  // Crea l'utente
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: 'admin'
    }
  })

  console.log('\x1b[32m%s\x1b[0m', '\n✅ Utente admin creato con successo!')
  console.log('\n👤 Dettagli:')
  console.log(`   Email: ${user.email}`)
  console.log(`   Password: ${password}`)
  console.log(`   Ruolo: ${user.role}`)
  console.log('\n⚠️  Ricorda di cambiare la password di default!')
  console.log('\n🔐 Accedi su: /admin/login\n')
}

main()
  .catch((error) => {
    console.error('\x1b[31m%s\x1b[0m', '\n❌ Errore:', error.message)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
