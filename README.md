<div align="center">

<a href="https://yafb.net/millennio/"><img src="docs/img/copertina.jpg" width="320" alt="La copertina di Millennio: il buco nero M87* con il titolo del podcast"></a>

# Millennio

**Cronache di un'umanità che timidamente ma inesorabilmente si affaccia al terzo millennio.**

[![Puntate uscite](https://img.shields.io/badge/dynamic/xml?url=https%3A%2F%2Fyafb.net%2Fmillennio%2Ffeed.xml&query=count(%2F%2Fitem)&label=puntate&color=f8b43c&labelColor=140806)](https://yafb.net/millennio/)
[![Pubblicazione automatica](https://github.com/francescobianco/millennio/actions/workflows/pubblica.yml/badge.svg)](https://github.com/francescobianco/millennio/actions/workflows/pubblica.yml)
[![Licenza MIT](https://img.shields.io/badge/licenza-MIT-b04a00?labelColor=140806)](LICENSE)

[![Ascolta su Spotify](https://img.shields.io/badge/Spotify-ascolta-1DB954?logo=spotify&logoColor=white&labelColor=140806)](https://open.spotify.com/show/101sm5q6uPB2FmvE7SY3dr)
[![Ascolta su Apple Podcasts](https://img.shields.io/badge/Apple%20Podcasts-ascolta-9933CC?logo=applepodcasts&logoColor=white&labelColor=140806)](https://podcasts.apple.com/it/podcast/millennio/id1497152007)
[![Ascolta su Pocket Casts](https://img.shields.io/badge/Pocket%20Casts-ascolta-F43E37?logo=pocketcasts&logoColor=white&labelColor=140806)](https://pocketcasts.com/podcast/millennio/4d580600-2599-0138-9fe5-0acc26574db2)
[![Feed RSS](https://img.shields.io/badge/feed-RSS-FFA500?logo=rss&logoColor=white&labelColor=140806)](https://yafb.net/millennio/feed.xml)

### [Ascolta le puntate sul sito](https://yafb.net/millennio/)

</div>

## Che cos'è

Una voce, un'idea, pochi minuti. Millennio è il podcast di [Francesco Bianco](https://github.com/francescobianco) sulla tecnologia e sul futuro: ogni puntata parte da una cosa concreta e finisce con una domanda.

Il terzo millennio è cominciato all'insegna di grandi rivoluzioni. Il secondo si è chiuso con una rivoluzione industriale che è poi evoluta nella nascita dell'informatica, di internet e degli smartphone. In questi primi anni del terzo abbiamo già visto i primi viaggi spaziali civili e un'intelligenza artificiale che è passata dal giocare con i vecchi arcade allo scrivere, disegnare e conversare con noi. Possiamo immaginarci alle porte di un salto verso scenari fantascientifici.

> [!NOTE]
> Il primo ciclo è dimostrativo: le idee sono di Francesco Bianco, la voce è sintetica, generata al computer.

## Le puntate

Quattro al lancio, poi una ogni martedì. Ogni titolo porta al testo della puntata.

| N. | Puntata | Uscita |
|---|---|---|
| 000 | [Che cosa ci facciamo con uno smartphone da mille euro?](src/2026/000-smartphone-da-mille-euro/puntata.yaml) | 30 dicembre 2026 |
| 001 | [Possiamo capire l'universo se ne facciamo parte?](src/2026/001-universo/puntata.yaml) | 5 gennaio 2027 |
| 002 | [La matematica esiste o l'abbiamo inventata?](src/2026/002-matematica/puntata.yaml) | 12 gennaio 2027 |
| 003 | [Una macchina può accorgersi di esistere?](src/2026/003-coscienza/puntata.yaml) | 19 gennaio 2027 |
| 004 | [Serve per forza imitare il cervello?](src/2026/004-senza-cervello/puntata.yaml) | 26 gennaio 2027 |
| 005 | [E se l'intelligenza artificiale andasse piano?](src/2026/005-intelligenza-lenta/puntata.yaml) | 30 dicembre 2026 |
| 006 | [Di chi è la tua intelligenza artificiale?](src/2026/006-di-chi-e/puntata.yaml) | 2 febbraio 2027 |
| 007 | [Che cosa resta a chi programma?](src/2026/007-programmatori/puntata.yaml) | 30 dicembre 2026 |
| 008 | [Il progresso arriva dal negozio sotto casa?](src/2026/008-piccole-cose/puntata.yaml) | 9 febbraio 2027 |
| 009 | [Si può innovare da un paese piccolo?](src/2026/009-laboratorio/puntata.yaml) | 16 febbraio 2027 |
| 010 | [Chi possiederà le fabbriche del pensiero?](src/2026/010-fabbriche-cognitive/puntata.yaml) | 23 febbraio 2027 |
| 011 | [Abbiamo il diritto di non diventare obsoleti?](src/2026/011-non-diventare-obsoleti/puntata.yaml) | 30 dicembre 2026 |
| 012 | [Che cosa faremo quando non serviremo più?](src/2026/012-non-necessari/puntata.yaml) | 2 marzo 2027 |

## Una puntata è una build

I pezzi stanno in una ricetta, `make` li monta e produce l'mp3: intro, sigla, voce, musica e volume finale.

```yaml
# src/2026/007-programmatori/puntata.yaml
titolo: "Che cosa resta a chi programma?"
data: 2026-12-30        # il giorno in cui esce
parola: programma       # la parola che cambia nella sigla
pezzi:
  - testo: Hai passato vent'anni a imparare un mestiere...  # voce sintetica
  - intervallo: true                                        # la musica sale
  - audio: vocale.m4a                                       # una registrazione vera
```

| Comando | Cosa fa |
|---|---|
| `make puntata N=007` | Monta una puntata in `build/` |
| `make puntate` | Rimonta tutte le puntate dimostrative |
| `make pubblica` | Aggiorna feed e sito con le puntate arrivate alla loro data |
| `make site` | Mostra il sito in locale |

Per montare servono `ffmpeg`, [Piper](https://github.com/rhasspy/piper) con le voci italiane Riccardo e Paola in `~/.local/share/piper` (o dove indica `PIPER_DIR`), e Python con `numpy` e `PyYAML`.

Dopo il push non c'è altro da fare: ogni mattina [un'automazione](.github/workflows/pubblica.yml) pubblica le puntate del giorno.

| Dove | Cosa c'è |
|---|---|
| [`src/`](src) | Le ricette delle puntate |
| [`asset/`](asset) | Intro, sigla, musica e suoni |
| [`bin/`](bin) | Gli script che montano e pubblicano |
| [`build/`](build) | Le puntate montate |
| [`docs/`](docs) | Il sito e il feed |

## Linea editoriale

**Vocali brevi in risposta a chi ci racconta il futuro.** Il primo ciclo fa eccezione: parte dalle [idee dell'autore](IDEE.md).

- **Per chi:** persone curiose che seguono già youtuber e influencer, ma sentono che manca un pezzo del ragionamento
- **Cosa lo distingue:** una voce, un'idea, pochi minuti; solo audio, senza video
- **Di cosa parla:** parlare di tecnologia, scherzarci sopra, farci filosofia ed etica
- **Primo traguardo:** 10 puntate e 30 persone che tornano

Per approfondire: [come si fa trovare](DIFFUSION.md) e [come si pubblica](PUBLISHING.md).

## Ispirazioni

- **Podcast da cui imparare:** [Ciao Internet con Matteo Flora](https://www.spreaker.com/show/lo-show-di-matteo-g-p-flora), [Zerodays](https://zerodays.podbean.com/), [Digitalia](https://digitalia.fm/), [Caffe20](https://www.caffe20.it/), [iSpazio](https://soundcloud.com/ispazio)
- **Parlare meglio:** [come usare le pause in pubblico](https://www.youtube.com/watch?v=B2cEMPfVG8Q), di Stefano Todeschi
- **Trovare altri podcast italiani:** [Rephonic](https://rephonic.com/search/topics/italiano)

## Crediti

Il codice è distribuito con [licenza MIT](LICENSE). L'immagine del buco nero M87* è dell'[Event Horizon Telescope](https://commons.wikimedia.org/wiki/File:Black_hole_-_Messier_87_crop_max_res.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it), ritagliata e con l'aggiunta del titolo.
