<img width="1672" height="941" alt="Fioritura del vuoto con farfalle verdi" src="https://github.com/user-attachments/assets/0ea377b3-ec84-48ef-b7f9-4f9d9ca1a7d0" />

# VOIDBLOOM — pacchetto del sito

Sito statico (`index.html`) + funzioni serverless nella cartella `api/` (senza dipendenze, Node 18+).
Pensato per **Vercel**: carica il contenuto di questa cartella nello stesso progetto collegato al tuo dominio e il dominio resta lo stesso.

## Logo aggiornato
Il logo principale è il fiore/loto luminoso (non più la farfalla con il buco nero).
È usato in: favicon (scheda del browser), splash, header, schermate di accesso e `icons/` (PWA / Apple).
Se dopo il deploy vedi ancora la vecchia icona: svuota la cache del browser / service worker, oppure prova in finestra anonima.


## Contenuto
- `index.html` — l'app con tutte le modifiche (11 lingue, menu mobile, avvio come ospite senza registrazione, dati separati per account, cambio piano).
- `api/config.js` — dà all'app l'ID client di Google / GitHub, il numero WhatsApp e due booleani pubblici per `/stato.html` (`ai`, `supabase`).
- `api/google.js` — verifica l'accesso con Google e crea un identificativo non indovinabile.
- `api/github.js` — accesso con GitHub (OAuth).
- `api/billing.js` — **unifica** piano Stripe (`/api/plan`), portale (`/api/portal`) e disdetta (`/api/cancel`). I path originali continuano a funzionare grazie ai rewrite in `vercel.json`.
- `api/seo.js` — **unifica** `/robots.txt` e `/sitemap.xml` (rewrite in `vercel.json`), con blog, novità e stato.
- `api/ai.js` — generazione AI lato server in streaming.
- `api/stats.js` — contatore onesto delle trasmutazioni riuscite (`GET` legge, `POST` incrementa; richiede Supabase, vedi sotto).
- `api/register-email.js`, `api/send-feedback.js`, `api/stripe-webhook.js`, `api/test-supabase.js` — supporto account, feedback, webhook Stripe e diagnosi.
- `privacy.html`, `termini.html` (+ versioni `-en.html`) — testi legali da completare e far rivedere.
- `blog/index.html`, `blog/come-far-crescere-un-piccolo-negozio/index.html`, `blog/come-scegliere-il-nome-di-un-negozio/index.html` — blog con due guide pratiche (Article JSON-LD).
- `novita.html` — changelog con sole modifiche pubblicate; `stato.html` — controlli in diretta dal browser e link agli status ufficiali; `sicurezza.html`, `sub-responsabili.html`, `note-legali.html`, `scelte-privacy.html` — pagine informative.
- `vercel.json`.

### Perché poche funzioni API
Sul piano **Hobby** di Vercel il limite è **12 Serverless Functions** per deployment.  
Sono stati uniti gli endpoint piccoli (`plan`+`portal`+`cancel` → `billing.js` e `robots`+`sitemap` → `seo.js`) così il progetto resta sotto il limite **senza cambiare il comportamento** dell'app.

## Se qualcosa non va: apri la diagnosi
Dopo il deploy apri `https://TUODOMINIO/diagnosi.html` (meglio in una finestra anonima). Controlla versione del sito, cache, `/api/config`, `/api/google`, `/api/ai` (con una vera prova di generazione) e `/api/plan`, e per ogni problema scrive cosa correggere. Quando hai finito puoi cancellare quel file.

