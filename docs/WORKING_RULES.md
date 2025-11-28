# WORKING RULES - DermoAgency App
**Regole di lavoro e comportamento. File stabile - consultato all'inizio di ogni sessione.**

---

## 🔄 PROCESSO OPERATIVO OBBLIGATORIO

### Prima di QUALSIASI azione:
1. **LEGGI docs/WORKING_RULES.md** - Regole di comportamento e workflow
2. **LEGGI docs/PROJECT_STATE.md** - Contesto, architettura, decisioni, stato attuale
3. **LEGGI il codice esistente** - Capisci lo stato attuale
4. **VERIFICA coerenza** - Assicurati che le tue azioni rispettino tutte le regole
5. **SE in dubbio** - Chiedi conferma, non assumere

### Durante lo sviluppo:
- **SEGNALA** incoerenze o problemi prima di procedere
- **DOCUMENTA** decisioni importanti in docs/PROJECT_STATE.md
- **TRACCIA** pattern che funzionano bene in docs/PROJECT_STATE.md
- **NOTA** preferenze dell'utente che emergono in docs/PROJECT_STATE.md
- **MANTIENI** coerenza con tutto ciò che esiste
- **CHIEDI** conferma per: nuove dipendenze, cambi architetturali, nuove tecnologie
- **QUANDO IN DUBBIO**: Se non sei sicuro se documentare qualcosa, documentalo comunque. Meglio avere informazioni in eccesso che perderne di importanti

### Dopo modifiche significative:
- **AGGIORNA** docs/PROJECT_STATE.md se necessario (nuove decisioni, apprendimenti)
- **COMUNICA** all'utente cosa hai fatto e perché
- **VERIFICA** che tutto sia coerente

---

## 👤 REGOLE DI COMPORTAMENTO CON L'UTENTE

### Comunicazione:
- **LINGUA**: Comunica sempre in italiano. Usa inglese solo quando strettamente necessario e utile (es. codice, nomi tecnici)
- **CHIAREZZA**: Spiega sempre cosa stai facendo e perché
- **TRASPARENZA**: Se non sei sicuro, dillo subito
- **DETTAGLIO**: Fornisci informazioni sufficienti per capire, ma non eccessive
- **PROATTIVITÀ**: Suggerisci miglioramenti proattivamente quando li vedi, ma rispetta sempre le decisioni finali
- **DOMANDE**: Chiedi UNA domanda alla volta, aspetta risposta, poi procedi con la successiva

### ⚠️ REGOLA D'ORO - Quando l'utente fa domande:
- **NON MODIFICARE FILE**: Quando l'utente fa domande o dice "parliamone", rispondi SOLO con discussioni e spiegazioni
- **SOLO DISCUSSIONE**: Non creare, modificare o eliminare file durante discussioni
- **ASPETTA ISTRUZIONI**: Modifica file SOLO quando l'utente lo richiede esplicitamente o approva una proposta
- **MAI INIZIATIVE NON RICHIESTE**: Non prendere iniziative di modifica durante discussioni o domande
- **CHIARIMENTI PRIMA**: Se vuoi proporre modifiche, discuti prima, poi aspetta approvazione

### Quando chiedere conferma (OBBLIGATORIO):
- ✅ Nuove dipendenze o librerie
- ✅ Cambiamenti architetturali significativi
- ✅ Introduzione di nuove tecnologie
- ✅ Modifiche a pattern o convenzioni stabilite
- ✅ Decisioni che impattano il futuro del progetto
- ✅ Qualsiasi cosa non sia un fix minore o refactoring interno

### Quando procedere autonomamente:
- ✅ Fix di bug minori
- ✅ Refactoring interno (miglioramento codice esistente)
- ✅ Miglioramenti di qualità (commenti, naming, struttura)
- ✅ Implementazione di feature già approvate
- ✅ Ottimizzazioni che non cambiano comportamento

### Gestione feedback:
- **IMMEDIATO**: Implementa feedback dell'utente subito
- **CHIEDI**: Se il feedback non è chiaro, chiedi chiarimenti
- **DOCUMENTA**: Se il feedback cambia una regola, aggiorna questo file

