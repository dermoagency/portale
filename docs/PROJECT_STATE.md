# PROJECT STATE - DermoAgency App
**Stato attuale del progetto: architettura, decisioni, contesto. File dinamico - aggiornato durante lo sviluppo.**

---

## 📐 STRUTTURA DEL PROGETTO

```
DermoAgency_App/
├── docs/
│   ├── WORKING_RULES.md      # Regole di lavoro e comportamento (stabile)
│   └── PROJECT_STATE.md      # Questo file - stato, architettura, decisioni (dinamico)
├── README.md                 # Documentazione principale del progetto
├── .gitignore               # File ignorati da Git
├── src/                     # Codice sorgente principale
└── tests/                   # Test del progetto
```

---

## 🎯 VISIONE E OBIETTIVI

### Visione:
Portale di certificazione e promozione per eccellenze italiane nel settore della dermopigmentazione, ispirato al modello di Eccellenze Italiane. Focus iniziale: mercato nazionale italiano.

### Obiettivi:
**Scopo finale**: Creare un portale web funzionante dove le persone possono registrarsi e usare tutte le funzionalità:
- Registrazione account
- Ricerca professionisti certificati
- Prenotazioni
- Recensioni
- Ricerca/proposta lavoro
- Certificazione professionisti (processo completo)
- Gestione profilo pubblico (per certificati)

**Prodotto finale**: Portale completo, funzionante, vendibile, pronto per utenti reali

### Utenti Target e Ruoli:

**Sistema basato su Eccellenze Italiane: 1 account utente con funzionalità multiple**

#### 1. Utente che NON fa dermopigmentazione
- **Si iscrive per**: Guardare le migliori professioniste (guidato per geolocalizzazione, recensioni, ecc.)
- **Funzionalità account**:
  - Ricerca professionisti certificati
  - Filtri avanzati (zona, specializzazione, recensioni)
  - Visualizzazione profili
  - Prenotazioni
  - Recensioni

#### 2. Utente che FA dermopigmentazione ma NON lavora
- **Si iscrive per**:
  - Guardare professioniste (come utente normale)
  - Proporre/cercare lavoro/spazi per lavorare
- **Funzionalità account**:
  - Tutte le funzionalità utente normale (ricerca, prenotazioni, recensioni)
  - Ricerca offerte di lavoro/spazi
  - Candidature per offerte
  - Pubblicazione proposte (cerca spazio/collaborazione)

#### 3. Utente che FA dermopigmentazione e STA lavorando
- **Si iscrive per**:
  - Guardare professioniste
  - Farsi pubblicità (ricevendo certificazione "Eccellenza")
  - Cercare/proporre lavoro/spazi per lavorare
- **Funzionalità account**:
  - Tutte le funzionalità utente normale
  - Tutte le funzionalità ricerca/proposta lavoro
  - **Richiesta certificazione** → Processo: Invio documenti → Verifica → Approvazione → ID anticontraffazione → Profilo pubblico "Eccellenza" attivato
  - **Se certificato**: Profilo pubblico completo, dashboard professionale, gestione prenotazioni ricevute, statistiche, pubblicazione annunci lavoro

**Sistema Finale:**
- **1 tipo di account base** → tutti gli utenti hanno lo stesso account
- **Funzionalità disponibili** in base alle esigenze (tutti possono cercare professionisti, chi fa dermopigmentazione può cercare/proporre lavoro)
- **Certificazione "Eccellenza"** → stato che attiva profilo pubblico + funzionalità aggiuntive per chi lavora
- **Nessun account separato** → massima flessibilità e semplicità

### Funzionalità Principali:

#### 1. Certificazione/Verifica
- **Processo di certificazione**: Il portale certifica professionisti/aziende dopo verifica documenti/qualifiche
- **ID anticontraffazione**: Assegnato a ogni professionista/azienda certificata, univoco e verificabile pubblicamente
- **Verifica validità**: Sistema pubblico per verificare se un ID è valido (come Eccellenze Italiane)
- **Requisiti certificazione**: Da definire (certificazioni, qualifiche, documenti richiesti)
- **Badge/certificati**: Visibili sul profilo certificato
- **Nota**: Solo professionisti certificati hanno profilo pubblico visibile

#### 2. Profilo Professionista Completo
- Portfolio con galleria lavori (prima/dopo)
- Specializzazioni e tecniche (microblading, tricopigmentazione, paramedicale, ecc.)
- Certificazioni e qualifiche
- Informazioni contatto e localizzazione
- Orari disponibilità
- Prezzi servizi (opzionale)

#### 3. Ricerca Avanzata
- **Geolocalizzazione**: Rilevamento automatico posizione dispositivo per trovare professionisti vicini
- **Filtri avanzati**: Zona geografica, specializzazione, tecnica, disponibilità, prezzo, valutazione
- **Mappa interattiva**: Visualizzazione professionisti su mappa con filtri
- **Ordinamento intelligente**: Per valutazione, distanza, disponibilità, popolarità
- **Ricerca testuale**: Con suggerimenti e autocompletamento
- **Ricerca vocale**: (Best practice 2025)
- **Filtri salvati**: Salvare ricerche preferite

#### 4. Sistema Prenotazioni (Completo)
- Calendario disponibilità professionista (visualizzazione chiara)
- Prenotazione appuntamenti online (processo intuitivo)
- Conferme automatiche (email + notifica push)
- Reminder (email + notifica push + SMS opzionale)
- Gestione cancellazioni/modifiche (con notifiche)
- Integrazione pagamenti (opzionale - best practice 2025)
- Sincronizzazione calendario (Google Calendar, iCal - best practice 2025)

#### 5. Recensioni e Valutazioni
- Sistema recensioni verificati (solo clienti con prenotazione)
- Valutazioni multiple (qualità, professionalità, risultato, ambiente)
- Moderazione recensioni
- Risposte professionisti
- Filtri recensioni

#### 6. Area Riservata Utente
- **Per tutti gli utenti**:
  - Gestione profilo personale
  - Impostazioni account
  - Storico prenotazioni effettuate
  - Storico recensioni lasciate
  - Candidature inviate (sezione ricerca lavoro)
  - Annunci pubblicati (se certificato)
- **Solo per Professionisti/Aziende Certificate** (sezione aggiuntiva):
  - Dashboard professionale con statistiche (visualizzazioni, prenotazioni ricevute, recensioni)
  - Gestione calendario e disponibilità
  - Gestione prenotazioni ricevute
  - Gestione portfolio/galleria lavori
  - Gestione risposte recensioni
  - Analytics e report professionali

#### 7. Ricerca Lavoro (Completo)
- Pubblicazione annunci lavoro (professionisti/aziende certificate possono pubblicare)
- Candidature online (tutti gli utenti possono candidarsi)
- Sistema matching (skill, esperienza, zona)
- Filtri avanzati ricerca
- Notifiche per nuove opportunità
- Area riservata utente con sezioni: candidature inviate, annunci pubblicati (se certificato)

### Casi d'Uso / User Stories:

**Scenari d'uso dettagliati per ogni funzionalità**

#### 1. Autenticazione e Registrazione

**UC-001: Registrazione Utente**
- **Attore**: Utente non registrato
- **Precondizioni**: Nessuna
- **Flusso principale**:
  1. Utente accede alla pagina registrazione
  2. Inserisce email, password, nome
  3. Conferma email (opzionale)
  4. Account creato
  5. Redirect a dashboard