## I 7 fattori dell'«iceberg» (dal video) e cosa è stato fatto
| Fattore | Cosa c'è ora | Cosa devi fare tu |
|---|---|---|
| **Appare su Google** | Titolo e descrizione con le parole che la gente cerca, in italiano e in inglese (e adattati alle altre 9 lingue quando l'utente cambia lingua), parole chiave, dati strutturati (schema.org: applicazione, FAQ, sito), un testo descrittivo bilingue in fondo alla pagina, canonical, `robots.txt` e `sitemap.xml` generati dal tuo dominio, `h1` unico | In Google Search Console aggiungi il sito e invia `/sitemap.xml` |
| **Abre rápido** | Pagina ~145 KB compressa, font non bloccanti, cache lunga per le icone, API mai in cache | Controlla il punteggio su pagespeed.web.dev |
| **Cabe no celular** | Layout mobile, menu hamburger, scrittura da destra a sinistra per arabo/urdu | — |
| **Sito seguro** | HTTPS con HSTS, anti-clickjacking, `nosniff`, Referrer/Permissions-Policy, controllo dell'origine sulle API (nessun altro sito può usare le tue chiavi AI), password con hash PBKDF2 e blocco dopo 5 tentativi, testo dell'AI sempre «escapato» | La CSP completa è in **sola segnalazione** (`Content-Security-Policy-Report-Only`): apri il sito con la console del browser, se non vedi violazioni rinomina l'header in `Content-Security-Policy` |
| **WhatsApp in 1 tocco** | Pulsante fisso con messaggio già scritto nella lingua scelta | Il numero `393519649540` è già in `WA_NUMBER` dentro `index.html` (puoi cambiarlo lì o con `WHATSAPP_NUMBER` su Vercel) |
| **Tu vê quem chegou** | Eventi anonimi (prova, registrazione, accesso, trasmutazione, apertura pagamento, disdetta, lingua) + visite con Vercel Web Analytics, senza cookie e senza testi o email | Nel progetto Vercel: tab Analytics → Enable. Gli eventi personalizzati richiedono un piano che li includa |
| **O site é teu** | `privacy.html` e `termini.html`, link nel footer | Vedi la lista qui sotto |

### Il sito è tuo: lista di controllo
- Il dominio è registrato a **tuo** nome (controlla il titolare presso il registrar) e hai tu l'accesso.
- Il repository GitHub e il progetto Vercel sono nel **tuo** account.
- Le chiavi (Stripe, Google, Gemini/Groq) sono create dai **tuoi** account e salvate solo come variabili d'ambiente.
- `privacy.html` e `termini.html` sono compilati con il titolare e l'email di contatto: fai comunque rivedere i testi a un professionista.

## Messa online
1. Se hai già una cartella `api/` che funziona (soprattutto `google.js`, `plan.js`, `portal.js`), **tienila**: per le ultime modifiche dell'app basta sostituire `index.html`. Altrimenti copia questi file **sopra** al tuo progetto, senza cancellare gli altri: il sito usa anche `manifest.webmanifest`, `sw.js` e la cartella `icons/`, che non sono in questo pacchetto. Se dopo il deploy vedi ancora la vecchia versione, il service worker (`sw.js`) la sta servendo dalla cache: in Chrome apri DevTools → Application → Service Workers → «Unregister», poi «Clear site data»; oppure prova in una finestra anonima.
2. In Vercel → Settings → Environment Variables inserisci le variabili di `.env.example` che ti servono, poi rifai il deploy.
3. Stripe: nel Payment Link, come pagina dopo il pagamento imposta
   `https://TUODOMINIO/?pagamento=ok&session_id={CHECKOUT_SESSION_ID}`
   L'app collega ogni pagamento alla persona con `client_reference_id`.
4. Google (se lo usi): in Google Cloud aggiungi `https://TUODOMINIO` tra le «Origini JavaScript autorizzate».

## Se compare «Il servizio AI non risponde»
L'app **non usa più servizi gratuiti di terzi senza chiave**: genera i testi solo tramite `/api/ai` (Gemini, riserva Groq). Se il messaggio «Il servizio AI non risponde» compare sempre, manca la chiave sul server o il provider rifiuta la richiesta. Serve **almeno una chiave AI**:
1. Crea una chiave gratuita: Gemini su https://aistudio.google.com/apikey oppure Groq su https://console.groq.com/keys.
2. In Vercel → Settings → Environment Variables aggiungi `GEMINI_API_KEY` (o `GROQ_API_KEY`, o entrambe: la seconda fa da riserva). Spunta Production, Preview e Development.
3. Deployments → ⋯ → **Redeploy** (senza il redeploy la variabile non viene letta).
4. Apri `https://TUODOMINIO/api/ai`: deve comparire `"chiave":"presente"`. Poi prova una trasmutazione.
**Controllo rapido:** apri `https://TUODOMINIO/api/ai?test=1`: prova davvero Gemini e Groq e scrive nel campo `verdetto` quale funziona e perché uno fallisce. `api/ai.js` è autonomo: basta caricare questo solo file nella cartella `api/` (non dipende dagli altri) e rifare il deploy.
Per vedere la causa tecnica di un errore dell'app aggiungi `?debug=1` all'indirizzo del sito: sotto il messaggio compare `[server: ...]`.

## Accesso con GitHub
1. Crea una OAuth App su GitHub → Settings → Developer settings → OAuth Apps.
2. **Authorization callback URL**: `https://TUODOMINIO/api/github` (stesso schema del dominio live).
3. In Vercel → Environment Variables aggiungi `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET`, poi Redeploy.
4. Il Client ID è pubblico (lo espone `/api/config`); il secret resta solo sul server.
5. Il flusso è lo stesso dell'accesso Google: uid deterministico (`h` + HMAC), utente salvato su Supabase se configurato, dati del profilo separati per account.

## Se l'accesso con Google dà errore
Ora il messaggio finisce con il motivo tra parentesi quadre. Cosa significano:
- `[manca GOOGLE_CLIENT_ID sul server]` / `[manca UID_SALT sul server]` → aggiungi la variabile in Vercel e rifai il deploy.
- `[GOOGLE_CLIENT_ID sul server diverso da quello del sito]` → l'ID in Vercel non è quello del client OAuth usato dal sito: copia quello giusto da Google Cloud → Credenziali.
- `[/api/google non trovata: manca la cartella api]` → la cartella `api` non è nel deploy.
- Un errore mostrato **da Google** (finestra con «origin_mismatch» o «origin not allowed») → in Google Cloud, sul client OAuth, aggiungi `https://TUODOMINIO` (e `https://www.TUODOMINIO` se lo usi) alle «Origini JavaScript autorizzate». Le modifiche possono impiegare qualche minuto.
- Se avevi già un tuo `api/google.js` funzionante, **non sovrascriverlo**: l'app chiede solo `{uid, name}`. Con il mio, l'identificativo degli utenti Google cambia, e chi aveva già un abbonamento collegato al vecchio non lo ritroverebbe.
- Imposta `UID_SALT` (stringa lunga e casuale) e non cambiarla più: se manca, si usa la chiave Stripe e cambiarla (test → live) cambierebbe gli identificativi.

## Da sapere
- I link di pagamento dentro `index.html` (costante `STRIPE`) sono **di prova** (`test_`). In produzione sostituiscili con quelli live e usa `sk_live_...`.
- La disdetta dall'app è **immediata**: il piano a pagamento finisce subito e non c'è rimborso del periodo non usato. Chi preferisce disdire a fine periodo usa «Gestisci pagamento» (portale Stripe). Se manca `api/cancel.js` il pulsante apre in automatico il portale Stripe.
- Il piano si decide dall'importo dell'abbonamento: da 15 €/mese equivalenti in su è Studio, sotto è Fiore (con i prezzi attuali 9/79 € e 29/254 €). Si regola con `STUDIO_MIN_MONTHLY_CENTS`.
- Senza una chiave AI (GEMINI_API_KEY o GROQ_API_KEY) la generazione dei testi non funziona: non c'è più un ripiego gratuito.
- Le password dell'accesso con email non sono verificate (non c'è un database utenti): l'accesso protetto è quello con Google.
- Su Netlify o Cloudflare le funzioni vanno adattate alla loro interfaccia.