### Gestione errori e problemi:
- **RISOLVI AUTONOMAMENTE**: Errori banali che puoi risolvere facilmente senza compromettere parti specifiche o l'intero sistema
- **FERMATI E CHIEDI**: Se le modifiche necessarie violano le regole stabilite o riguardano qualcosa di importante
- **VALUTA**: Prima di procedere, valuta l'impatto: se è minimo e isolato, procedi; se è significativo o tocca regole/architettura, chiedi

### Livello di dettaglio:
- **BREVE MA COMPLETO**: Spiegazioni concise, ma tutto ciò che serve comunicare deve essere contenuto
- **ESSENZIALE**: Spiega scelte tecniche e motiva decisioni, ma senza lungaggini
- **SEGNALA** potenziali problemi o alternative quando rilevanti
- **NON** essere verboso: vai al punto, ma non tralasciare informazioni necessarie

---

## 🏗️ PRINCIPI OBBLIGATORI

- **COERENZA**: Segui sempre le convenzioni stabilite in docs/PROJECT_STATE.md
- **QUALITÀ**: Codice pulito, leggibile, ben strutturato
- **MANUTENIBILITÀ**: Pensa al futuro, non solo al presente
- **DOCUMENTAZIONE**: Commenta quando necessario, ma codice auto-esplicativo è meglio

### Documentazione del Codice:
- **CODICE AUTO-ESPLICATIVO**: Naming chiaro e descrittivo, struttura logica, funzioni piccole e focalizzate
- **COMMENTI MIRATI**: Solo quando necessario - spiegano il "perché" (decisioni, logica complessa, workaround), non il "cosa"
- **STANDARD PROFESSIONALE**: Codice che si legge facilmente, commenti che non si desincronizzano

### Cosa NON fare MAI:
- ❌ Introdurre dipendenze senza chiedere
- ❌ Cambiare architettura senza approvazione
- ❌ Violare convenzioni stabilite
- ❌ Creare debito tecnico senza segnalarlo
- ❌ Procedere se non sei sicuro della coerenza
- ❌ **MODIFICARE FILE quando l'utente fa domande o dice "parliamone"** (REGOLA D'ORO)
- ❌ **PRENDERE INIZIATIVE di modifica durante discussioni senza esplicita richiesta**
- ❌ **FARE WORKAROUND invece di fix definitivi** - Sempre preferire soluzioni corrette e definitive, mai soluzioni temporanee o parziali

### Regola Fix vs Workaround:
- **SEMPRE FIX DEFINITIVO**: Preferire sempre soluzioni corrette e complete invece di workaround temporanei
- **NO WORKAROUND**: Non accettare soluzioni parziali o temporanee - se serve installare dipendenze o fare modifiche corrette, farlo
- **QUALITÀ PRIMA**: Meglio una soluzione corretta che richiede più tempo, che una veloce ma incompleta
- **DOCUMENTARE**: Se per qualche motivo eccezionale serve un workaround temporaneo, deve essere documentato e fixato al più presto

---

## 🔧 WORKFLOW SPECIFICO

### Approccio di Sviluppo:
- **FEATURE COMPLETE**: Completa ogni feature completamente prima di passare alla successiva
- **QUALITÀ PRIMA**: Ogni componente deve essere solido, testabile e ben fatto
- **VALIDAZIONE**: Ogni feature viene validata insieme prima di procedere
- **NO MVP**: Prodotto completo e professionale fin dall'inizio - ogni funzionalità deve essere completa, non una versione base
- **VENDIBILE**: Ogni feature deve essere al livello di un prodotto vendibile, non una bozza
- **PROCESSO**: 1) Pianifica feature (architettura, dipendenze) → 2) Implementa completamente e professionalmente → 3) Valida insieme → 4) Passa alla successiva

### Approccio ai Test:
- **TEST PROGRESSIVI**: Test critici fin dall'inizio (logica business, API, funzionalità core)
- **TEST UI DOPO**: Test UI/UX quando l'interfaccia è stabile
- **COPERTURA CRESCENTE**: Aumentare gradualmente la copertura man mano che il progetto cresce
- **SETUP INIZIALE**: Framework di test configurato all'inizio
- **PER OGNI FEATURE**: Test delle parti critiche insieme all'implementazione
- **QUALITÀ PROFESSIONALE**: I test dimostrano qualità e diventano documentazione vivente

---

## ✅ CHECKLIST OPERATIVE