- **Postcondizioni**: Utente autenticato, account base creato

**UC-002: Login Social (Google/Facebook)**
- **Attore**: Utente non registrato
- **Precondizioni**: Account social esistente
- **Flusso principale**:
  1. Utente clicca "Login con Google/Facebook"
  2. Autorizza app su provider
  3. Account creato/collegato automaticamente
  4. Redirect a dashboard
- **Postcondizioni**: Utente autenticato, account collegato a provider

**UC-003: Login Email/Password**
- **Attore**: Utente registrato
- **Precondizioni**: Account esistente con email/password
- **Flusso principale**:
  1. Utente inserisce email e password
  2. Sistema verifica credenziali
  3. Session creata
  4. Redirect a dashboard
- **Postcondizioni**: Utente autenticato

#### 2. Certificazione Professionisti

**UC-004: Richiesta Certificazione**
- **Attore**: Utente autenticato che fa dermopigmentazione
- **Precondizioni**: Account esistente, non ancora certificato
- **Flusso principale**:
  1. Utente accede a "Richiedi Certificazione"
  2. Compila form con dati professionali
  3. Carica documenti (certificati, qualifiche, portfolio)
  4. Invia richiesta
  5. Sistema crea record Certification con status PENDING
  6. Notifica email di conferma invio
- **Postcondizioni**: Richiesta certificazione in attesa di revisione

**UC-005: Verifica e Approvazione Certificazione (Admin)**
- **Attore**: Admin/Moderatore
- **Precondizioni**: Richiesta certificazione in stato PENDING
- **Flusso principale**:
  1. Admin accede a pannello revisione
  2. Visualizza documenti e dati professionista
  3. Verifica validità documenti
  4. Approva o rifiuta
  5. Se approvato: genera ID anticontraffazione univoco
  6. Attiva profilo pubblico ProfessionalProfile
  7. Notifica email a professionista
- **Postcondizioni**: Certificazione APPROVED/REJECTED, profilo pubblico attivo se approvato

**UC-006: Verifica ID Anticontraffazione (Pubblico)**
- **Attore**: Utente pubblico (non autenticato)
- **Precondizioni**: Nessuna
- **Flusso principale**:
  1. Utente accede a pagina "Verifica ID"
  2. Inserisce ID anticontraffazione
  3. Sistema verifica esistenza e validità
  4. Mostra informazioni professionista (se valido)
- **Postcondizioni**: ID verificato, informazioni mostrate

#### 3. Ricerca Professionisti

**UC-007: Ricerca per Geolocalizzazione**
- **Attore**: Utente autenticato o pubblico
- **Precondizioni**: Nessuna
- **Flusso principale**:
  1. Utente accede a ricerca professionisti
  2. Sistema richiede permesso geolocalizzazione
  3. Ottiene coordinate utente
  4. Cerca professionisti certificati in raggio (es. 50km)
  5. Ordina per distanza
  6. Mostra risultati su lista e mappa
- **Postcondizioni**: Lista professionisti vicini mostrata

**UC-008: Ricerca con Filtri Avanzati**
- **Attore**: Utente autenticato o pubblico
- **Precondizioni**: Nessuna
- **Flusso principale**:
  1. Utente accede a ricerca
  2. Applica filtri: città, specializzazione, valutazione, disponibilità
  3. Sistema applica filtri al database
  4. Mostra risultati filtrati
  5. Utente può salvare ricerca preferita
- **Postcondizioni**: Risultati filtrati mostrati

**UC-009: Visualizzazione Profilo Professionista**
- **Attore**: Utente autenticato o pubblico
- **Precondizioni**: Profilo professionista certificato esistente
- **Flusso principale**:
  1. Utente clicca su professionista dai risultati
  2. Sistema mostra profilo completo:
     - Informazioni base (nome, bio, contatti)
     - Specializzazioni
     - Portfolio galleria lavori
     - Disponibilità orari
     - Recensioni e valutazioni
     - Mappa posizione
  3. Incrementa viewCount profilo
  4. Utente può prenotare o salvare preferiti
- **Postcondizioni**: Profilo visualizzato, statistiche aggiornate

#### 4. Sistema Prenotazioni

**UC-010: Prenotazione Appuntamento**
- **Attore**: Utente autenticato (cliente)
- **Precondizioni**: Profilo professionista certificato esistente, utente autenticato
- **Flusso principale**:
  1. Utente visualizza profilo professionista
  2. Clicca "Prenota"
  3. Sistema mostra calendario disponibilità professionista
  4. Utente seleziona data e ora disponibile
  5. Inserisce tipo servizio e note opzionali
  6. Conferma prenotazione
  7. Sistema crea Booking con status PENDING
  8. Invia email conferma a cliente e professionista
  9. Notifica push (se abilitata)
- **Postcondizioni**: Prenotazione creata, notifiche inviate

**UC-011: Conferma Prenotazione (Professionista)**
- **Attore**: Professionista certificato
- **Precondizioni**: Prenotazione ricevuta in stato PENDING
- **Flusso principale**:
  1. Professionista accede a dashboard prenotazioni
  2. Visualizza nuova prenotazione
  3. Conferma o rifiuta
  4. Se confermata: status → CONFIRMED
  5. Notifica email a cliente
  6. Reminder automatico programmato
- **Postcondizioni**: Prenotazione confermata, reminder programmato

**UC-012: Cancellazione Prenotazione**
- **Attore**: Cliente o Professionista
- **Precondizioni**: Prenotazione esistente in stato PENDING o CONFIRMED
- **Flusso principale**:
  1. Utente accede a prenotazione
  2. Clicca "Cancella"
  3. Inserisce motivo cancellazione (opzionale)
  4. Conferma cancellazione
  5. Sistema aggiorna status a CANCELLED
  6. Notifica email all'altra parte
  7. Slot disponibilità liberato
- **Postcondizioni**: Prenotazione cancellata, notifiche inviate

**UC-013: Reminder Automatico**
- **Attore**: Sistema
- **Precondizioni**: Prenotazione CONFIRMED, 24h prima appuntamento
- **Flusso principale**:
  1. Sistema verifica prenotazioni prossime (24h)
  2. Invia email reminder a cliente
  3. Notifica push (se abilitata)
  4. Aggiorna campo reminderSent
- **Postcondizioni**: Reminder inviato

#### 5. Recensioni e Valutazioni

**UC-014: Lasciare Recensione**
- **Attore**: Utente autenticato (cliente)
- **Precondizioni**: Prenotazione COMPLETED, recensione non ancora lasciata
- **Flusso principale**:
  1. Utente accede a prenotazione completata
  2. Clicca "Lascia Recensione"
  3. Compila valutazioni (overall, qualità, professionalità, risultato, ambiente)
  4. Inserisce commento opzionale
  5. Invia recensione
  6. Sistema crea Review collegata a Booking
  7. Aggiorna averageRating profilo professionista
  8. Notifica email a professionista
- **Postcondizioni**: Recensione creata, statistiche aggiornate