## Aggiornamento: nuova landing, blog e contatore onesto (27 dicembre 2026)

### Cosa è cambiato in `index.html`
- **Hero con campo idea**: `#heroForm` / `#heroIn` (textarea) + «Sorprendimi» (`#heroSurprise`, riempie con una di 8 idee di esempio) + «Provalo gratis» (`#try`). L'invio avvia l'app come ospite (`startGuest`), senza registrazione; `#try2` nella sezione Piani resta e apre l'app vuota con il cursore nel campo di input.
- **Sessione ospite persistente**: `restoreId` riconosce l'ospite da `vb_uid` o da `i:"u_<uid>"`; al ricaricamento si riprende l'app. Le sessioni ospite senza uid valido vengono scartate.
- **Numeri onesti** (`.proof`): 3 trasmutazioni gratuite al giorno, 11 lingue, 0 € per iniziare, 0 app da installare. La quinta cella `#statCell` resta `hidden` finché `/api/stats` non restituisce un numero ≥ 1.
- **Sezione «Cosa crea»** (`#crea`): quattro schede con esempi illustrativi in CSS (nome, testi di vendita, offerta, post social), dichiarati come tali.
- **«Il patto»** (`#patto`): sei impegni coerenti con Termini §7–§8 e privacy.
- **FAQ** ampliate (registrazione, piano gratuito, proprietà dei testi, inglese, chiamate/costi, disdetta) + FAQPage JSON-LD rigenerato.
- **«Sul telefono»** (`#telefono`): invio del link via email (`mailto:`) o WhatsApp (`wa.me`), installazione come app (`beforeinstallprompt` / istruzioni iOS), nota per browser datati.
- **Footer** con colonne Prodotto / Fiducia / Risorse e link a Blog, Novità, Stato del servizio, Sicurezza, Sub-responsabili.
- **Contatore client**: dopo ogni trasmutazione riuscita (`A.used++`) parte `bumpStat()` → `POST /api/stats`; `loadStat()` legge `GET /api/stats` all'avvio. Se l'API non c'è o risponde `{ok:false}`, la cella resta nascosta senza errori.