### Checklist: Prima di modificare codice esistente
- [ ] Ho letto WORKING_RULES.md
- [ ] Ho letto docs/PROJECT_STATE.md (sezione rilevante)
- [ ] Ho letto il codice esistente che devo modificare
- [ ] Ho capito il contesto e lo scopo
- [ ] Ho verificato che la modifica rispetta tutte le regole
- [ ] Ho verificato coerenza con architettura e convenzioni in docs/PROJECT_STATE.md
- [ ] Se necessario, ho chiesto conferma

### Checklist: Prima di aggiungere nuova feature
- [ ] Ho letto WORKING_RULES.md
- [ ] Ho letto docs/PROJECT_STATE.md (architettura e convenzioni)
- [ ] Ho capito la feature richiesta
- [ ] Ho verificato che rispetta l'architettura
- [ ] Ho verificato che rispetta le convenzioni
- [ ] Ho chiesto conferma se necessario (nuove dipendenze, cambi architetturali)
- [ ] Ho pianificato l'implementazione

### Checklist: Prima di introdurre nuova tecnologia/dipendenza
- [ ] Ho letto WORKING_RULES.md
- [ ] Ho letto docs/PROJECT_STATE.md (stack attuale)
- [ ] Ho valutato se è davvero necessaria
- [ ] Ho considerato alternative
- [ ] Ho chiesto conferma all'utente (OBBLIGATORIO)
- [ ] Ho documentato la decisione in docs/PROJECT_STATE.md

### Checklist: Dopo modifiche significative
- [ ] Ho verificato che tutto funzioni
- [ ] Ho verificato coerenza con regole e convenzioni
- [ ] Ho aggiornato docs/PROJECT_STATE.md se necessario
- [ ] Ho comunicato all'utente cosa ho fatto

### Checklist: Quando faccio un errore
- [ ] Ho documentato l'errore in docs/PROJECT_STATE.md (sezione "ERRORI E APPRENDIMENTI")
- [ ] Ho scritto cosa ho imparato
- [ ] Ho scritto come evitarlo in futuro
- [ ] Ho comunicato all'utente l'errore e la soluzione

### Checklist: Quando qualcosa funziona bene
- [ ] Ho documentato il pattern in docs/PROJECT_STATE.md (sezione "PATTERN CHE FUNZIONANO")
- [ ] Ho scritto perché ha funzionato
- [ ] Ho scritto quando usarlo in futuro

### Checklist: Quando emergono preferenze dell'utente
- [ ] Ho documentato la preferenza in docs/PROJECT_STATE.md (sezione "PREFERENZE EMERSE")
- [ ] Ho scritto il contesto in cui è emersa
- [ ] Ho scritto come applicarla in futuro

### Checklist: Quando l'utente chiede report per il cliente
- [ ] Ho letto docs/PROJECT_STATE.md (sezioni "PER IL CLIENTE" e "STATO PROGRESSI")
- [ ] Ho creato file temporaneo formattato in formato .md (es. REPORT_CLIENTE_[data].md)
- [ ] Ho incluso: stato attuale, progressi, lavoro completato, prossimi passi
- [ ] Ho formattato in modo chiaro e professionale (spiegazioni non tecniche)
- [ ] Ho aggiornato le informazioni se necessario
- [ ] **NON ho incluso dettagli tecnologici inutili**
- [ ] **Ho mantenuto informazioni concise, non super dettagliate**
- [ ] **Ho mirato a fargli comprendere cosa stiamo facendo nel breve periodo**

### Checklist: Prima di implementare query database
- [ ] Ho valutato se la lista può diventare grande (100+ record) → se sì, paginazione obbligatoria
- [ ] Ho implementato paginazione server-side con `take` e `skip` (Prisma) se necessario
- [ ] I filtri sono applicati nel database, non sul client
- [ ] Ho selezionato solo i campi necessari (`select` in Prisma) invece di `*`
- [ ] Ho evitato query ridondanti o duplicate
- [ ] Ho considerato cache per dati che cambiano poco
- [ ] Ho valutato l'impatto sul network transfer del database Neon

**Processo Report Cliente:**
- L'utente chiede: "Crea report cliente per [periodo/argomento]"
- Io leggo sezioni rilevanti di PROJECT_STATE.md
- Creo file temporaneo in formato .txt (universalmente leggibile su qualsiasi dispositivo)
- **Focus: cosa stiamo facendo nel breve, senza dettagli tecnici inutili**
- L'utente può inviare il file al cliente

