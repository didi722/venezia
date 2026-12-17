/* Presentazione dell'atlante di San Marco: testi, fasce della barra del tempo, livelli della pianta, itinerario.
   Il motore (atlas.js, ui.js, gallery.js) non contiene nulla di specifico del luogo: legge tutto da qui.
   Ogni luogo ha il suo place.js, caricato dopo data.js e media.js.                                         */
window.PLACE = {
  id: 'san-marco',
  name: 'Basilica di San Marco',

  /* fasce colorate della barra del tempo: [da, a, nome, colore] */
  eras: [[800, 829, 'Prima', '#3a404c'], [829, 1063, 'Primi edifici', '#8a5a43'], [1063, 1204, 'Basilica bizantina', '#b07a1f'], [1204, 1400, 'Dal bottino al gotico', '#c2502b'], [1400, 1617, 'Rinascimento', '#2c5aa6'], [1617, 1797, 'Repubblica', '#7b4fa3'], [1797, 2026, 'Età moderna', '#6f6a60']],
  /* testo della barra del tempo quando non è ancora accaduto nulla */
  before: '<b>Prima dell’828</b> — nessuna chiesa di San Marco.',

  /* veduta esterna: briciola, titolo, pulsante d'ingresso e scena di ingresso */
  ext: { crumb: 'Piazza e facciata', title: 'Facciata ovest', enter: 'Entra nella basilica', entry: 'ingresso' },
  /* etichette di briciole e azioni */
  str: { interno: 'Interno', pianta: 'Pianta di studio', out: 'Esci in piazza', hub: 'Torna alla pianta', parent: 'Torna alla cupola' },

  /* pianta e prospetti */
  plan: {
    hub: 'v',                                  // livello mostrato con «Interno» e nella mini-pianta
    isPlan: l => l === 'v' || l === 't' || l === 'x',
    order: ['v', 't', 'x', 'fo', 'fs', 'fn'],  // ordine di preferenza dei livelli
    extLayers: ['fo'],                         // livelli che equivalgono a «sta sulla facciata»
    badgeLayers: ['v'],                        // livelli con il distintivo della fotocamera
    noColor: ['t', 'x'],                       // livelli senza colorazione per secolo
    layers: mode => mode === 'interno' ? [['v', 'Mosaici e volte']] : [['v', 'Mosaici e volte'], ['t', 'Pianta a terra'], ['x', 'Esterno in pianta'], ['fo', 'Facciata ovest'], ['fs', 'Fianco sud'], ['fn', 'Fianco nord']],
    orient: { v: 'Pianta riflessa delle volte · est (abside) in alto, nord a sinistra', t: 'Pianta a terra · est in alto, nord a sinistra', x: 'Esterno in pianta · est in alto, nord a sinistra', fo: 'Facciata ovest, vista dalla Piazza · nord a sinistra', fs: 'Fianco sud, visto dalla Piazzetta · ovest a sinistra', fn: 'Fianco nord, visto dalla Piazzetta dei Leoncini · est a sinistra' },
    legend(l, c) {
      let h = '';
      if (l === 'v' || l.startsWith('f')) h = c.color ? `<span style="color:var(--ink);font-weight:700">Colore = secolo dell’opera visibile nell’anno scelto:</span>` + Object.values(c.per).map(p => `<span><i style="background:${p.c}"></i>${p.n}</span>`).join('') : '<span>Colorazione per secolo spenta.</span>';
      else if (l === 't') h = `<span><i style="background:var(--panel2);border:2px solid var(--porf);border-radius:50%"></i>altari</span><span><i style="background:var(--panel2);border:2px solid var(--lapis);border-radius:50%"></i>porte e accessi</span><span><i style="background:var(--panel2);border:2px solid var(--ink);border-radius:50%"></i>arredi e luoghi</span><span><i style="background:transparent;border:1px dashed var(--mute);border-radius:50%"></i>cupole sopra</span>`;
      else h = `<span><i style="background:var(--acc);border-radius:50%"></i>elementi esterni (numeri nell’indice)</span><span><i style="background:transparent;border:2px dashed var(--lapis)"></i>barriere di vetro</span>`;
      return h + `<span><i style="background:transparent;border:2px solid var(--porf)"></i>nato negli ultimi 25 anni</span><span class="orient">${this.orient[l]}</span>`;
    }
  },

  viewLabel: it => /Cupola|Atrio/.test(it.k) ? 'Guarda il mosaico' : 'Guarda l’immagine',
  creditsLead: n => `Tutte le ${n} immagini usate sono di pubblico dominio o CC0, scaricate da Wikimedia Commons e dall’Internet Archive, più alcune fotografie originali dell’autore del sito (CC0). La licenza indicata è quella riportata dalla pagina d’origine di ogni immagine. Le tavole dell’Ongania non hanno didascalia: i soggetti li abbiamo identificati noi.`,

  /* scheda di presentazione (pannello «Panoramica») */
  intro: {
    kicker: 'Basilica di San Marco',
    title: 'Dall’828 a oggi, dentro e fuori',
    lead: 'Nata nell’828 come cappella del palazzo ducale per custodire il corpo di san Marco, la basilica ha raggiunto la forma attuale attraverso incendi, ricostruzioni e secoli di mosaici. Questo atlante la segue per fasi: la facciata sulla piazza, l’atrio, le cupole e i mosaici dell’interno, la pianta.',
    facts: [['76,5 × 62,6 m', 'lunghezza e larghezza'], ['43 / 28 m', 'cupola centrale fuori e dentro'], ['oltre 8.000 m²', 'di superficie a mosaico'], ['circa 1/3', 'dei mosaici è originale']],
    routeTitle: 'Un itinerario',
    route: [['f-trafugamento', 'in facciata, le lunette da destra a sinistra'], ['f-arco2', 'il portale maggiore e i suoi arconi'], ['atrio-genesi', 'l’Antico Testamento nell’atrio, fino a Mosè'], ['atrio-portale', 'la nicchia del portale e la Pace del 1177'], ['pentecoste', 'dentro: le tre cupole dell’asse, da ovest a est'], ['ascensione', 'il centro del programma'], ['emmanuele', 'la profezia sopra l’altare'], ['sanclemente', 'il furto del corpo, poi la Pala d’Oro'], ['inventio', 'transetto sud: il ritrovamento e il Tesoro'], ['nicopeia', 'transetto nord: Nicopeia, Mascoli, Sant’Isidoro'], ['batt-fonte', 'battistero e Cappella Zen, se aperti'], ['f-cavalli', 'Museo e loggia dei Cavalli']],
    fine: 'Pianta e prospetti sono schemi ricostruttivi, non rilievi (vedi «Fonti e limiti»).'
  },

  /* gruppi dell'indice: [titolo, filtro] */
  indexGroups: [
    ['Cupole e volte', it => it.g.v && /Cupola|Volta|Abside|Parete|Navata/.test(it.k)],
    ['Atrio', it => it.k === 'Atrio'],
    ['Cappelle e battistero', it => /Cappella|Battistero|Ambiente/.test(it.k)],
    ['Spazi, arredi, altari, porte', it => it.g.t && !/Cappella|Battistero|Ambiente|Atrio/.test(it.k)],
    ['Esterno in pianta', it => it.g.x],
    ['Facciata ovest', it => it.g.fo],
    ['Fianco sud', it => it.g.fs],
    ['Fianco nord', it => it.g.fn && it.k !== 'Cappella']
  ],

  /* «Fonti e limiti» */
  sources: {
    warn: 'La pianta e i prospetti sono <b>schemi ricostruttivi</b> disegnati sulle proporzioni reali (76,5 × 62,6 m), non rilievi misurati: le posizioni relative sono verificate sulle fonti, gli ingombri sono indicativi. Gli elementi con la dicitura «posizione schematica» o «datazione discussa» vanno controllati sui testi di riferimento. Le aree cliccabili sulle fotografie sono tracciate a mano e approssimative.',
    refs: 'Testi di riferimento: O. Demus, <i>The Mosaics of San Marco in Venice</i> (1984); E. Vio (a cura di), <i>San Marco. La basilica di Venezia</i> (Marsilio 2019); M. Andaloro et al., <i>San Marco. Basilica patriarcale in Venezia: i mosaici, le iscrizioni, la Pala d’Oro</i> (1991); F. Ongania, <i>La basilica di San Marco in Venezia</i> (1881–93). L’elenco dei dogi, le date e le sintesi degli eventi derivano dalle voci di Wikipedia (it, en) sui singoli dogi, da controllare per lo studio.'
  }
};