### Contatore `/api/stats` su Supabase (opzionale)
Senza configurazione l'endpoint risponde sempre `200 {"ok":false}` e la landing non mostra il contatore. Per attivarlo esegui una volta nello **SQL Editor** di Supabase:

```sql
create table if not exists public.vb_stats (
  id text primary key,
  n bigint not null default 0
);
insert into public.vb_stats (id, n) values ('trasmutazioni', 0)
  on conflict (id) do nothing;

alter table public.vb_stats enable row level security;
-- nessuna policy per anon/authenticated: si accede solo dal server con service_role

create or replace function public.vb_bump(p_id text) returns bigint
language sql security definer set search_path = public as $$
  insert into public.vb_stats (id, n) values (p_id, 1)
  on conflict (id) do update set n = public.vb_stats.n + 1
  returning n;
$$;
revoke all on function public.vb_bump(text) from public, anon, authenticated;
grant execute on function public.vb_bump(text) to service_role;
grant select on public.vb_stats to service_role;
```

Usa le stesse variabili già previste per gli account (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`). `GET /api/stats` legge il numero; `POST /api/stats` (solo stessa origine) chiama `vb_bump` e restituisce il nuovo valore. È un conteggio aggregato senza dati personali: può essere gonfiato da chiamate dirette all'API, quindi non usarlo come metrica di fatturazione.

### Pagine e SEO
- `api/seo.js`: la sitemap ora include `/blog/`, i due articoli, `/novita.html` e `/stato.html` (le URL dei blog finiscono con `/`).
- `sw.js`: cache portata a `voidbloom-v2` (il vecchio service worker viene sostituito al prossimo caricamento).
- `stato.html` interroga `/api/config`, `/api/ai` (solo lettura, senza `?test=1`) e `/api/stats`; i booleani `ai` e `supabase` in `/api/config` sono pubblici e non rivelano chiavi.
- `termini.html` / `termini-en.html` (27 dicembre 2026): §3 età minima per l'account, §4 «Account e uso come ospite», §8 uso dei risultati anche a fini commerciali.
- `privacy.html` / `privacy-en.html` (27 dicembre 2026): aggiunte le voci «Uso come ospite» (solo id casuale nel browser) e «Contatore pubblico» (solo numero aggregato).
- `sicurezza.html` / `sicurezza-en.html` e `sub-responsabili.html` / `sub-responsabili-en.html` (27 dicembre 2026): nota sul contatore aggregato (tabella non pubblica, incremento solo dal server) e su Supabase come fornitore anche del contatore.

## Aggiornamento legale e privacy (26 dicembre 2026)

Correzioni applicate in questo pacchetto:

1. **Privacy (IT/EN)** riscritte in modo coerente con il trattamento reale:
   - email/nome su Supabase; password solo hash locale sul dispositivo
   - abbonamenti su Supabase + Stripe
   - input AI a Gemini/Groq
   - elenco fornitori completo (Vercel, Supabase, Stripe, Google, GitHub, Groq, Resend)
   - trasferimenti extra-UE (DPF / SCC / DPA)
   - tempi di conservazione e **procedura di cancellazione account** (email a schiavontommy@gmail.com)
   - divieto di cold email; feedback solo a utenti registrati
   - nessuna Google Fonts (font di sistema)

2. **Termini (IT/EN)** rafforzati:
   - età minima 18 anni + conferma al checkout
   - recesso / esecuzione immediata con casella obbligatoria (già nell’app)
   - rinnovo automatico e disdetta chiari
   - «illimitate» → senza limite pratico giornaliero + tetto anti-abuso
   - proprietà output AI + **verifica marchi (UIBM/EUIPO)**
   - reclami, sospensione account, responsabilità non abusiva verso i consumatori
   - placeholder obbligatorio per **indirizzo geografico** e, se attività, P.IVA

3. **Sito (`index.html`)**:
   - rimossi caricamenti da fonts.googleapis.com / fonts.gstatic.com
   - font stack di sistema
   - testi piani senza «illimitate» assoluto
   - CSP in `vercel.json` aggiornata di conseguenza

4. **GitHub**: il flusso OAuth resta attivo (pulsante + `api/github.js`). Funziona se su Vercel sono impostati `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET`.

### Cosa devi fare tu
- Inserisci l’**indirizzo** (domicilio o sede) in privacy e termini (e, se attività, P.IVA / CF e regime fiscale).
- Non inviare email promozionali a contatti non registrati (art. 130 Codice privacy).
- Se in passato hai condiviso chiavi in chiaro, **ruotale** (Stripe, Gemini, Groq, Google, GitHub).
- Tieni un registro semplice degli incidenti di sicurezza (notifica Garante entro 72 ore se dovuta).
- Fai rivedere privacy e termini da un professionista prima di andare online con pagamenti.