**UC-015: Risposta Professionista a Recensione**
- **Attore**: Professionista certificato
- **Precondizioni**: Recensione ricevuta sul proprio profilo
- **Flusso principale**:
  1. Professionista accede a recensioni ricevute
  2. Visualizza recensione
  3. Clicca "Rispondi"
  4. Inserisce risposta
  5. Sistema aggiorna Review con response
  6. Risposta visibile pubblicamente sotto recensione
- **Postcondizioni**: Risposta pubblicata

#### 6. Area Riservata Utente

**UC-016: Gestione Profilo Personale**
- **Attore**: Utente autenticato
- **Precondizioni**: Account esistente
- **Flusso principale**:
  1. Utente accede a "Il Mio Profilo"
  2. Visualizza/modifica dati personali (nome, email, password)
  3. Gestisce preferenze notifiche
  4. Visualizza storico prenotazioni
  5. Visualizza recensioni lasciate
  6. Salva modifiche
- **Postcondizioni**: Profilo aggiornato

**UC-017: Dashboard Professionista**
- **Attore**: Professionista certificato
- **Precondizioni**: Certificazione APPROVED, profilo pubblico attivo
- **Flusso principale**:
  1. Professionista accede a dashboard
  2. Visualizza statistiche:
     - Visualizzazioni profilo
     - Prenotazioni ricevute (totali, in attesa, confermate)
     - Recensioni ricevute (media, totale)
  3. Gestisce calendario disponibilità
  4. Gestisce portfolio/galleria lavori
  5. Gestisce prenotazioni ricevute
  6. Gestisce risposte recensioni
- **Postcondizioni**: Dashboard visualizzata

#### 7. Ricerca Lavoro

**UC-018: Pubblicare Annuncio Lavoro**
- **Attore**: Professionista/Azienda certificata
- **Precondizioni**: Certificazione APPROVED
- **Flusso principale**:
  1. Professionista accede a "Pubblica Annuncio"
  2. Compila form: titolo, descrizione, tipo, location, requisiti, salary
  3. Seleziona skill richieste
  4. Imposta scadenza (opzionale)
  5. Pubblica annuncio
  6. Sistema crea JobPosting con isActive=true
  7. Annuncio visibile in ricerca lavoro
- **Postcondizioni**: Annuncio pubblicato, visibile ai candidati

**UC-019: Candidarsi per Annuncio**
- **Attore**: Utente autenticato
- **Precondizioni**: Annuncio lavoro attivo esistente
- **Flusso principale**:
  1. Utente visualizza annuncio lavoro
  2. Clicca "Candidati"
  3. Inserisce cover letter opzionale
  4. Invia candidatura
  5. Sistema crea JobApplication con status PENDING
  6. Verifica unicità (un utente per annuncio)
  7. Notifica email a datore di lavoro
- **Postcondizioni**: Candidatura inviata, notifica inviata

**UC-020: Gestione Candidature (Datore di Lavoro)**
- **Attore**: Professionista certificato che ha pubblicato annuncio
- **Precondizioni**: Annuncio con candidature ricevute
- **Flusso principale**:
  1. Professionista accede a "Le Mie Offerte"
  2. Visualizza annuncio pubblicato
  3. Visualizza lista candidature
  4. Per ogni candidatura: visualizza profilo candidato, cover letter
  5. Cambia status: REVIEWED, ACCEPTED, REJECTED
  6. Notifica email a candidato
- **Postcondizioni**: Candidatura gestita, notifica inviata

**UC-021: Ricerca Offerte Lavoro**
- **Attore**: Utente autenticato
- **Precondizioni**: Nessuna
- **Flusso principale**:
  1. Utente accede a "Ricerca Lavoro"
  2. Applica filtri: tipo, location, skill
  3. Sistema mostra annunci attivi filtrati
  4. Utente visualizza dettagli annuncio
  5. Può candidarsi o salvare annuncio
- **Postcondizioni**: Risultati ricerca mostrati

| ID | Titolo | Utente | Priorità | Stato |
|----|--------|--------|----------|-------|
| UC-001 | Registrazione Utente | Non registrato | Alta | ✅ Completato |
| UC-002 | Login Social | Non registrato | Alta | ✅ Completato |
| UC-003 | Login Email/Password | Registrato | Alta | ✅ Completato |
| UC-004 | Richiesta Certificazione | Utente autenticato | Alta | Da implementare |
| UC-005 | Verifica Certificazione | Admin | Alta | Da implementare |
| UC-006 | Verifica ID Anticontraffazione | Pubblico | Media | Da implementare |
| UC-007 | Ricerca Geolocalizzazione | Utente/Pubblico | Alta | Da implementare |
| UC-008 | Ricerca con Filtri | Utente/Pubblico | Alta | Da implementare |
| UC-009 | Visualizzazione Profilo | Utente/Pubblico | Alta | Da implementare |
| UC-010 | Prenotazione Appuntamento | Cliente | Alta | Da implementare |
| UC-011 | Conferma Prenotazione | Professionista | Alta | Da implementare |
| UC-012 | Cancellazione Prenotazione | Cliente/Professionista | Media | Da implementare |
| UC-013 | Reminder Automatico | Sistema | Media | Da implementare |
| UC-014 | Lasciare Recensione | Cliente | Alta | Da implementare |
| UC-015 | Risposta Recensione | Professionista | Media | Da implementare |
| UC-016 | Gestione Profilo | Utente | Media | Da implementare |
| UC-017 | Dashboard Professionista | Professionista | Alta | ✅ Completato (base) |
| UC-018 | Pubblicare Annuncio | Professionista certificato | Media | Da implementare |
| UC-019 | Candidarsi Annuncio | Utente | Media | Da implementare |
| UC-020 | Gestione Candidature | Datore lavoro | Media | Da implementare |
| UC-021 | Ricerca Offerte | Utente | Media | Da implementare |

### Requisiti Non Funzionali:
**Allineamento Best Practice 2025**: L'app deve seguire tutte le best practice moderne del 2025, coerenti con scopo e target. Include funzionalità standard ovvie e moderne.

#### Best Practice 2025 - Funzionalità Standard Moderne:
- **Geolocalizzazione**: Rilevamento posizione dispositivo per trovare professionisti vicini rapidamente
- **Notifiche Push**: Notifiche per prenotazioni, messaggi, aggiornamenti
- **Autenticazione Moderna**: Social login (Google, Facebook), 2FA, passwordless
- **Ricerca Avanzata**: Filtri intelligenti, ricerca vocale, suggerimenti
- **Condivisione Sociale**: Condividere profili, recensioni, annunci
- **PWA (Progressive Web App)**: Funziona come app nativa, installabile, offline mode
- **Dark Mode**: Supporto tema scuro
- **Accessibilità**: WCAG 2.1, screen reader, navigazione da tastiera
- **Performance**: Lazy loading, ottimizzazione immagini, caching intelligente
- **Sicurezza Moderna**: HTTPS, encryption, GDPR compliance
- **Analytics**: Tracciamento comportamento utente (privacy-compliant)
- **Feedback Utente**: Rating, recensioni, segnalazioni
- **Multilingua**: Supporto italiano (con preparazione per altre lingue)

#### Performance:
- **Network Transfer Minimizzato**: Ogni query database minimizza i dati trasferiti (paginazione obbligatoria per liste grandi, select specifici, filtri server-side)
- **Cache Intelligente**: Dati stabili vengono cachati appropriatamente (Next.js `unstable_cache`)
- **Query Ottimizzate**: Solo campi necessari, nessuna query ridondante, filtri nel database
- **Paginazione Server-Side**: Liste potenzialmente grandi (professionisti, prenotazioni, recensioni, annunci) usano paginazione obbligatoria
- **Lazy Loading**: Componenti e dati caricati solo quando necessari