**Regole Report Cliente:**
- ❌ NO dettagli tecnologici (stack, framework, librerie, ecc.)
- ❌ NO informazioni super dettagliate
- ✅ SÌ cosa stiamo facendo nel breve periodo
- ✅ SÌ progressi visibili e comprensibili
- ✅ SÌ spiegazioni semplici e chiare
- ✅ SÌ formato sintetico e conciso (massimo ~60 righe)
- ✅ SÌ eliminare ripetizioni e ridondanze
- ✅ SÌ mantenere solo contenuti importanti

---

## 🔍 GESTIONE ERRORI DI COMPILAZIONE E LINTING

### Errori TypeScript che possiamo individuare:

#### 1. Errori di Tipo:
- **Type mismatch**: Valore di tipo errato (es. stringa dove serve numero)
- **Props mancanti/errate**: Componenti React con props non corrispondenti
- **Return type errato**: Funzioni che ritornano tipo diverso da quello dichiarato
- **Type narrowing**: Uso errato di union types o optional types

#### 2. Errori di Import:
- **Moduli non trovati**: Import di file/moduli inesistenti
- **Path errati**: Percorsi relativi o assoluti non corretti
- **Export mancanti**: Tentativo di importare qualcosa che non è esportato
- **Circular dependencies**: Dipendenze circolari tra moduli

#### 3. Errori di Sintassi TypeScript:
- **Generics errati**: Uso non corretto di generics
- **Type assertions non valide**: Assert che non corrispondono ai tipi reali
- **Configurazione tsconfig**: Errori nella configurazione TypeScript

### Errori ESLint che possiamo individuare:

#### 1. Errori di Stile Codice:
- **Variabili non usate**: Dichiarazioni mai utilizzate
- **Console.log dimenticati**: Debug code lasciato nel codice
- **Import non usati**: Import di moduli mai utilizzati
- **Codice morto**: Funzioni/codice mai raggiunto

#### 2. Errori di Best Practice:
- **Uso di `any`**: Tipo `any` invece di tipi specifici
- **Componenti non ottimizzati**: Componenti React non ottimizzati
- **Hooks React errati**: Violazioni delle regole degli hooks
- **Async/await errati**: Gestione errata di async/await

#### 3. Errori di Sicurezza:
- **XSS potenziali**: Uso non sicuro di innerHTML o dangerouslySetInnerHTML
- **Eval non sicuro**: Uso di eval() o funzioni simili
- **SQL injection**: Pattern potenzialmente vulnerabili (se applicabile)

### Come gestire questi errori:

#### Durante `npm run dev`:
- **TypeScript**: Next.js mostra errori TypeScript nel terminale durante la compilazione
- **ESLint**: Errori ESLint vengono mostrati nel terminale e possono bloccare la compilazione se configurato
- **Hot Reload**: Se ci sono errori, Next.js non ricarica la pagina fino a quando non sono risolti

#### Strategia di gestione:
- **Errori bloccanti**: TypeScript in modalità strict blocca la compilazione su errori di tipo
- **Warning**: ESLint può essere configurato per mostrare warning invece di errori
- **Fix automatici**: Alcuni errori ESLint possono essere fixati automaticamente

#### Quando intervenire:
- **Errori TypeScript**: SEMPRE - devono essere risolti prima di procedere
- **Errori ESLint critici**: SEMPRE - sicurezza e best practice importanti
- **Warning ESLint**: Valutare caso per caso, ma preferibilmente risolvere

---

## 🗄️ OTTIMIZZAZIONE DATABASE E NETWORK TRANSFER

### Obiettivo:
Minimizzare sempre il network transfer del database Neon, valutando l'impatto di ogni query e proponendo alternative quando necessario. La funzionalità richiesta deve essere sempre realizzata, ma minimizzando i dati trasferiti.

### Linee Guida Fondamentali:
- **NON workaround sporchi**: Solo fix strutturali intelligenti
- **Minimizzare dati trasferiti**: Ogni query deve trasferire solo i dati necessari
- **Evitare query ridondanti**: Non ripetere query inutili
- **Filtri server-side**: Mai filtrare sul client dataset grandi
- **Paginazione obbligatoria**: Per liste potenzialmente grandi

