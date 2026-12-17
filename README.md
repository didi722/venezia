# Venezia · atlante interattivo

Sito statico che mappa Venezia luogo per luogo, il più precisamente possibile. I luoghi disponibili sono la **Basilica di San Marco** e il **Palazzo Ducale**, pensati come base di studio e come nucleo di un futuro progetto di divulgazione.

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

## Cosa c'è nel Palazzo Ducale

- **Esterno**: le facciate sul Molo e sulla Piazzetta come immagini di pubblico dominio con aree cliccabili: la veduta di Barbari (1500), un'incisione del Sei–Settecento, Marieschi (1735), un seguace di Guardi (ca. 1785), un'albumina del 1870–75, la fotocromia del 1890–1900 e una fotografia del 2005. Prima del 1340 resta una nota, senza immagine. Dalla Porta della Carta si **entra** con un'animazione; con le **frecce** ci si sposta all'angolo del Giudizio di Salomone, al balcone sul Molo, al portico con la loggia e alla facciata sul Molo.
- **Interno**: 25 viste esplorabili (zoom, pan, punti numerati) lungo il percorso della Porta della Carta, dell'Arco Foscari, del cortile e della Scala dei Giganti, poi le sale del governo (Anticollegio, Collegio, Senato, Consiglio dei Dieci), il Maggior Consiglio e lo Scrutinio, il Ponte dei Sospiri, le Prigioni Nuove e i Piombi. Dentro una vista **frecce direzionali** portano alla successiva; alcune viste hanno un dettaglio collegato (il Trionfo di Venezia, il Ratto d'Europa, il quadro di Lepanto, l'incoronazione del doge, il Ponte dei Sospiri secondo Turner). Ogni elemento con una vista compare sulla pianta con la fotocamera.
- **Pianta**: i quattro piani (terra, logge, primo e secondo piano nobile) sulle tavole di Zanotto del 1841, più uno schema delle Prigioni e del Ponte. Le sale compaiono secondo le fasi costruttive (dal 1340; prima la pianta non è nota) e cambiano con la barra del tempo. Il piano si sceglie anche in «Interno».
- **Fototeca**: tutte le **54 immagini**, per tema o per data, con filtro testuale e lightbox con zoom.
- **Schede**: 49 elementi (30 con immagini) con fonti e galleria; indice, ricerca, crediti per ogni immagine.
- **Barra del tempo** continua dall'811 a oggi, con 44 eventi; dentro una vista diventa quella dell'elemento mostrato.

## I dogi

Su ogni atlante il pulsante **Dogi** apre l'elenco dei 120 dogi, dal 697 al 1797: anni di dogado, famiglia (con il numero d'ordine nella famiglia), eventi principali di ogni dogado, come finì, e un salto alla data sulla barra del tempo; dove c'è una scheda collegata (la Pala d'Oro, la Porta della Carta, il Ponte dei Sospiri…) un pulsante la apre. Si può cercare per nome, famiglia, evento o anno e filtrare per periodo. Sotto l'anno della barra del tempo compare il **doge in carica** (nelle reggenze, la reggenza), e un clic apre l'elenco sulla sua voce. Le righe senza numero sono i magistri militum (738–742) e la reggenza degli Orseolo (1030–32).

## Da dove vengono le immagini

Tutte di pubblico dominio (o CC0), con autore, data, licenza e link alla pagina d'origine in [`CREDITS.md`](CREDITS.md) e nel pannello «Crediti» del sito.

**San Marco** (119 immagini)

- **Foto originali** (3, CC0): la facciata e la piazza fotografate il 29 agosto 2026 da Davide Tomio, ritagliate sopra la fascia di piazza in primo piano, e un ingrandimento della lunetta centrale da una di esse.
- **Wikimedia Commons** (65): dipinti (Bellini, Canaletto, Guardi, Navarrete, Stuart Smith…), fotografie d'epoca (Hallwyl, Tupper, fotocromie della Library of Congress, Brass, il fianco sud del 1876 della Cornell University Library), disegni di Ruskin, la tavola di Quadri e Moretti (1831), mosaici da Web Gallery of Art e Commons, fotografie delle lunette della facciata.
- **Internet Archive** (51): le eliotipie di C. Jacobi (1881–93) e le cromolitografie del pavimento da Ferdinando Ongania (a cura di), *La Basilica di San Marco in Venezia* (copia della Brigham Young University). Le tavole **non hanno didascalia**: il soggetto di ciascuna è identificato da noi e la nota dell'immagine lo dice.