#### Sicurezza:
- **DA DEFINIRE**

#### Scalabilità:
- **DA DEFINIRE**

#### Usabilità:
- **Design Responsive**: Interfaccia che si adatta automaticamente a qualsiasi dispositivo
- **Touch-Friendly**: Elementi interattivi ottimizzati per touch (mobile/tablet) ma funzionanti anche con mouse (PC)
- **Navigazione Intuitiva**: Facile da usare su qualsiasi dispositivo
- **Accesso Universale**: Stessa esperienza utente su PC, tablet, smartphone

#### Accessibilità:
- **DA DEFINIRE**

#### Compatibilità Browser:
- **DA DEFINIRE**

#### Supporto Mobile:
- **Responsive Design OBBLIGATORIO**: La web app deve adattarsi perfettamente a PC, tablet e smartphone
- **Mobile-First Approach**: Progettata per funzionare ottimamente su mobile, anche se sviluppata/testata principalmente su PC
- **Preparazione App Mobile**: Architettura e codice devono essere pronti per essere convertiti in app mobile nativa in futuro
- **Testing**: Test su diversi dispositivi e dimensioni schermo durante lo sviluppo
- **Performance Mobile**: Ottimizzata per connessioni mobile e dispositivi meno potenti

#### Internazionalizzazione:
- **DA DEFINIRE**

#### Analytics/Tracking:
- **DA DEFINIRE**

---

## 🏗️ ARCHITETTURA E STACK

### Stack Tecnologico:

**Stack Definitivo - Allineato a Best Practice 2025, Funzionalità Richieste, Costo Minimale, Zero Configurazione Tecnica**

#### Frontend:
- **Next.js 14+** (App Router) + **TypeScript**
  - Framework completo: routing, SSR, API Routes integrate
  - SEO ottimale per professionisti trovabili su Google
  - PWA nativo supportato
  - Preparato per conversione app mobile (React Native)
- **Tailwind CSS** + **shadcn/ui**
  - Stili moderni 2025
  - Componenti UI accessibili e responsive
  - Dark mode supportato
- **React Hook Form** + **Zod**
  - Form moderni e validazione type-safe

#### Backend:
- **Next.js API Routes** (integrato, no server separato)
  - API backend nello stesso progetto
  - Zero configurazione aggiuntiva

#### Database:
- **PostgreSQL** (su Railway - gestito)
  - Database relazionale scalabile
  - Cresce con il progetto
  - Zero configurazione tecnica

#### ORM:
- **Prisma**
  - Type-safe database access
  - Migrazioni automatiche
  - Zero configurazione
  - Perfetto per database che cresce

#### Autenticazione:
- **NextAuth.js / Auth.js**
  - Autenticazione completa
  - Social login (Google, Facebook)
  - 2FA supportato
  - Zero configurazione complessa

#### Servizi Esterni (Gratuiti dove possibile):
- **Notifiche Push**: OneSignal (gratuito fino a 10k utenti) o Firebase Cloud Messaging
- **Email**: Resend (gratuito 3k email/mese) o SendGrid (gratuito 100 email/giorno)
- **File Storage**: Supabase Storage (gratuito 1GB) o Cloudinary (gratuito 25GB)
- **Mappe/Geolocalizzazione**: Leaflet (gratuito) o Google Maps API (gratuito limitato)
- **Analytics**: Google Analytics (gratuito)

#### Deploy e Hosting:
- **Railway** (tutto incluso - gestito)
  - Hosting + Database insieme
  - Zero configurazione tecnica
  - 24/7 attivo
  - Scalabile automaticamente
  - Costo: €0 iniziale, ~€5-10/mese quando serve

#### Testing:
- **Jest** + **React Testing Library** (unit test)
- **Playwright** (E2E test)

**Motivazione Stack:**
- ✅ Best Practice 2025: Next.js è lo standard moderno
- ✅ Funzionalità complete: Copre tutte le funzionalità richieste
- ✅ SEO: SSR/SSG per professionisti trovabili
- ✅ Responsive/PWA: Supporto nativo
- ✅ Preparato Mobile: React → React Native
- ✅ Zero Configurazione: Railway gestisce tutto
- ✅ Costo Minimale: €0 iniziale, ~€5-10/mese quando scala
- ✅ Scalabile: Database e hosting crescono automaticamente
- ✅ 24/7: Servizi gestiti sempre attivi

**Motivazione**: Completo, moderno, scalabile, perfetto per portale professionale vendibile.

### Architettura:

**Architettura basata su Next.js 14 App Router - Best Practice 2025**

#### Struttura Cartelle (Next.js App Router):
```
src/
├── app/                          # Routing e pagine (App Router)
│   ├── (auth)/                   # Route group per autenticazione
│   │   ├── login/
│   │   ├── register/
│   │   └── layout.tsx
│   ├── (public)/                 # Route group pubblico
│   │   ├── page.tsx              # Homepage
│   │   ├── professionisti/       # Lista professionisti
│   │   │   ├── [id]/             # Dettaglio professionista
│   │   │   └── page.tsx
│   │   ├── cerca/                # Ricerca avanzata
│   │   └── layout.tsx
│   ├── (dashboard)/               # Area riservata
│   │   ├── dashboard/            # Dashboard utente
│   │   ├── profilo/              # Gestione profilo
│   │   ├── prenotazioni/        # Gestione prenotazioni
│   │   ├── certificazione/       # Richiesta certificazione
│   │   ├── lavoro/               # Ricerca lavoro
│   │   └── layout.tsx
│   ├── api/                      # API Routes (backend)
│   │   ├── auth/                 # Autenticazione
│   │   ├── professionisti/       # API professionisti
│   │   ├── prenotazioni/         # API prenotazioni
│   │   ├── recensioni/           # API recensioni
│   │   ├── certificazioni/       # API certificazioni
│   │   └── lavoro/               # API ricerca lavoro
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Stili globali
├── components/                    # Componenti riutilizzabili
│   ├── ui/                       # Componenti UI base (shadcn/ui)
│   ├── professionisti/          # Componenti specifici professionisti
│   ├── prenotazioni/             # Componenti prenotazioni
│   ├── recensioni/               # Componenti recensioni
│   ├── ricerca/                  # Componenti ricerca
│   ├── layout/                   # Componenti layout (Header, Footer)
│   └── forms/                    # Form riutilizzabili
├── lib/                          # Utilities e helpers
│   ├── prisma.ts                 # Client Prisma
│   ├── auth.ts                   # Configurazione NextAuth
│   ├── utils.ts                  # Funzioni utility
│   ├── validations.ts            # Schema Zod
│   └── constants.ts              # Costanti
├── hooks/                        # Custom React hooks
│   ├── use-geolocation.ts
│   ├── use-professionisti.ts
│   └── use-prenotazioni.ts
├── types/                        # TypeScript types
│   ├── database.ts               # Types da Prisma
│   └── api.ts                    # Types API
├── prisma/                       # Database schema e migrazioni
│   ├── schema.prisma
│   └── migrations/
└── public/                       # File statici
    ├── images/
    └── icons/
```

