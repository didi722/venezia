/* Presentazione dell'atlante del Palazzo Ducale: testi, fasce della barra del tempo, piani della pianta, itinerario.
   Il motore (atlas.js, ui.js, gallery.js) non contiene nulla di specifico del luogo: legge tutto da qui.
   La pianta è quella di plan-palazzo.js: le tavole di Zanotto (1841), una per piano, ritagliate per fasi costruttive. */
window.PLACE = {
  id: 'palazzo-ducale',
  name: 'Palazzo Ducale',

  /* fasce colorate della barra del tempo: [da, a, nome, colore] */
  eras: [[800, 811, 'Prima', '#3a404c'], [811, 1340, 'Medievale', '#8a5a43'], [1340, 1424, 'Gotico', '#c2502b'], [1424, 1483, 'Foscari', '#1d7f77'], [1483, 1574, 'Rinascimento', '#2c5aa6'], [1574, 1797, 'Dopo gli incendi', '#7b4fa3'], [1797, 2026, 'Dopo la Repubblica', '#6f6a60']],
  /* testo della barra del tempo quando non è ancora accaduto nulla */
  before: '<b>Prima dell’811</b> — il doge non risiede ancora qui.',

  /* veduta esterna: briciola, titolo, pulsante d'ingresso e scena di ingresso */
  ext: { crumb: 'Molo e Piazzetta', title: 'Facciate sul Molo e sulla Piazzetta', enter: 'Entra dalla Porta della Carta', entry: 'ingresso' },
  /* etichette di briciole e azioni */
  str: { interno: 'Interno', pianta: 'Pianta di studio', out: 'Esci sulla Piazzetta', hub: 'Torna alla pianta', parent: 'Torna alla veduta' },

  /* pianta: quattro piani e il livello delle prigioni */
  plan: {
    hub: 'p2',                                          // piano mostrato con «Interno» e nella mini-pianta
    isPlan: l => /^p[0-3r]$/.test(l),                   // nessun prospetto: tutti i livelli sono piante
    order: ['p0', 'p1', 'p2', 'p3', 'pr'],              // ordine di preferenza dei livelli
    extLayers: [],                                      // le facciate si raggiungono dalle aree sulle immagini
    extByHot: true,                                     // un elemento che ha un'area su una veduta esterna si apre lì
    badgeLayers: ['p0', 'p1', 'p2', 'p3', 'pr'],        // livelli con il distintivo della fotocamera
    interiorLayers: ['p0', 'p1', 'p2', 'p3', 'pr'],     // livelli che appartengono all'«Interno»
    noColor: [],                                        // livelli senza colorazione per fase
    numbered: [],                                       // niente numeri in pianta: le sale hanno il nome
    scale: 1.5,                                         // segni e distintivi più grandi: la pianta è più estesa di quella di San Marco
    layers: () => [['p0', 'Piano terra'], ['p1', 'Piano delle logge'], ['p2', 'Primo piano nobile'], ['p3', 'Secondo piano nobile'], ['pr', 'Prigioni e Ponte']],
    orient: {
      p0: 'Piano terra · est (il rio) in alto, nord a sinistra',
      p1: 'Piano delle logge · est (il rio) in alto, nord a sinistra',
      p2: 'Primo piano nobile · est (il rio) in alto, nord a sinistra',
      p3: 'Secondo piano nobile · est (il rio) in alto, nord a sinistra',
      pr: 'Prigioni e Ponte dei Sospiri · schema senza scala, est in alto, nord a sinistra'
    },
    legend(l, c) {
      const h = c.color
        ? `<span style="color:var(--ink);font-weight:700">Colore = fase dell’ambiente visibile nell’anno scelto:</span>` + Object.values(c.per).map(p => `<span><i style="background:${p.c}"></i>${p.n}</span>`).join('')
        : '<span>Colorazione per fase spenta.</span>';
      return h + `<span><i style="background:transparent;border:1px dashed var(--mute)"></i>non ancora costruito</span><span><i style="background:transparent;border:2px solid var(--porf)"></i>nato negli ultimi 25 anni</span><span class="orient">${this.orient[l]}</span>`;
    },

    /* geometria della pianta (metri, sul piano comune delle quattro tavole di Zanotto) */
    geo: {
      vb: '-3 -8 127 92',
      vbPr: '56 -27 72 44.5',
      dir: '../assets/img/palazzo-ducale/',
      /* posizione di ogni tavola nel piano comune: [x, y, larghezza, altezza] */
      floors: {
        p0: { img: 'plan-p0.png', box: [-3.92, -0.15, 124.3, 77.5] },
        p1: { img: 'plan-p1.png', box: [0, 0, 120, 77.375] },
        p2: { img: 'plan-p2.png', box: [0.1875, 0.625, 120, 77.375] },
        p3: { img: 'plan-p3.png', box: [0.25, 0.625, 120, 77.375] }
      },
      /* regioni costruite una dopo l'altra: l'ala sul Molo (1340–1424), quella sulla Piazzetta (1424–1442), l'angolo della Porta della Carta e dell'Arco Foscari (1438–1485) */
      phases: [
        { rect: [93.6, -10, 40, 100], from: 1340, full: 1424 },
        { rect: [48, 58.5, 45.6, 30], from: 1424, full: 1442 },
        { rect: [-10, 24, 58, 60], from: 1438, full: 1485 }
      ],
      known: 1340,                                      // prima di quest'anno la pianta non è nota
      rest: { base: 0.28, t0: 1483, full: 1565, label: [62, 16], text: 'ala orientale più antica' },
      context: {
        areas: [
          { rect: [-3, 30, 28, 48], at: [10, 56], rot: -90, t: 'Basilica di San Marco' },
          { rect: [30, -5.6, 90, 5.2], at: [75, -2.1], t: 'Rio di Palazzo' },
          { rect: [26, 77.8, 94, 5], at: [73, 80.8], t: 'Piazzetta' },
          { rect: [119, 0, 5, 77], at: [121.6, 38], rot: 90, t: 'Molo' }
        ]
      },
      compass: [114, -2.6],
      scalebar: [-1, 79.8],
      msg: ['Prima del 1340 la pianta del palazzo non è nota:', 'del castello e del primo edificio restano', 'soltanto le notizie delle cronache.'],
      msgAt: [60, 36],
      order: ['p0', 'p1', 'p2', 'p3', 'pr'],
      pr: {
        water: [56, -5, 72, 5.5],
        areas: [{ rect: [56, 0.5, 63, 16.5], at: [87.5, 16], t: 'Palazzo Ducale, ala est' }]
      }
    }
  },

  viewLabel: it => /Sala|Appartamento|Atrio|Cella|Corridoio/.test(it.k) ? 'Guarda la sala' : 'Guarda l’immagine',
  creditsLead: n => `Tutte le ${n} immagini usate sono di pubblico dominio o CC0, scaricate da Wikimedia Commons, che le riprende da musei e biblioteche (Rijksmuseum, Library of Congress, Philadelphia Museum of Art, Minneapolis Institute of Art, National Galleries of Scotland, Muzeum Narodowe di Varsavia, British Library) o da fotografi che le hanno dedicate al pubblico dominio. La licenza indicata è quella riportata dalla pagina d’origine di ogni immagine. Le fotografie dell’Ottocento sono di autori morti da oltre settant’anni. Quando il file non dice quale sala sia ritratta, il soggetto è identificato da noi e può essere impreciso. Le piante usano le tavole di Zanotto (1841), ridisegnate in vettoriale su Commons.`,

  /* scheda di presentazione (pannello «Panoramica») */
  intro: {
    kicker: 'Palazzo Ducale',
    title: 'Dall’811 a oggi: casa del doge e cuore dello Stato',
    lead: 'Per quasi mille anni il palazzo fu insieme residenza del doge, sede del governo, tribunale, archivio e prigione di Venezia. L’edificio che vediamo è in gran parte gotico (dal 1340) e rinascimentale (dopo l’incendio del 1483), con le sale rifatte e ridipinte dopo i fuochi del 1574 e del 1577. L’atlante lo segue per fasi: le facciate sul Molo e sulla Piazzetta, la Porta della Carta, il cortile e le scale, le sale del governo, le prigioni e il Ponte dei Sospiri.',
    facts: [['71,5 m', 'il fronte sul Molo, 17 arcate'], ['75 m', 'il fronte sulla Piazzetta'], ['53,5 × 25 m', 'la Sala del Maggior Consiglio'], ['1,1 milioni', 'visitatori nel 2022']],
    routeTitle: 'Un itinerario',
    route: [['molo-facciata', 'il fronte gotico sul Molo'], ['balcone-molo', 'il balcone di Jacobello e Pierpaolo dalle Masegne'], ['angolo-giudizio', 'il gruppo scolpito attribuito a Bartolomeo Bon'], ['porta-della-carta', 'l’ingresso monumentale'], ['arco-foscari', 'dal portico all’Arco Foscari'], ['scala-giganti', 'la scala dell’incoronazione del doge'], ['anticollegio', 'le sale del governo dopo il 1574'], ['consiglio-dieci', 'dove sedevano i Dieci'], ['maggior-consiglio', 'la sala più grande'], ['scrutinio', 'il voto, i dogi, il 1866'], ['ponte-sospiri', 'dal tribunale alla prigione'], ['piombi', 'sotto il tetto di piombo']],
    fine: 'La pianta di studio ridisegna le tavole di Zanotto (1841): sale e fasi sono ricostruzioni schematiche (vedi «Fonti e limiti»).'
  },

  /* gruppi dell'indice: [titolo, filtro] */
  indexGroups: [
    ['Facciate, balconi e sculture', it => /^(Facciata|Balcone|Scultura)/.test(it.k)],
    ['Porta della Carta e cortile', it => /^(Portale|Cortile|Scala|Portico|Loggia|Pozzi)/.test(it.k)],
    ['Sale del governo', it => /^Sala/.test(it.k) || it.k === 'Atrio'],
    ['Opere nelle sale', it => /^Opera/.test(it.k)],
    ['Uffici e magistrature', it => /^Ufficio/.test(it.k)],
    ['Appartamento del doge e sale minori', it => /^(Appartamento|Museo|Armeria)/.test(it.k)],
    ['Prigioni', it => /^Prigion/.test(it.k)]
  ],

  /* «Fonti e limiti» */
  sources: {
    warn: 'La pianta usa le <b>tavole di Francesco Zanotto (1841)</b>, ridisegnate in vettoriale, come fondo; le sale cliccabili sono rettangoli tracciati sopra la tavola, non rilievi misurati. Le fasi costruttive (1340, 1424, 1438, 1483) sono semplificate: il palazzo fu rifatto per parti, in tempi che si sovrappongono. Il livello «Prigioni e Ponte» è uno schema senza scala. Gli elementi con la dicitura «posizione schematica» o «datazione discussa» vanno controllati sui testi di riferimento. Le aree cliccabili sulle immagini sono tracciate a mano e approssimative.',
    refs: 'Le schede sintetizzano le voci di Wikipedia (it, en) sul Palazzo Ducale, sul Ponte dei Sospiri e sul Consiglio dei Dieci; le tavole e i disegni sono di F. Zanotto, <i>Il Palazzo Ducale di Venezia illustrato</i> (Venezia 1841–1853). Per lo studio date e attribuzioni vanno controllate sulla letteratura specialistica e sulle schede della Fondazione Musei Civici di Venezia. L’elenco dei dogi, le date e le sintesi degli eventi derivano dalle voci di Wikipedia (it, en) sui singoli dogi, da controllare per lo studio.'
  }
};