**Palazzo Ducale** (54 immagini, tutte da Wikimedia Commons)

- **Fotografie d'epoca e fotocromie**: Naya, Ponti, la collezione di fotocromie della Library of Congress, albumine del Rijksmuseum; le fotocromie hanno colori aggiunti dalla stampa, non reali.
- **Dipinti e incisioni**: Barbari, Marieschi, Guardi, Canaletto, Turner, Veronese, Hansen; incisioni di Zanotto e dalle opere illustrate dell'Ottocento.
- **Fotografie recenti** con licenza libera: la facciata (2005), il cortile, il balcone, una cella delle Prigioni Nuove, i Piombi.
- **Le piante** sono le tavole 11–14 di F. Zanotto, *Il Palazzo Ducale di Venezia illustrato* (1841), ridisegnate in vettoriale e caricate su Commons; le sale cliccabili sono rettangoli tracciati da noi sopra le tavole.

## Struttura

```
index.html                  elenco dei luoghi
san-marco/index.html        l'atlante di San Marco
palazzo-ducale/index.html   l'atlante del Palazzo Ducale
assets/css/                 base.css (tema), atlas.css (layout), fonts.css
assets/js/core.js           namespace window.Venezia, orologio storico (Clock)
assets/js/plan.js           pianta SVG animata dall'anno (San Marco)
assets/js/elevation.js      prospetti schematici (San Marco)
assets/js/plan-palazzo.js   pianta a più piani sulle tavole di Zanotto (Palazzo Ducale)
assets/js/viewer.js         viewer con camera, aree e puntatori (riusabile)
assets/js/ui.js             schede, indice, ricerca, fonti
assets/js/gallery.js        galleria nelle schede, lightbox con zoom, Fototeca
assets/js/dogi.js           elenco dei dogi e doge in carica sotto l'anno
assets/js/atlas.js          regia: modi, transizioni, barra del tempo
data/dogi.js                120 dogi: anni, eventi, fine del dogado, schede collegate (comune ai luoghi)
data/<luogo>/data.js        contenuti (elementi, eventi, fonti, geometrie)
data/<luogo>/media.js       immagini, epoche della facciata, scene interne, aree cliccabili
data/<luogo>/place.js       presentazione: testi, fasce del tempo, piani della pianta, itinerario
assets/img/<luogo>/         immagini di pubblico dominio (t/ = miniature)
CREDITS.md                  crediti di ogni immagine, per luogo (generato)
tools/                      fetch-fonts.sh, make-credits.js, optimize-image.py
```

Gli script sono classici (niente moduli ES) e condividono `window.Venezia`. `gallery.js` e `dogi.js` non conoscono l'atlante: gli spostamenti (scheda, scena, facciata, anno, crediti) arrivano dai callback passati a `V.Gallery.init()` e `V.Dogi.init()`. Il pulsante, il foglio `#sheet-dogi` e il file `data/dogi.js` bastano ad attivare i dogi su un luogo.

## Aggiungere un'immagine o una scena