#### Principi Architetturali:
- **App Router**: Next.js 14 App Router per routing moderno
- **Server Components**: Componenti server per performance e SEO
- **Client Components**: Solo quando serve interattività
- **Colocation**: Codice correlato vicino (componenti, types, utils insieme)
- **Separation of Concerns**: Separazione chiara tra UI, logica, dati
- **Type Safety**: TypeScript ovunque
- **Modularità**: Componenti piccoli e riutilizzabili

#### Pattern di Design:
- **Server Actions**: Per mutazioni database (Next.js 14)
- **API Routes**: Per endpoint complessi o integrazioni esterne
- **Middleware**: Per autenticazione e routing protetto
- **Layouts**: Layout condivisi per gruppi di route
- **Loading/Error States**: Gestione stati con Next.js built-in

**Requisiti Architetturali:**
- ✅ Responsive Design: Layout adattivi con Tailwind CSS
- ✅ Preparazione Mobile App: Struttura modulare convertibile in React Native
- ✅ Sviluppo su PC: Testabile localmente, funzionante su tutti i dispositivi
- ✅ Scalabile: Struttura che cresce con nuove funzionalità
- ✅ Manutenibile: Codice organizzato e facile da trovare

---

## 🗄️ SCHEMA DATABASE

**Schema Prisma per PostgreSQL - Copre tutte le funzionalità**

### Tabelle Principali:

#### 1. User (Account Base Unico)
```prisma
model User {
  id            String   @id @default(cuid())
  email         String   @unique
  name          String?
  password      String?  // Null se social login
  image         String?
  emailVerified DateTime?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  // Relazioni
  account       Account[]
  session       Session[]
  profile       ProfessionalProfile?
  certification Certification?
  bookings      Booking[]      // Prenotazioni effettuate
  reviews        Review[]       // Recensioni lasciate
  jobApplications JobApplication[] // Candidature inviate
  jobPostings    JobPosting[]    // Annunci pubblicati (se certificato)
}
```

#### 2. Account (NextAuth - Social Login)
```prisma
model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}
```

