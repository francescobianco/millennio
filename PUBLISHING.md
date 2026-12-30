# Pubblicazione e distribuzione

Come portare le puntate da `build/` alle piattaforme con meno lavoro manuale possibile. Verifiche fatte il 30 dicembre 2026.

## In breve

**Una puntata si pubblica in un posto solo: il feed RSS.** Le piattaforme lo leggono e si aggiornano da sole. Il nostro è `https://yafb.net/millennio/feed.xml` e lo scrive la build.

- **Per programmare una puntata** si scrive `data: 2027-01-05` nella sua ricetta, si monta con `make puntata N=001` e si fa push
- **Ogni mattina** l'automazione `.github/workflows/pubblica.yml` mette su feed e sito le puntate arrivate alla loro data
- **Per spostarla** si cambia la data prima che esca
- **Il vecchio feed di Spotify** è stato reindirizzato al nostro il 30 dicembre 2026. Manca YouTube: vedi [collegare le piattaforme](#collegare-le-piattaforme)

## Da dove partiamo

- Fino al 30 dicembre 2026 Spotify e Apple leggevano il feed `https://anchor.fm/s/1312c510/podcast/rss`, gestito da Spotify, che conteneva solo il trailer di 11 secondi del 2020
- Il podcast risulta già nel catalogo Apple, con quel feed
- Il sito è su GitHub Pages: `https://yafb.net/millennio/`

## Le strade

| | Lavoro per puntata | Costo | Contro |
|---|---|---|---|
| **A. Restare su Spotify** | Caricamento a mano | Zero | Non abbiamo trovato un modo ufficiale per caricare in automatico |
| **B. Feed sul nostro sito** (scelta) | Un comando | Zero | Niente statistiche di ascolto incluse, e la manutenzione è nostra |
| **C. Hosting a pagamento con API** | Un comando | Da verificare | Un abbonamento e un altro fornitore |

Perché la B: la puntata è già una build, quindi il feed è solo un altro file generato. E la puntata 006 parla proprio di possedere i propri strumenti.

**I limiti di GitHub Pages bastano:** [1 GB di sito e 100 GB di traffico al mese](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Con 2,7 MB a puntata sono circa 370 puntate e 37.000 ascolti completi al mese. Il servizio non è pensato per attività commerciali: se il podcast avrà sponsor, meglio la C.

**Tecnicamente è compatibile:** Apple chiede un server che risponda alle [richieste HEAD e parziali](https://podcasters.apple.com/support/823-podcast-requirements), e il nostro sito lo fa già.

## Collegare le piattaforme

| Piattaforma | Cosa si fa una volta sola | Poi |
|---|---|---|
| **Spotify** | [Reindirizzamento 301](https://support.spotify.com/us/creators/article/switching-away-from-spotify-for-creators-with-a-301-redirect/) chiesto il 30 dicembre 2026. Può richiedere 7 giorni: non cancellare l'account prima | Automatico |
| **Apple Podcasts** | Dovrebbe seguire lo stesso reindirizzamento, da controllare | Automatico |
| **YouTube** | [Collegare il feed](https://support.google.com/youtube/answer/13525207?hl=it) da YouTube Studio. [L'Italia è tra i paesi abilitati](https://support.google.com/youtube/answer/14106258?hl=it) | Automatico, con la copertina come video |

Due particolarità di YouTube: verifica il proprietario con un codice mandato all'email scritta nel feed, che sarà pubblica, e non aggiorna l'audio di una puntata già pubblicata.

## Rischi e cose da fare

### Rischi aperti

- [ ] **La sigla contiene materiale altrui.** La frase iniziale viene dal film *Dredd* (1995) e l'atmosfera con i beep da una registrazione di cui non abbiamo segnato la fonte. Apple ammette [solo contenuti di cui si hanno i diritti](https://podcasters.apple.com/support/891-content-and-subscription-guidelines) (punto 1.7), e YouTube controlla il copyright. La sigla è in tutte le puntate, quindi una contestazione le colpirebbe tutte insieme. Serve una licenza, oppure una versione della sigla con una frase e suoni nostri
- [ ] **Va chiarito da dove viene `asset/musica.mp3`**, per lo stesso motivo

### Da fare

- [ ] **Dichiarare la voce sintetica** nell'audio e nei metadati, per ogni puntata e per il podcast (Apple, punto 1.11). L'avviso in coda e la `descrizione` coprono le puntate; la descrizione del podcast nel nuovo feed lo dice, quella su Spotify va aggiornata. Apple chiede che sia ben visibile: un avviso solo alla fine potrebbe non bastare
- [x] **Contrassegno "esplicito":** messo, per via della sigla. Si cambia in `bin/pubblica`
- [x] **Copertina** da 3000×3000 senza il logo di Anchor
- [ ] **Email nel feed:** manca, perché diventerebbe pubblica. YouTube la usa per la verifica
- [ ] Aggiornare descrizione del podcast e sito: oggi dicono che si risponde agli opinion leader, mentre questo ciclo racconta idee nostre

## Calendario

Quattro puntate al lancio, poi una ogni martedì.

| Data | Puntata |
|---|---|
| 30 dicembre 2026 | 000 smartphone, 005 intelligenza lenta, 007 programmatori, 011 non diventare obsoleti |
| 5 gennaio 2027 | 001 universo |
| 12 gennaio | 002 matematica |
| 19 gennaio | 003 coscienza |
| 26 gennaio | 004 senza cervello |
| 2 febbraio | 006 di chi è |
| 9 febbraio | 008 piccole cose |
| 16 febbraio | 009 laboratorio |
| 23 febbraio | 010 fabbriche cognitive |
| 2 marzo | 012 non necessari, che chiude il ciclo |

**La tua voce:** quando una puntata ha la registrazione, nella ricetta si mette `audio:` al posto di `testo:` e si toglie `demo: true`.

## Cosa misurare

La domanda del ciclo è se le idee interessano anche senza la voce dell'autore. Conviene guardare quante persone arrivano in fondo e quante ascoltano una seconda puntata, dai pannelli di Spotify e Apple.