1. Prepara il file e la miniatura: `python3 tools/optimize-image.py originale.jpg assets/img/san-marco/nome.jpg [--crop x0,y0,x1,y1]` (serve Pillow). Stampa `w` e `h`.
2. Descrivila in `images` di `data/<luogo>/media.js` (autore, data, licenza, link alla pagina d'origine; `theme` per la Fototeca). Per collegarla a una scheda aggiungi la chiave in `itemImages`.
3. Per una scena aggiungi una voce in `scenes` con i punti `hot` (coordinate 0–1 sull'immagine; `px()`, `rect()`, `arch()` convertono da pixel; `to:` porta a un'altra scena), collega l'elemento in `itemScene` e inserisci la scena in `sceneGroups` (elenco «Vedute da vicino»). `nav: [{ dir, to, label }]` aggiunge le frecce (`dir`: `fwd`, `back`, `left`, `right`, `up`, `down`); senza `nav` valgono `prev`/`next`. Le scene con `ext: true` sono dettagli esterni, senza pianta. Gli elementi dell'interno con immagini ma senza scena scritta a mano ne ricevono una automatica con la prima immagine.
4. Per una nuova epoca della facciata aggiungi una voce in `exterior` con `from`/`to` (anni contigui) e le aree.
5. `node tools/make-credits.js` rigenera `CREDITS.md`.

## Nuovo luogo

Copia `palazzo-ducale/` e `data/palazzo-ducale/` (o i due di San Marco) e sostituisci i dati: `data.js`, `media.js` e `place.js` descrivono tutto il luogo, il motore (`atlas.js`, `ui.js`, `viewer.js`, `gallery.js`, `core.js`) non cambia. La pianta dipende dall'edificio: `plan.js` ed `elevation.js` per San Marco, `plan-palazzo.js` (rettangoli sopra tavole, più piani) per il Palazzo Ducale. Aggiungi il luogo all'elenco di `tools/make-credits.js` e alla home.

## Limiti da sapere

- Pianta e prospetti sono **schemi ricostruttivi**, non rilievi. Le aree e i punti sulle immagini sono posizionati a mano e approssimati. Le fotografie d'epoca dell'interno sono poche: la veduta d'insieme usa una fotografia del 1891–94, le altre viste sono dipinti, incisioni e tavole a stampa; la Pala d'Oro a colori è una veduta obliqua che non mostra tutta la pala.
- Solo immagini di pubblico dominio o CC0. La fotografia di oggi vale per tutto il periodo dal 1982 (copie dei cavalli); tra il 1902 e il 1981 si vede ancora la fotocromia. Molte cupole e volte hanno solo la scheda.
- Le date di alcuni dipinti e mosaici sono quelle della scheda d'origine, a volte approssimate al secolo. Per alcune immagini la licenza è «secondo Wikimedia Commons»: fa fede la pagina d'origine.
- 17 immagini (disegni di Ruskin, dettagli scultorei dell'Ongania, una fotocromia dell'angolo sud) non sono collegate a una scheda o a una scena: si trovano solo nella Fototeca.
- Del fianco nord non ho trovato immagini libere adatte: l'angolo nord-ovest è mostrato con i disegni di Ruskin. Il fianco sud viene da una fotografia del 1876 (Cornell University Library, «no restrictions»).
- Le fotografie delle lunette (Traslazione, Venerazione, arrivo, trafugamento) sono assegnate alle lunette per posizione; la lunetta centrale (Giudizio universale, rifatta nel 1836) ha solo ingrandimenti della foto del 2026 e della fotografia del 1880.
- I dogi: elenco e date seguono Wikipedia (it, en); per i primi secoli le fonti divergono di qualche anno (Maurizio Galbaio, Giovanni Galbaio, Obelerio, Flabanico, Vitale Faliero), la storicità di Anafesto e Tegalliano è discussa e molti cognomi sono attribuzioni tarde. Gli eventi sono sintesi in forma originale, in parte da controllare sulla letteratura (per esempio il Dizionario biografico degli Italiani): quelli del Settecento sono i meno verificati. Quando due dogi si danno il cambio nello stesso anno, la barra mostra l'ultimo.
- I contenuti testuali di San Marco vengono dal prototipo iniziale (`data.js`) e vanno verificati sulle fonti citate prima di una pubblicazione.

### Palazzo Ducale

- La pianta è uno **schema**: le tavole di Zanotto (1841) sono ridisegni, le sale sono rettangoli tracciati a mano e le fasi costruttive (1340, 1424, 1438, 1483) sono semplificate, perché il palazzo fu rifatto per parti. Lo schema delle Prigioni e del Ponte non ha scala. Prima del 1340 la pianta non è nota.
- Le schede sintetizzano voci di Wikipedia (it, en) e le tavole di Zanotto: date e attribuzioni vanno controllate sulle fonti prima di una pubblicazione. Dove le fonti divergono (la Porta della Carta, il balcone sulla Piazzetta, il Ratto d'Europa, il Ponte dei Sospiri) la scheda lo dice.
- 19 elementi non hanno immagini libere adatte (Scala d'Oro, Quattro Porte, Bussola, Armeria, Atrio Quadrato, Pozzi, Sala del Guariento e altri): hanno solo la scheda. Delle sale esistono soprattutto fotografie e incisioni dell'Ottocento.
- Quando il file d'origine non dice quale sala è ritratta (una fotografia del Maggior Consiglio, la stampa di Wright «Hall of the Council»), il soggetto è identificato da noi e la nota dell'immagine lo dice.
- Per alcune immagini la licenza è quella indicata dalla pagina d'origine su Commons (riproduzioni di dipinti, fotografie di musei con dedica CC0): fa fede la pagina d'origine.
