# Venezia · atlante interattivo

Sito statico che mappa Venezia luogo per luogo, il più precisamente possibile. Si parte dalla **Basilica di San Marco**, pensata come base di studio e come nucleo di un futuro progetto di divulgazione.

Nessuna build, nessuna dipendenza, nessun CDN: font e immagini sono nel repository. Funziona su GitHub Pages e anche aprendo i file da disco.

## Avvio

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000/
```

## Cosa c'è in San Marco

- **Esterno**: la facciata come immagini d'epoca di pubblico dominio con aree cliccabili: Bellini 1496, la tavola di Quadri e Moretti del 1831 (30 aree), la fotografia Hallwyl 1880–81 (37 aree: lunette, cavalli, edicole, statue, pili…), la fotocromia 1895 (17 aree) e una fotografia del 29 agosto 2026 (la facciata di oggi, con 27 aree). Prima del 1496 resta uno schema ricostruttivo. Dal portale si **entra** con un'animazione. Dalla facciata si passa con **frecce** all'angolo nord-ovest e al portico di Sant'Alipio (disegni di Ruskin), all'angolo sud-ovest e al fianco sud (fotografia del 1876) e al campanile (fotocromia, crollo del 1902, oggi, tavola del 1831).
- **Interno**: 28 viste esplorabili (zoom, pan, punti numerati). Dal portale si entra nella veduta d'insieme dall'ingresso (fotografia Tupper, 1891–94) e ci si sposta con **frecce direzionali** etichettate: indietro nell'atrio, avanti verso la navata centrale, a sinistra e a destra nelle navate, su alla galleria. Da ogni veduta i punti numerati portano alle cupole, ai mosaici e agli altari: atrio (Creazione, Noè, Abramo, Giuseppe, Mosè), Pentecoste, Ascensione, Emmanuele, ciborio, Pala d'Oro (fotografia a colori del 2005 e incisione del 1831), viste storiche (Canaletto, fotocromia, Navarrete, il battistero di Stuart Smith). Ogni elemento dell'interno che ha un'immagine compare sulla pianta con la fotocamera.
- **Attorno alla basilica e il campanile**: 9 viste esterne a parte (angoli nord-ovest e sud-ovest, portico di Sant'Alipio, cavalli sulla loggia, pilastri acritani e Tetrarchi, quattro viste del campanile), con punti numerati e frecce.
- **Fototeca**: tutte le **119 immagini**, per tema o per data, con filtro testuale. Ogni immagine si apre in un lightbox con zoom, scorrimento (frecce, trascinamento, swipe) e collegamenti alla scheda, alla scena o all'epoca della facciata in cui compare.
- **Schede** con fonti e galleria di miniature (51 elementi hanno immagini; le cinque lunette della facciata mostrano la propria immagine), ricerca, indice, crediti per ogni immagine.
- **Pianta**: la pianta di studio completa (volte, pianta a terra, esterno, tre prospetti).
- **Barra del tempo** continua dall'828 a oggi: pianta e facciata cambiano in tempo reale; i muri si disegnano progressivamente. `Spazio` riproduce, `[` e `]` saltano tra gli eventi, `Esc` esce. Dentro una veduta la barra diventa quella dell'elemento mostrato, con le sue date (anche una sola).
- **Schermo intero** dai comandi in basso a destra della veduta (anche con il tasto `F`).

## Da dove vengono le immagini

Tutte di pubblico dominio (o CC0), con autore, data, licenza e link alla pagina d'origine in [`CREDITS.md`](CREDITS.md) e nel pannello «Crediti» del sito.

- **Foto originali** (3, CC0): la facciata e la piazza fotografate il 29 agosto 2026 da Davide Tomio, ritagliate sopra la fascia di piazza in primo piano, e un ingrandimento della lunetta centrale da una di esse.
- **Wikimedia Commons** (65): dipinti (Bellini, Canaletto, Guardi, Navarrete, Stuart Smith…), fotografie d'epoca (Hallwyl, Tupper, fotocromie della Library of Congress, Brass, il fianco sud del 1876 della Cornell University Library), disegni di Ruskin, la tavola di Quadri e Moretti (1831), mosaici da Web Gallery of Art e Commons, fotografie delle lunette della facciata.
- **Internet Archive** (51): le eliotipie di C. Jacobi (1881–93) e le cromolitografie del pavimento da Ferdinando Ongania (a cura di), *La Basilica di San Marco in Venezia* (copia della Brigham Young University). Le tavole **non hanno didascalia**: il soggetto di ciascuna è identificato da noi e la nota dell'immagine lo dice.

## Struttura

```
index.html                  elenco dei luoghi
san-marco/index.html        l'atlante di San Marco
assets/css/                 base.css (tema), atlas.css (layout), fonts.css
assets/js/core.js           namespace window.Venezia, orologio storico (Clock)
assets/js/plan.js           pianta SVG animata dall'anno
assets/js/elevation.js      prospetti schematici
assets/js/viewer.js         viewer con camera, aree e puntatori (riusabile)
assets/js/ui.js             schede, indice, ricerca, fonti
assets/js/gallery.js        galleria nelle schede, lightbox con zoom, Fototeca
assets/js/atlas.js          regia: modi, transizioni, barra del tempo
data/san-marco/data.js      contenuti (elementi, eventi, fonti, geometrie)
data/san-marco/media.js     immagini, epoche della facciata, scene interne, aree cliccabili
assets/img/san-marco/       immagini di pubblico dominio (t/ = miniature)
CREDITS.md                  crediti di ogni immagine (generato)
tools/                      fetch-fonts.sh, make-credits.js, optimize-image.py
```

Gli script sono classici (niente moduli ES) e condividono `window.Venezia`. `gallery.js` non conosce l'atlante: gli spostamenti (scheda, scena, facciata, crediti) arrivano dai callback passati a `V.Gallery.init()`.

## Aggiungere un'immagine o una scena

1. Prepara il file e la miniatura: `python3 tools/optimize-image.py originale.jpg assets/img/san-marco/nome.jpg [--crop x0,y0,x1,y1]` (serve Pillow). Stampa `w` e `h`.
2. Descrivila in `images` di `data/<luogo>/media.js` (autore, data, licenza, link alla pagina d'origine; `theme` per la Fototeca). Per collegarla a una scheda aggiungi la chiave in `itemImages`.
3. Per una scena aggiungi una voce in `scenes` con i punti `hot` (coordinate 0–1 sull'immagine; `px()`, `rect()`, `arch()` convertono da pixel; `to:` porta a un'altra scena), collega l'elemento in `itemScene` e inserisci la scena in `sceneGroups` (elenco «Vedute da vicino»). `nav: [{ dir, to, label }]` aggiunge le frecce (`dir`: `fwd`, `back`, `left`, `right`, `up`, `down`); senza `nav` valgono `prev`/`next`. Le scene con `ext: true` sono dettagli esterni, senza pianta. Gli elementi dell'interno con immagini ma senza scena scritta a mano ne ricevono una automatica con la prima immagine.
4. Per una nuova epoca della facciata aggiungi una voce in `exterior` con `from`/`to` (anni contigui) e le aree.
5. `node tools/make-credits.js` rigenera `CREDITS.md`.

## Nuovo luogo

Copia `san-marco/` e `data/san-marco/`, sostituisci i dati. `viewer.js`, `gallery.js` e `core.js` non cambiano; `plan.js` e `elevation.js` sono specifici dell'edificio.

## Limiti da sapere

- Pianta e prospetti sono **schemi ricostruttivi**, non rilievi. Le aree e i punti sulle immagini sono posizionati a mano e approssimati. Le fotografie d'epoca dell'interno sono poche: la veduta d'insieme usa una fotografia del 1891–94, le altre viste sono dipinti, incisioni e tavole a stampa; la Pala d'Oro a colori è una veduta obliqua che non mostra tutta la pala.
- Solo immagini di pubblico dominio o CC0. La fotografia di oggi vale per tutto il periodo dal 1982 (copie dei cavalli); tra il 1902 e il 1981 si vede ancora la fotocromia. Molte cupole e volte hanno solo la scheda.
- Le date di alcuni dipinti e mosaici sono quelle della scheda d'origine, a volte approssimate al secolo. Per alcune immagini la licenza è «secondo Wikimedia Commons»: fa fede la pagina d'origine.
- 17 immagini (disegni di Ruskin, dettagli scultorei dell'Ongania, una fotocromia dell'angolo sud) non sono collegate a una scheda o a una scena: si trovano solo nella Fototeca.
- Del fianco nord non ho trovato immagini libere adatte: l'angolo nord-ovest è mostrato con i disegni di Ruskin. Il fianco sud viene da una fotografia del 1876 (Cornell University Library, «no restrictions»).
- Le fotografie delle lunette (Traslazione, Venerazione, arrivo, trafugamento) sono assegnate alle lunette per posizione; la lunetta centrale (Giudizio universale, rifatta nel 1836) ha solo ingrandimenti della foto del 2026 e della fotografia del 1880.
- I contenuti testuali vengono dal prototipo iniziale (`data.js`) e vanno verificati sulle fonti citate prima di una pubblicazione.
