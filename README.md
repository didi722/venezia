# Venezia · atlante interattivo

Sito statico che mappa Venezia luogo per luogo, il più precisamente possibile. Si parte dalla **Basilica di San Marco**, pensata come base di studio e come nucleo di un futuro progetto di divulgazione.

Nessuna build, nessuna dipendenza, nessun CDN: font e immagini sono nel repository. Funziona su GitHub Pages e anche aprendo i file da disco.

## Avvio

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000/
```

## Cosa c'è in San Marco

- **Esterno**: la facciata come immagini d'epoca di pubblico dominio (Bellini 1496, Canaletto 1723, fotocromia 1895) con aree cliccabili. Prima del 1496 resta uno schema ricostruttivo. Dal portale si **entra** con un'animazione.
- **Interno**: atrio e cupole come immagini esplorabili (zoom, pan, punti numerati). La pianta mostra una fotocamera sulle cupole che hanno un'immagine.
- **Pianta**: la pianta di studio completa (volte, pianta a terra, esterno, tre prospetti), con quiz.
- **Barra del tempo** continua dall'828 a oggi: pianta, facciata e mosaici cambiano in tempo reale; i muri si disegnano progressivamente. `Spazio` riproduce, `[` e `]` saltano tra gli eventi, `Esc` esce.
- Schede con fonti, ricerca, indice, crediti immagini.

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
assets/js/atlas.js          regia: modi, transizioni, barra del tempo
data/san-marco/data.js      contenuti (elementi, eventi, fonti, geometrie)
data/san-marco/media.js     immagini, epoche della facciata, scene interne, aree cliccabili
assets/img/san-marco/       immagini di pubblico dominio
tools/                      fetch-fonts.sh, make-credits.js
```

Gli script sono classici (niente moduli ES) e condividono `window.Venezia`.

## Aggiungere un'immagine o una scena

1. Metti il file in `assets/img/<luogo>/` e descrivilo in `images` di `data/<luogo>/media.js` (autore, data, licenza, link a Commons).
2. Per una scena interna aggiungi una voce in `scenes` con i punti `hot` (coordinate 0–1 sull'immagine; `px()`, `rect()`, `arch()` convertono da pixel) e collega l'elemento in `itemScene`.
3. Per una nuova epoca della facciata aggiungi una voce in `exterior` con `from`/`to` (anni) e le aree.
4. `node tools/make-credits.js` rigenera `CREDITS.md`.

## Nuovo luogo

Copia `san-marco/` e `data/san-marco/`, sostituisci i dati. `viewer.js` e `core.js` non cambiano; `plan.js` e `elevation.js` sono specifici dell'edificio.

## Limiti da sapere

- Pianta e prospetti sono **schemi ricostruttivi**, non rilievi. Le aree sulle immagini sono posizionate a mano e approssimate.
- Solo immagini di pubblico dominio: non c'è una fotografia moderna della facciata (quelle su Commons sono CC BY-SA). Mancano immagini per molte cupole e volte: hanno solo la scheda.
- I contenuti testuali vengono dal prototipo iniziale (`data.js`) e vanno verificati sulle fonti citate prima di una pubblicazione.
