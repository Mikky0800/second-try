# Arte e Visioni 🎨

Un portfolio e blog artistico costruito con Next.js 14, pensato per fotografi, artisti digitali e scrittori teatrali.

![Arte e Visioni](https://static.vecteezy.com/system/resources/thumbnails/054/321/188/small_2x/abstract-banner-wave-design-on-bright-purple-background-with-white-lines-and-shapes-colorful-purple-background-for-text-eps10-vector.jpg)

## 🎯 Descrizione

**Arte e Visioni** è una piattaforma web completa per artisti che desiderano mostrare il proprio lavoro attraverso:
- **Galleria fotografica** con categorie (Foto Eventi, Arte Digitale, Testi Teatrali)
- **Blog** per condividere riflessioni e dietro le quinte
- **Sistema di commenti** con moderazione
- **Sistema di "mi piace"** per interagire con i visitatori
- **Pannello di amministrazione** completo e protetto

## ✨ Funzionalità

### Sezione Pubblica
- 🏠 Homepage con hero section e opere in evidenza
- 🖼️ Galleria con filtri per categoria
- 📝 Blog con articoli e post
- 👤 Pagina "Chi Sono" con contatti
- 💬 Sistema commenti (con approvazione)
- ❤️ Sistema "Mi Piace" per ogni opera e articolo

### Pannello Admin
- 📊 Dashboard con statistiche
- 🖼️ Gestione completa della galleria (CRUD)
- 📝 Gestione articoli blog (CRUD)
- 💬 Moderazione commenti
- 📤 Upload immagini
- 📧 Notifiche email per nuovi commenti

## 🛠️ Tecnologie Utilizzate

- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Autenticazione**: NextAuth.js
- **Styling**: Tailwind CSS
- **Email**: Nodemailer
- **Icone**: React Icons
- **Linguaggio**: TypeScript

## 📋 Prerequisiti

- Node.js 18+ 
- PostgreSQL 14+
- npm o yarn
- Un account email per le notifiche (consigliato Gmail)

## 🚀 Installazione

### 1. Clona il repository

```bash
git clone https://github.com/tuousername/arte_e_visioni.git
cd arte_e_visioni
```

### 2. Installa le dipendenze

```bash
npm install
```

### 3. Configura le variabili d'ambiente

Copia il file di esempio e modificalo:

```bash
cp .env.example .env
```

Modifica il file `.env` con i tuoi dati:

```env
# Database PostgreSQL
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"

# NextAuth
NEXTAUTH_SECRET="una-stringa-segreta-molto-lunga-e-casuale"
NEXTAUTH_URL="http://localhost:3000"

# Email (per notifiche commenti)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="tuaemail@gmail.com"
SMTP_PASSWORD="la-tua-app-password"
NOTIFICATION_EMAIL="antoniosta2005@gmail.com"

# URL del sito
SITE_URL="http://localhost:3000"
```

#### Configurazione Gmail per SMTP

1. Vai su [Account Google](https://myaccount.google.com/)
2. Sicurezza → Verifica in due passaggi (attivala se non attiva)
3. Sicurezza → Password per le app
4. Crea una nuova password per "Posta"
5. Usa questa password in `SMTP_PASSWORD`

### 4. Configura il Database

```bash
# Genera il client Prisma
npx prisma generate

# Esegui le migrazioni
npx prisma migrate dev --name init
```

### 5. Crea l'utente admin

Esegui questo script per creare il primo utente admin:

```bash
npx ts-node scripts/create-admin.ts
```

Oppure usa Prisma Studio:

```bash
npx prisma studio
```

E crea manualmente un utente nella tabella `User` con password hashata (bcrypt).

**Script alternativo** - crea il file `scripts/create-admin.ts`:

```typescript
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('la-tua-password', 12)
  
  const user = await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@arteevisioni.it',
      password: hashedPassword,
      role: 'admin'
    }
  })
  
  console.log('Admin creato:', user.email)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
```

Eseguilo con:
```bash
npx ts-node --compiler-options '{"module":"CommonJS"}' scripts/create-admin.ts
```

### 6. Avvia il server di sviluppo

```bash
npm run dev
```

Il sito sarà disponibile su [http://localhost:3000](http://localhost:3000)

L'admin panel su [http://localhost:3000/admin](http://localhost:3000/admin)

## 📁 Struttura del Progetto

```
arte_e_visioni/
├── prisma/
│   └── schema.prisma      # Schema del database
├── public/
│   └── uploads/           # Immagini caricate
├── src/
│   ├── app/
│   │   ├── api/           # API Routes
│   │   ├── admin/         # Pannello Admin
│   │   ├── blog/          # Pagine Blog
│   │   ├── galleria/      # Pagine Galleria
│   │   ├── chi-sono/      # Pagina About
│   │   ├── layout.tsx     # Layout principale
│   │   └── page.tsx       # Homepage
│   ├── components/        # Componenti React
│   ├── lib/               # Utility (prisma, auth, email)
│   └── types/             # TypeScript types
├── .env.example           # Esempio variabili ambiente
└── README.md              # Questa guida
```

## 🌐 Deployment

### Vercel (Consigliato)

1. Crea un account su [Vercel](https://vercel.com)
2. Importa il repository GitHub
3. Configura le variabili d'ambiente nel dashboard Vercel
4. Deploy automatico!

**Nota**: Per il database, usa un servizio come:
- [Supabase](https://supabase.com) (gratuito)
- [Railway](https://railway.app)
- [Neon](https://neon.tech)
- [PlanetScale](https://planetscale.com)

### Railway

1. Crea un account su [Railway](https://railway.app)
2. Crea un nuovo progetto
3. Aggiungi un servizio PostgreSQL
4. Aggiungi il tuo repository
5. Configura le variabili d'ambiente
6. Deploy!

### Docker (Self-hosted)

Crea un `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npx prisma generate
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t arte-e-visioni .
docker run -p 3000:3000 --env-file .env arte-e-visioni
```

## 🔐 Utilizzo del Pannello Admin

### Accesso
1. Vai su `/admin/login`
2. Inserisci le credenziali dell'utente admin

### Dashboard
- Visualizza statistiche generali
- Vedi commenti recenti
- Notifica per commenti in attesa

### Gestione Galleria
1. Vai su "Galleria" nel menu
2. Clicca "Nuova Opera" per aggiungere
3. Compila il form (titolo, descrizione, immagine, categoria)
4. Spunta "Pubblicato" per rendere visibile
5. Spunta "In Evidenza" per mostrare in homepage

### Gestione Blog
1. Vai su "Blog Posts" nel menu
2. Clicca "Nuovo Articolo"
3. Scrivi titolo, estratto e contenuto
4. Carica un'immagine di copertina (opzionale)
5. Pubblica quando pronto

### Moderazione Commenti
1. Vai su "Commenti" nel menu
2. Filtra per "In Attesa" per vedere i nuovi
3. Clicca ✓ per approvare o ✗ per rigettare
4. Elimina i commenti indesiderati

## 📧 Notifiche Email

Quando un visitatore lascia un commento:
1. Il commento viene salvato come "in attesa"
2. Un'email viene inviata all'indirizzo configurato in `NOTIFICATION_EMAIL`
3. L'admin può approvare/rigettare dal pannello

## 🎨 Personalizzazione

### Colori
Modifica `tailwind.config.ts` per cambiare la palette colori.

### Logo e Brand
Modifica `src/components/Navbar.tsx` e `src/components/Footer.tsx`.

### Contenuto "Chi Sono"
Modifica `src/app/chi-sono/page.tsx` con le tue informazioni.

## 🐛 Risoluzione Problemi

### Errore connessione database
- Verifica che PostgreSQL sia in esecuzione
- Controlla `DATABASE_URL` nel file `.env`
- Prova: `npx prisma db push`

### Errore autenticazione
- Verifica `NEXTAUTH_SECRET` e `NEXTAUTH_URL`
- Assicurati che l'utente admin esista nel database

### Email non inviate
- Verifica le credenziali SMTP
- Per Gmail, usa una "Password per le app"
- Controlla i log del server per errori

### Immagini non caricate
- Verifica che la cartella `public/uploads` esista
- Controlla i permessi di scrittura

## 📄 Licenza

MIT License - sentiti libero di usare e modificare questo progetto.

## 🤝 Contributi

Contributi, issue e feature request sono benvenuti!

---

Creato con ❤️ per artisti e creativi.