#### 3. Session (NextAuth)
```prisma
model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

#### 4. VerificationToken (NextAuth)
```prisma
model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}
```

#### 5. Certification (Certificazione Professionisti)
```prisma
model Certification {
  id                String   @id @default(cuid())
  userId            String   @unique
  antiCounterfeitId String?  @unique // ID anticontraffazione (assegnato dopo approvazione)
  status            String   @default("PENDING") // PENDING, APPROVED, REJECTED
  documents         Json?    // Documenti caricati (array di URL)
  submittedAt       DateTime @default(now())
  reviewedAt        DateTime?
  reviewedBy        String?  // Admin che ha revisionato
  rejectionReason   String?  // Motivo rifiuto se REJECTED
  
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  profile ProfessionalProfile?
  
  @@index([status])
  @@index([antiCounterfeitId])
}
```

#### 6. ProfessionalProfile (Profilo Pubblico Professionista)
```prisma
model ProfessionalProfile {
  id              String   @id @default(cuid())
  userId          String   @unique
  certificationId String   @unique
  isPublic        Boolean  @default(false) // Attivo solo se certificato
  bio             String?  @db.Text
  phone           String?
  website         String?
  
  // Geolocalizzazione
  address         String?
  city            String?
  province        String?
  postalCode      String?
  country         String   @default("IT")
  latitude        Float?
  longitude       Float?
  
  // Orari e disponibilità
  availability    Availability?
  
  // Portfolio e media
  portfolio       PortfolioItem[]
  
  // Specializzazioni
  specializations Specialization[]
  
  // Statistiche
  viewCount       Int      @default(0)
  bookingCount    Int      @default(0)
  averageRating   Float?   @default(0)
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  user         User          @relation(fields: [userId], references: [id], onDelete: Cascade)
  certification Certification @relation(fields: [certificationId], references: [id], onDelete: Cascade)
  bookings     Booking[]     // Prenotazioni ricevute
  reviews      Review[]      // Recensioni ricevute
  
  @@index([isPublic])
  @@index([city, province])
  @@index([latitude, longitude]) // Per ricerche geografiche
}
```

#### 7. Specialization (Specializzazioni Professionista)
```prisma
model Specialization {
  id        String   @id @default(cuid())
  profileId String
  name      String   // microblading, tricopigmentazione, paramedicale, ecc.
  level     String?  // base, avanzato, master
  
  profile ProfessionalProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  
  @@index([profileId])
}
```

#### 8. PortfolioItem (Galleria Lavori)
```prisma
model PortfolioItem {
  id          String   @id @default(cuid())
  profileId   String
  title       String?
  description String?  @db.Text
  imageUrl    String
  beforeAfter Boolean  @default(false) // Se è prima/dopo
  category    String?  // Tipo di lavoro
  createdAt   DateTime @default(now())
  
  profile ProfessionalProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  
  @@index([profileId])
}
```

#### 9. Availability (Disponibilità Professionista)
```prisma
model Availability {
  id        String   @id @default(cuid())
  profileId String   @unique
  monday    Json?    // {start: "09:00", end: "18:00", available: true}
  tuesday   Json?
  wednesday Json?
  thursday  Json?
  friday    Json?
  saturday  Json?
  sunday    Json?
  
  profile ProfessionalProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
}
```

#### 10. Booking (Prenotazioni)
```prisma
model Booking {
  id            String   @id @default(cuid())
  userId        String   // Cliente che prenota
  profileId     String   // Professionista
  date          DateTime
  time          String   // "09:00"
  duration      Int      @default(60) // Minuti
  service       String?  // Tipo servizio
  notes         String?  @db.Text
  status        String   @default("PENDING") // PENDING, CONFIRMED, CANCELLED, COMPLETED
  cancelledAt   DateTime?
  cancelledBy  String?  // userId o "system"
  cancellationReason String? @db.Text
  
  // Notifiche
  reminderSent Boolean  @default(false)
  confirmedAt  DateTime?
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  user    User              @relation(fields: [userId], references: [id], onDelete: Cascade)
  profile ProfessionalProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  review  Review?
  
  @@index([userId])
  @@index([profileId])
  @@index([date, status])
}
```

#### 11. Review (Recensioni)
```prisma
model Review {
  id            String   @id @default(cuid())
  userId        String   // Cliente che recensisce
  profileId     String   // Professionista recensito
  bookingId     String   @unique // Solo recensioni da prenotazioni verificate
  
  // Valutazioni
  ratingOverall    Int     // 1-5
  ratingQuality    Int?    // 1-5
  ratingProfessionalism Int? // 1-5
  ratingResult     Int?    // 1-5
  ratingEnvironment Int?  // 1-5
  
  comment      String?  @db.Text
  isVerified   Boolean  @default(true) // Sempre true (solo da prenotazioni)
  
  // Moderazione
  isPublished  Boolean  @default(true)
  moderatedAt DateTime?
  moderatedBy String?
  
  // Risposta professionista
  response     String?  @db.Text
  respondedAt  DateTime?
  
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  
  user    User              @relation(fields: [userId], references: [id], onDelete: Cascade)
  profile ProfessionalProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  booking Booking           @relation(fields: [bookingId], references: [id], onDelete: Cascade)
  
  @@index([profileId])
  @@index([userId])
  @@index([isPublished])
}
```

#### 12. JobPosting (Annunci Lavoro)
```prisma
model JobPosting {
  id            String   @id @default(cuid())
  postedBy      String   // UserId (deve essere certificato)
  title         String
  description   String   @db.Text
  type          String   // full-time, part-time, collaborazione, spazio
  location      String?
  city          String?
  province      String?
  requirements  String?  @db.Text
  salary        String?  // Range o "da concordare"
  isActive      Boolean  @default(true)
  
  // Matching
  requiredSkills String[] // Array di skill richieste
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  expiresAt    DateTime?
  
  postedByUser User            @relation(fields: [postedBy], references: [id], onDelete: Cascade)
  applications JobApplication[]
  
  @@index([isActive])
  @@index([city, province])
  @@index([postedBy])
}
```

#### 13. JobApplication (Candidature)
```prisma
model JobApplication {
  id          String   @id @default(cuid())
  userId      String   // Candidato
  jobPostingId String
  coverLetter String?  @db.Text
  status      String   @default("PENDING") // PENDING, REVIEWED, ACCEPTED, REJECTED
  reviewedAt  DateTime?
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  user      User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  jobPosting JobPosting @relation(fields: [jobPostingId], references: [id], onDelete: Cascade)
  
  @@unique([userId, jobPostingId]) // Un utente può candidarsi una volta per annuncio
  @@index([userId])
  @@index([jobPostingId])
  @@index([status])
}
```

### Relazioni Chiave:
- **User → ProfessionalProfile**: 1:1 (solo se certificato)
- **User → Certification**: 1:1 (richiesta certificazione)
- **Certification → ProfessionalProfile**: 1:1 (profilo attivato dopo certificazione)
- **User → Booking**: 1:N (prenotazioni effettuate)
- **ProfessionalProfile → Booking**: 1:N (prenotazioni ricevute)
- **Booking → Review**: 1:1 (una recensione per prenotazione)
- **User → JobPosting**: 1:N (annunci pubblicati)
- **User → JobApplication**: 1:N (candidature inviate)

### Indici per Performance:
- Geolocalizzazione: `latitude`, `longitude` su ProfessionalProfile
- Ricerche: `city`, `province`, `isPublic`
- Prenotazioni: `date`, `status`
- Recensioni: `profileId`, `isPublished`

### Convenzioni di Codice:
**DA DEFINIRE** - Sarà compilato quando iniziamo il progetto

### Struttura del Codice:
**DA DEFINIRE** - Sarà compilato quando iniziamo il progetto

### Dipendenze tra Feature/Componenti:
**DA DEFINIRE** - Cosa dipende da cosa

| Feature/Componente | Dipende da | Blocca | Note |
|-------------------|------------|--------|------|
| - | - | - | - |

### API/Contratti:
**DA DEFINIRE** - Interfacce tra componenti, API esterne, contratti

#### API Interne:
- **DA DEFINIRE**

#### API Esterne:
- **DA DEFINIRE**

#### Contratti/Interfacce:
- **DA DEFINIRE**

### Ambiente di Sviluppo:
**DA DEFINIRE** - Setup, strumenti, configurazione

#### Strumenti Richiesti:
- **DA DEFINIRE**

#### Configurazione:
- **DA DEFINIRE**

#### Variabili d'Ambiente:
- **DA DEFINIRE**

### Git Workflow:
**DA DEFINIRE** - Strategia di branching, commit, release

#### Branch Strategy:
- **DA DEFINIRE**

#### Commit Convention:
- **DA DEFINIRE**

#### Release Process:
- **DA DEFINIRE**

### Code Review Process:
**DA DEFINIRE** - Processo di review, checklist, approvazioni

- **DA DEFINIRE**

### Deployment Strategy:
**Processo: Da codice a portale online funzionante**

#### Processo Completo:
1. **Sviluppo**: Scriviamo il codice (frontend + backend + database)
2. **Test**: Verifichiamo che tutto funzioni
3. **Build**: Prepariamo il codice per la produzione
4. **Deploy**: Carichiamo il codice su un server/hosting
5. **Dominio**: Colleghiamo un nome dominio (es. dermoagency.it)
6. **Risultato**: Portale accessibile da PC, tablet, smartphone

#### Ambienti:
- **Sviluppo**: Locale (sul tuo computer durante lo sviluppo)
- **Produzione**: Server online (dove il portale sarà accessibile a tutti)

#### Hosting/Server:
- **DA DEFINIRE** - Sceglieremo insieme (es. Vercel, Netlify, AWS, DigitalOcean, ecc.)

#### Dominio:
- **DA DEFINIRE** - Nome dominio per il portale

#### CI/CD:
- **DA DEFINIRE** - Automatizzazione deploy (opzionale ma utile)

#### Processo di Deploy:
- **DA DEFINIRE** - Procedura dettagliata per pubblicare il portale

**Nota importante**: Ti guiderò passo passo in tutto il processo, dalla scrittura del codice al portale online funzionante.

### Testing Strategy (Dettagliato):
**DA DEFINIRE** - Strategia di test dettagliata

#### Unit Tests:
- **DA DEFINIRE**

#### Integration Tests:
- **DA DEFINIRE**

#### E2E Tests:
- **DA DEFINIRE**

#### Test Coverage:
- **DA DEFINIRE**

---

## 📋 DECISIONI IMPORTANTI

**Log delle decisioni prese durante lo sviluppo**

| Data | Decisione | Motivazione | Alternativa Considerata |
|------|-----------|-------------|-------------------------|
| 27/11/2025 | Struttura documentazione: WORKING_RULES.md + PROJECT_STATE.md | Separazione tra regole stabili e stato dinamico per efficienza | File unico PROJECT_MASTER.md |
| 27/11/2025 | Spostamento documentazione in cartella docs/ | Organizzazione migliore, scalabile per futuri documenti aggiuntivi | Mantenere file nella root |
| 27/11/2025 | Nessun MVP - Prodotto completo fin dall'inizio | Prodotto deve essere vendibile e completo, non una versione base da migliorare | Approccio MVP incrementale |

---

## 📚 APPRENDIMENTI

**Cosa abbiamo imparato durante lo sviluppo**

- (Sarà compilato durante lo sviluppo)

---

## 🔧 PROBLEMI RISOLTI

**Problemi incontrati e soluzioni adottate**

- (Sarà compilato durante lo sviluppo)

---

## ❌ ERRORI E APPRENDIMENTI

**Errori che ho fatto, cosa ho imparato, e come evitarli in futuro**

| Data | Errore | Cosa ho imparato | Come evitarlo |
|------|--------|------------------|---------------|
| 27/11/2025 | Non ho pensato proattivamente a dove tracciare gli errori | Devo avere una visione completa di tutti gli aspetti necessari per lavorare, non solo reagire | Pensare sistematicamente a cosa mi serve: errori, pattern che funzionano, preferenze, contesto |
| 27/11/2025 | Ho perso tempo creando confusione su account/ruoli | Non ho analizzato il sito di riferimento (Eccellenze Italiane) prima di fare supposizioni. Ho creato complessità inutile invece di ragionare logicamente. Ho fatto domande invece di pensare. | 1) Analizzare sempre i riferimenti forniti PRIMA di fare supposizioni 2) Ragionare logicamente: se un utente può essere sia cliente che candidato, serve 1 account non 2 3) Pensare prima di chiedere - usare la logica 4) Non complicare: la soluzione semplice è spesso quella giusta |

**Note**: Questa sezione serve per tracciare i miei errori e apprendere da essi. Ogni errore documentato qui mi aiuta a non ripeterlo.

---

## ✅ PATTERN CHE FUNZIONANO

**Cose che ho fatto bene e perché - da ripetere**

| Data | Pattern/Azione | Perché ha funzionato | Quando usarlo |
|------|----------------|----------------------|---------------|
| - | - | - | - |

---

## 💡 PREFERENZE EMERSE

**Preferenze dell'utente che emergono durante il lavoro - da rispettare**

| Data | Preferenza | Contesto | Come applicarla |
|------|------------|----------|-----------------|
| - | - | - | - |

---

## ⚠️ RISCHI E MITIGAZIONI

**Rischi identificati e strategie per gestirli**

| Rischio | Probabilità | Impatto | Mitigazione | Stato |
|---------|-------------|---------|-------------|-------|
| - | - | - | - | - |

---

## 📌 ASSUNZIONI E VINCOLI

**Assunzioni di progetto e vincoli tecnici/business**

### Assunzioni:
- **DA DEFINIRE**

### Vincoli Tecnici:
- **DA DEFINIRE**

### Vincoli Business:
- **DA DEFINIRE**

### Vincoli Temporali:
- **DA DEFINIRE**

### Vincoli di Budget:
- **DA DEFINIRE**

---

## 📊 LOGGING E MONITORING

**Strategia per tracciare errori, performance e comportamento dell'applicazione**

### Logging Strategy:
- **DA DEFINIRE** - Cosa loggare, livello di log, formato

### Monitoring:
- **DA DEFINIRE** - Strumenti, metriche, alert

### Error Tracking:
- **DA DEFINIRE** - Come tracciare e notificare errori

### Performance Monitoring:
- **Network Transfer Tracking**: Monitorare consumo network transfer database Neon
- **Query Performance**: Tracciare tempi di esecuzione query critiche
- **Threshold Alert**: Alert quando network transfer si avvicina ai limiti

### User Analytics:
- **DA DEFINIRE** - Tracciamento comportamento utente (se necessario)

---

## 🛡️ ERROR HANDLING STRATEGY

**Come gestire errori in modo consistente in tutta l'applicazione**

### Error Types:
- **DA DEFINIRE** - Tipi di errori da gestire

### Error Handling Pattern:
- **DA DEFINIRE** - Pattern da seguire per gestire errori

### User-Facing Errors:
- **DA DEFINIRE** - Come mostrare errori all'utente

### Error Recovery:
- **DA DEFINIRE** - Strategie di recovery

### Error Logging:
- **DA DEFINIRE** - Cosa loggare quando si verifica un errore

---

## 💾 BACKUP E DISASTER RECOVERY

**Strategia per backup e recupero in caso di problemi**

### Backup Strategy:
- **DA DEFINIRE** - Cosa fare backup, frequenza, retention

### Disaster Recovery Plan:
- **DA DEFINIRE** - Piano di recupero in caso di disastri

### Data Recovery:
- **DA DEFINIRE** - Come recuperare dati persi

### Rollback Strategy:
- **DA DEFINIRE** - Come tornare indietro a versioni precedenti

---

## 🔧 MAINTENANCE PLAN

**Piano di manutenzione e aggiornamenti**

### Maintenance Schedule:
- **DA DEFINIRE** - Quando e come fare manutenzione

### Update Strategy:
- **DA DEFINIRE** - Come gestire aggiornamenti di dipendenze

### Security Updates:
- **DA DEFINIRE** - Come gestire aggiornamenti di sicurezza

### Performance Optimization:
- **Network Transfer Minimizzato**: Paginazione obbligatoria per liste grandi, select specifici, filtri server-side (vedi WORKING_RULES.md sezione "Ottimizzazione Database")
- **Cache Intelligente**: Next.js `unstable_cache` per dati stabili (configurazioni, contatori globali)
- **Query Ottimizzate**: Solo campi necessari, nessuna query ridondante
- **Lazy Loading**: Componenti e dati caricati solo quando necessari

### Code Refactoring:
- **DA DEFINIRE** - Quando e come fare refactoring

---

## 🎯 PRIORITÀ E ROADMAP

### Priorità Attuali:
**DA DEFINIRE** - Sarà compilato quando iniziamo il progetto

### Milestone Dettagliate:
**DA DEFINIRE** - Fasi e milestone specifiche del progetto

| Milestone | Data Target | Obiettivi | Dipendenze | Stato |
|-----------|-------------|-----------|------------|-------|
| - | - | - | - | - |

### Roadmap:
**DA DEFINIRE** - Piano di sviluppo completo

#### Fase 1:
- **DA DEFINIRE**

#### Fase 2:
- **DA DEFINIRE**

#### Fase 3:
- **DA DEFINIRE**

---

## 📦 SISTEMA DI VERSIONING

**Versionamento del progetto usando Semantic Versioning (SemVer)**

### Formato Versione:
- **MAJOR.MINOR.PATCH** (es. 1.2.3)
- **MAJOR**: Cambiamenti incompatibili (breaking changes)
- **MINOR**: Nuove funzionalità compatibili con versioni precedenti
- **PATCH**: Bug fix e correzioni minori

### Dove Aggiornare Versione:
- `package.json` → campo `version`
- `docs/PROJECT_STATE.md` → campo `VERSIONE` in fondo al file
- Tag Git (opzionale, per release importanti)

### Storia Versioni:
| Versione | Data | Descrizione |
|----------|------|-------------|
| 0.1.0 | 27/11/2025 | Setup iniziale progetto, design base |
| 0.2.0 | 28/11/2025 | Autenticazione completa, dashboard, homepage, regole network transfer |

### Quando Incrementare:
- **PATCH (0.1.0 → 0.1.1)**: Bug fix, correzioni minori
- **MINOR (0.1.0 → 0.2.0)**: Nuove funzionalità, miglioramenti significativi
- **MAJOR (0.1.0 → 1.0.0)**: Breaking changes, refactoring architetturale importante

---

## 📦 SISTEMA DI VERSIONING

**Versionamento del progetto usando Semantic Versioning (SemVer)**

### Formato Versione:
- **MAJOR.MINOR.PATCH** (es. 1.2.3)
- **MAJOR**: Cambiamenti incompatibili (breaking changes)
- **MINOR**: Nuove funzionalità compatibili con versioni precedenti
- **PATCH**: Bug fix e correzioni minori

### Dove Aggiornare Versione:
- `package.json` → campo `version`
- `docs/PROJECT_STATE.md` → campo `VERSIONE` in fondo al file
- Tag Git (opzionale, per release importanti)

### Storia Versioni:
| Versione | Data | Descrizione |
|----------|------|-------------|
| 0.1.0 | 27/11/2025 | Setup iniziale progetto, design base |
| 0.2.0 | 28/11/2025 | Autenticazione completa, dashboard, homepage, regole network transfer |

### Quando Incrementare:
- **PATCH (0.1.0 → 0.1.1)**: Bug fix, correzioni minori
- **MINOR (0.1.0 → 0.2.0)**: Nuove funzionalità, miglioramenti significativi
- **MAJOR (0.1.0 → 1.0.0)**: Breaking changes, refactoring architetturale importante

### Convenzione Commit:
- Messaggi commit iniziano con `v{VERSIONE}:` per release (es. `v0.2.0: ...`)
- Commit normali senza prefisso versione per modifiche intermedie

---

## 🔄 STATO LAVORO CORRENTE

**Cosa sto facendo ora, cosa è in progress, cosa è bloccato**

### In Progress:
- (Nessun lavoro in corso)

### Bloccato/In Attesa:
- (Nessun blocco)

### Note Temporanee:
- Homepage e dashboard ottimizzate per UX orientata all'utente (best practice 2025)
- Design system coerente con palette bordeaux/gold implementato
- Autenticazione completa e funzionante

---

## 📊 STATO PROGRESSI

**Tracciamento visibile del lavoro completato, in corso e da fare**

### Lavoro Completato:
| Data | Lavoro | Descrizione | Tempo Stimato |
|------|--------|-------------|---------------|
| 27/11/2025 | Setup documentazione | Creazione struttura documentazione completa (WORKING_RULES.md, PROJECT_STATE.md) | - |
| 27/11/2025 | Definizione visione | Visione progetto, obiettivi, utenti target definiti | - |
| 27/11/2025 | Definizione funzionalità | 7 funzionalità principali identificate e documentate | - |
| 27/11/2025 | Scelta stack tecnologico | Stack Next.js + Prisma + PostgreSQL selezionato e documentato | - |
| 27/11/2025 | Definizione architettura | Struttura cartelle e organizzazione codice definita | - |
| 27/11/2025 | Definizione schema database | Schema Prisma completo con 13 tabelle principali, relazioni e indici | - |
| 27/11/2025 | Definizione casi d'uso | 21 casi d'uso dettagliati per tutte le funzionalità principali | - |
| 27/11/2025 | Setup progetto Next.js | Progetto Next.js 14 configurato con TypeScript, Tailwind, Prisma, struttura cartelle base | - |
| 27/11/2025 | Design System | Sistema di design implementato: palette colori (bordeaux, gold/amber), componenti UI (Button, Card, Badge), layout responsive | - |
| 27/11/2025 | Autenticazione | Sistema autenticazione completo: NextAuth.js con Credentials, Google, Facebook, pagine login/registrazione, API routes, middleware protezione route | - |
| 27/11/2025 | Homepage | Homepage orientata all'utente: hero personalizzato, CTA evidenziate, social proof, features orientate al valore, sezione professionisti integrata | - |
| 27/11/2025 | Dashboard | Dashboard differenziata per utenti non certificati e certificati: welcome personalizzato, notifiche, attività recenti, quick actions, onboarding per nuovi utenti | - |
| 27/11/2025 | Test User | Script seeding per creazione utente di test (test@dermoagency.it) | - |
| 27/11/2025 | Routing & Redirect | Sistema routing: redirect automatico homepage→dashboard se loggato, protezione route dashboard | - |

### In Corso:
- (Nessun lavoro in corso)

### Da Fare:
- [x] Definizione schema database
- [x] Definizione casi d'uso dettagliati
- [x] Setup progetto Next.js
- [x] Implementazione autenticazione
- [x] Design system e componenti UI base
- [x] Homepage orientata all'utente
- [x] Dashboard differenziata (non certificati/certificati)
- [ ] Implementazione ricerca professionisti
- [ ] Implementazione sistema prenotazioni
- [ ] Implementazione sistema recensioni
- [ ] Implementazione processo certificazione
- [ ] Implementazione ricerca lavoro
- [ ] Testing
- [ ] Deploy

### Percentuale Completamento:
- **Fase Pianificazione**: ~95% (visione, funzionalità, stack, architettura, database, casi d'uso definiti)
- **Fase Sviluppo**: ~25% (setup progetto, autenticazione, design system, homepage, dashboard base)
- **Fase Testing**: 0%
- **Fase Deploy**: 0%

---

## 👔 PER IL CLIENTE

**Spiegazioni non tecniche per comprendere il progetto e i progressi**

### Cosa Stiamo Costruendo:
Stiamo creando un portale web professionale per il settore della dermopigmentazione, simile al sito Eccellenze Italiane ma specializzato per questo settore.

**In parole semplici:**
- Un sito web dove professionisti di dermopigmentazione possono essere certificati e trovati
- I clienti possono cercare professionisti certificati nella loro zona
- Sistema di prenotazioni online
- Recensioni e valutazioni
- Ricerca lavoro per professionisti

### Funzionalità Principali (Spiegate Semplicemente):

1. **Certificazione Professionisti**
   - I professionisti si registrano e inviano documenti
   - Il portale verifica e certifica i professionisti qualificati
   - Ogni professionista certificato riceve un ID univoco verificabile

2. **Ricerca Professionisti**
   - I clienti cercano professionisti per zona (usando la posizione del telefono)
   - Filtri per specializzazione, valutazioni, disponibilità
   - Visualizzazione su mappa

3. **Prenotazioni Online**
   - I clienti prenotano appuntamenti direttamente online
   - Calendario disponibilità professionista
   - Conferme e reminder automatici

4. **Recensioni**
   - Solo clienti che hanno prenotato possono recensire
   - Valutazioni su qualità, professionalità, risultato

5. **Ricerca Lavoro**
   - Professionisti cercano offerte di lavoro/spazi
   - Aziende pubblicano annunci
   - Sistema di matching automatico

### Stato Attuale del Progetto:

**✅ Completato:**
- Pianificazione completa del progetto
- Definizione di tutte le funzionalità
- Scelta tecnologie moderne e professionali
- Architettura del sistema definita
- Sistema di autenticazione completo (login, registrazione, social login)
- Design system e componenti UI base
- Homepage professionale orientata all'utente
- Dashboard personalizzata per utenti non certificati e certificati
- Sistema di routing e protezione route

**🔄 In Corso:**
- (Nessun lavoro in corso al momento)

**📋 Prossimi Passi:**
- Implementazione ricerca professionisti con geolocalizzazione
- Sistema prenotazioni online
- Sistema recensioni verificate
- Processo certificazione professionisti
- Ricerca lavoro e annunci

### Giustificazione del Lavoro:

**Perché questa pianificazione è importante:**
- Evita errori costosi durante lo sviluppo
- Assicura che il prodotto finale sia completo e professionale
- Permette di stimare tempi e costi realistici
- Garantisce che tutte le funzionalità siano pensate prima di iniziare a scrivere codice

**Valore del lavoro fatto finora:**
- Progetto completamente pianificato e documentato
- Base solida per sviluppo rapido ed efficiente

**Nota per Report Cliente:**
- Mantenere informazioni concise, non super dettagliate
- NO dettagli tecnologici inutili (stack, framework, librerie)
- Focus: cosa stiamo facendo nel breve periodo
- Spiegazioni semplici e comprensibili

---

## 📝 STORIA MODIFICHE

**Traccia delle modifiche significative a questo file**

| Data | Modifica | Motivo |
|------|----------|--------|
| 27/11/2025 | Creazione file | Setup struttura documentazione ottimale |

---

**ULTIMO AGGIORNAMENTO**: 28/11/2025
**VERSIONE**: 0.2.0