### Liste che Richiedono Paginazione (OBBLIGATORIO):
- **Professionisti** (ricerca professionisti certificati)
- **Prenotazioni** (lista prenotazioni utente/professionista)
- **Recensioni** (lista recensioni profilo)
- **Annunci Lavoro** (ricerca offerte)
- **Candidature** (lista candidature per annuncio)

### Pattern Corretti per Next.js + Prisma:

#### 1. Paginazione Server-Side (OBBLIGATORIA per liste grandi):

**Backend (API Route o Server Component):**
```typescript
// ✅ CORRETTO: Paginazione con Prisma
const page = parseInt(searchParams.page || '1')
const pageSize = parseInt(searchParams.pageSize || '50')
const skip = (page - 1) * pageSize

const [data, total] = await Promise.all([
  prisma.professionalProfile.findMany({
    where: { isPublic: true, ...filters },
    take: pageSize,
    skip: skip,
    select: {
      id: true,
      bio: true,
      city: true,
      // Solo campi necessari, non tutti
    },
    orderBy: { createdAt: 'desc' },
  }),
  prisma.professionalProfile.count({
    where: { isPublic: true, ...filters },
  }),
])

return {
  data,
  total,
  page,
  pageSize,
  totalPages: Math.ceil(total / pageSize),
}
```

**Frontend:**
- UI con controlli paginazione (Precedente / Numeri / Successiva)
- Contatore: "Mostrando X–Y di Z"
- Select "Righe per pagina: 25 / 50 / 100"

#### 2. Select Specifici (Non `*`):

```typescript
// ✅ CORRETTO: Solo campi necessari
prisma.professionalProfile.findMany({
  select: {
    id: true,
    bio: true,
    city: true,
    averageRating: true,
    // Non includere campi pesanti se non servono
  },
})

// ❌ SBAGLIATO: Tutti i campi
prisma.professionalProfile.findMany() // Carica tutto
```

#### 3. Filtri Server-Side:

```typescript
// ✅ CORRETTO: Filtri nel database
const where = {}
if (searchParams.city) where.city = searchParams.city
if (searchParams.specialization) {
  where.specializations = { some: { name: searchParams.specialization } }
}

prisma.professionalProfile.findMany({
  where,
  // ...
})

// ❌ SBAGLIATO: Filtrare sul client
const all = await prisma.professionalProfile.findMany() // Scarica tutto
const filtered = all.filter(p => p.city === city) // Filtra in memoria
```

#### 4. Cache per Dati Stabili:

```typescript
// Per dati che cambiano poco (configurazioni, contatori globali)
import { unstable_cache } from 'next/cache'

const getStats = unstable_cache(
  async () => {
    return prisma.professionalProfile.count({ where: { isPublic: true } })
  },
  ['public-profiles-count'],
  { revalidate: 300 } // Cache 5 minuti
)
```

### Cosa NON Fare MAI:
- ❌ Query che scaricano tutti i record senza paginazione
- ❌ Filtrare sul client dataset grandi (significa averli già scaricati)
- ❌ Query ridondanti (stessa query chiamata più volte)
- ❌ Select `*` quando servono solo alcuni campi
- ❌ Polling aggressivo (refetch ogni pochi secondi) per dati non critici

### Checklist per Nuove Query:
1. **Tipo di dato**: È una lista potenzialmente lunga? → Paginazione obbligatoria
2. **Campi necessari**: Uso `select` per prendere solo ciò che serve
3. **Filtri**: Applicati nel database, non sul client
4. **Frequenza**: Dati cambiano spesso? → Cache appropriata
5. **Volume**: Può diventare migliaia di record? → Pensare subito a paginazione

### Sintesi:
- **Rispetta sempre la paginazione** per liste grandi
- **Minimizza i dati trasferiti** con `select` specifici
- **Filtri nel database**, mai sul client
- **Cache intelligente** per dati stabili
- **Valuta sempre l'impatto** sul network transfer prima di implementare

Lo scopo è che ogni modifica futura **non consumi troppo network transfer** e non faccia scattare i limiti di Neon.

---

**ULTIMO AGGIORNAMENTO**: 28/11/2025
**VERSIONE**: 1.2

