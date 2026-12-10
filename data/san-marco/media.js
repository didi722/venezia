/* Immagini, scene e aree cliccabili della Basilica di San Marco.
   Tutte le immagini sono di pubblico dominio (o CC0): vedi i crediti in `images` e il file CREDITS.md.
   Le coordinate delle aree (poly, pin) sono normalizzate 0–1 sull'immagine (x da sinistra, y dall'alto);
   per le aree sulla facciata si usano pixel dell'immagine e il helper px().
   Le aree sono tracciate a mano: sono indicative, non rilievi.                                       */
(function () {
  'use strict';
  const IMG = 'assets/img/san-marco/';
  const COMMONS = t => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(t.replace(/ /g, '_'));

  /* ——— immagini e crediti ——— */
  const images = {
    facciata1496: { file: 'facciata-1496.jpg', w: 1967, h: 1043, year: 1496, kind: 'Dipinto',
      title: 'Processione in piazza San Marco (particolare della facciata)', author: 'Gentile Bellini', date: '1496', license: 'Pubblico dominio',
      holder: 'Gallerie dell’Accademia, Venezia', source: COMMONS('Accademia - Procession in piazza San Marco by Gentile Bellini.jpg'),
      note: 'Ritaglio della sola facciata. Mostra i mosaici medievali poi sostituiti, i cavalli sulla loggia e il coronamento gotico appena finito.' },
    piazza1723: { file: 'piazza-1723.jpg', w: 1920, h: 1492, year: 1723, kind: 'Dipinto',
      title: 'Piazza San Marco guardando a est verso la basilica e il campanile', author: 'Canaletto (Giovanni Antonio Canal)', date: 'ca. 1723–24', license: 'Pubblico dominio',
      holder: 'Royal Collection (RCIN 405934)', source: COMMONS('Canaletto (Venice 1697-Venice 1768) - Piazza San Marco looking East towards the Basilica and the Campanile - RCIN 405934 - Royal Collection.jpg') },
    piazza1895: { file: 'piazza-1895.jpg', w: 1800, h: 2455, year: 1895, kind: 'Fotocromia',
      title: 'Concerto di domenica in piazza San Marco', author: 'Photochrom Print Collection', date: 'tra il 1890 e il 1900', license: 'Pubblico dominio',
      holder: 'Library of Congress (LCCN 2001701002)', source: COMMONS('Concert in St. Mark\'s Place, Venice, Italy-LCCN2001701002.jpg'),
      note: 'Ritaglio dei bordi. È l’immagine fotografica libera più recente della basilica trovata: il campanile è quello poi crollato nel 1902.' },
    genesi: { file: 'cupola-genesi.jpg', w: 850, h: 870, year: 1225, kind: 'Mosaico',
      title: 'Cupola della Creazione (Genesi), atrio', author: 'Maestranze musive veneziane (ignote)', date: 'ca. 1210–1230', license: 'Pubblico dominio',
      holder: 'Web Gallery of Art (WGA 16274)', source: COMMONS('Unknown artist - Cupola of Genesis - WGA16274.jpg') },
    ascensione: { file: 'cupola-ascensione.jpg', w: 1000, h: 942, year: 1180, kind: 'Mosaico',
      title: 'Cupola dell’Ascensione', author: 'Maestranze musive (ignote)', date: '1150–1200', license: 'Pubblico dominio',
      holder: 'Web Gallery of Art (WGA 16265)', source: COMMONS('Unknown artist - Dome of the Ascension - WGA16265.jpg') },
    pentecoste: { file: 'cupola-pentecoste.jpg', w: 1592, h: 1190, year: 1130, kind: 'Mosaico · diapositiva',
      title: 'Mosaico della cupola di San Marco (cupola della Pentecoste)', author: 'Henry A. Millon', date: 'prima del 1976', license: 'Pubblico dominio (secondo Wikimedia Commons)',
      holder: 'Archivio Accademia delle Scienze di Torino, Millon 48 13 252', source: COMMONS('Mosaico della cupola di San Marco, prima del 1976 - Archivio Accademia delle Scienze Torino, Millon 48 13 252.jpg'),
      note: 'Diapositiva ritagliata dalla cornice nera.' },
    pentecosteDett: { file: 'cupola-pentecoste-dettaglio.jpg', w: 1920, h: 1625, year: 1130, kind: 'Mosaico · dettaglio',
      title: 'Cupola della Pentecoste: Pietro e Paolo', author: 'Foto di Zairon, ritaglio e correzione colore di Venicescapes', date: '2021', license: 'Pubblico dominio (secondo Wikimedia Commons)',
      holder: '—', source: COMMONS('St Mark\'s Basilica-Dome of Pentecost-Peter and Paul.jpg') },
    palaIncisione: { file: 'pala-d-oro-incisione.jpg', w: 3000, h: 2130, year: 1831, kind: 'Incisione',
      title: 'La Pala d’Oro, collocata sul Maggior Altare della Basilica di S. Marco (tavola XV)', author: 'Dionisio Moretti', date: '1831', license: 'Pubblico dominio',
      holder: 'da «Pianta, prospetti… di Piazza San Marco» (Quadri–Moretti)', source: COMMONS('Quadri-Moretti, Piazza San Marco (1831), 15.jpg') },
    palaFoto: { file: 'pala-d-oro.jpg', w: 1920, h: 1633, year: 1343, kind: 'Fotografia',
      title: 'Pala d’Oro (particolare)', author: 'Autore ignoto', date: 'n. d.', license: 'Pubblico dominio (secondo Wikimedia Commons)',
      holder: '—', source: COMMONS('Pala d\'oro, GD018329.jpg') },
    navata: { file: 'navata-stereoscopia-1900.jpg', w: 723, h: 742, year: 1900, kind: 'Stereoscopia colorata',
      title: 'Interno di San Marco, navata, lato sinistro', author: 'Editore ignoto', date: 'ca. 1900–1940', license: 'CC0',
      holder: 'Rijksmuseum (RP-F-F07332)', source: COMMONS('Interieur van de Basiliek van San Marco te Venetië Interior of St. Marco, Nave, left hand, Venice (titel op object), RP-F-F07332.jpg'),
      note: 'Metà sinistra della carta stereoscopica. Bassa risoluzione.' },
    traslazione: { file: 'lunetta-traslazione.jpg', w: 850, h: 934, year: 1265, kind: 'Mosaico',
      title: 'Traslazione del corpo di san Marco nella basilica (particolare)', author: 'Maestranze musive (ignote)', date: 'ca. 1260', license: 'Pubblico dominio',
      holder: 'Web Gallery of Art (WGA 16273)', source: COMMONS('Unknown artist - Translation of the Body of St Mark to the Basilica (detail) - WGA16273.jpg') },
    campanile1902: { file: 'campanile-1902.jpg', w: 1772, h: 1306, year: 1902, kind: 'Fotografia',
      title: 'Le macerie del campanile di San Marco', author: 'Autore ignoto', date: '14 luglio 1902', license: 'Pubblico dominio',
      holder: '—', source: COMMONS('Ruins of St Mark\'s Campanile.jpg') }
  };
  for (const k in images) { images[k].id = k; images[k].src = IMG + images[k].file; }

  /* ——— helper di disegno delle aree ——— */
  const px = (img, pts) => pts.map(p => [p[0] / img.w, p[1] / img.h]);
  const rect = (img, x0, y0, x1, y1) => px(img, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  /* arco a tutto sesto: base yb, sommità yt */
  const arch = (img, x0, x1, yb, yt, n) => {
    n = n || 14; const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2, ry = yb - yt - 0;
    const pts = [[x0, yb]];
    for (let i = 0; i <= n; i++) { const a = Math.PI - (Math.PI * i) / n; pts.push([cx + rx * Math.cos(a), yb - Math.min(ry, rx) * 0 - ry * Math.sin(a)]); }
    pts.push([x1, yb]);
    return px(img, pts);
  };

  /* ——— facciata nel 1496 (Bellini) ——— */
  const B = images.facciata1496;
  const bellini = [
    { key: 'b-alipio', item: 'f-alipio', label: 'Lunetta di Sant’Alipio', poly: arch(B, 262, 452, 702, 590) },
    { key: 'b-ricci', item: 'f-ricci', label: 'Lunetta della Venerazione del corpo', poly: arch(B, 500, 697, 702, 590) },
    { key: 'b-giud', item: 'f-giudizio', label: 'Lunetta centrale', poly: arch(B, 815, 1138, 697, 548) },
    { key: 'b-arrivo', item: 'f-arrivo', label: 'Lunetta dell’arrivo del corpo', poly: arch(B, 1222, 1402, 702, 592) },
    { key: 'b-traf', item: 'f-trafugamento', label: 'Lunetta del trafugamento', poly: arch(B, 1470, 1667, 702, 590) },
    { key: 'b-arconi', item: 'f-arco2', label: 'Portale maggiore: gli arconi', poly: arch(B, 846, 1082, 815, 680) },
    { key: 'b-cavalli', item: 'f-cavalli', label: 'I cavalli di San Marco', poly: rect(B, 800, 412, 1122, 502) },
    { key: 'b-loggia', item: 'f-loggia', label: 'La loggia', poly: rect(B, 80, 502, 800, 548) },
    { key: 'b-loggia2', item: 'f-loggia', label: 'La loggia', poly: rect(B, 1122, 502, 1870, 548) },
    { key: 'b-up1', item: 'f-up1', label: 'Lunetta superiore (sinistra)', poly: arch(B, 315, 515, 436, 330) },
    { key: 'b-up2', item: 'f-up2', label: 'Lunetta superiore', poly: arch(B, 525, 745, 436, 335) },
    { key: 'b-up3', item: 'f-up3', label: 'Lunetta superiore', poly: arch(B, 1175, 1385, 440, 335) },
    { key: 'b-up4', item: 'f-up4', label: 'Lunetta superiore (destra)', poly: arch(B, 1405, 1612, 442, 335) },
    { key: 'b-fin', item: 'f-finestra', label: 'Il grande arco con il leone di san Marco', poly: arch(B, 806, 1146, 492, 270) },
    { key: 'b-sm', item: 'f-sanmarco', label: 'Statua di san Marco', poly: rect(B, 925, 10, 1005, 135) },
    { key: 'b-ed1', item: 'f-edicole', label: 'Edicole con statue', poly: rect(B, 482, 225, 562, 365) },
    { key: 'b-ed2', item: 'f-edicole', label: 'Edicole con statue', poly: rect(B, 1112, 232, 1188, 362) },
    { key: 'b-ed3', item: 'f-edicole', label: 'Edicole con statue', poly: rect(B, 1378, 250, 1448, 362) },
    { key: 'b-gue', item: 'f-guerrieri', label: 'Statue sui colmi degli archi', poly: rect(B, 232, 165, 398, 300) },
    { key: 'b-cup', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(B, 425, 0, 1510, 120), cls: 'soft' },
    { key: 'b-annunc', item: 'f-annunc', label: 'Rilievi: la Vergine e l’arcangelo Gabriele', poly: rect(B, 450, 560, 492, 625) },
    { key: 'b-annunc2', item: 'f-annunc', label: 'Rilievi: la Vergine e l’arcangelo Gabriele', poly: rect(B, 1416, 560, 1458, 622) },
    { key: 'b-santi', item: 'f-santi', label: 'Rilievi: san Demetrio e san Giorgio', poly: rect(B, 716, 575, 760, 630) },
    { key: 'b-enter', item: 'f-porta', label: 'Entra nella basilica', enter: 'atrio-genesi', poly: arch(B, 862, 1070, 935, 790) }
  ];

  /* ——— piazza nel 1723 (Canaletto) e nel 1895 (fotocromia) ——— */
  const C = images.piazza1723, P = images.piazza1895;
  const canaletto = [
    { key: 'c-bas', label: 'Basilica di San Marco · entra', enter: 'atrio-genesi', poly: px(C, [[628, 1105], [740, 800], [960, 790], [980, 770], [1100, 790], [1260, 800], [1345, 1090], [1330, 1260], [660, 1260]]) },
    { key: 'c-camp', item: 'campanile', label: 'Il campanile', poly: px(C, [[1330, 700], [1370, 280], [1400, 25], [1415, 25], [1470, 620], [1490, 1010], [1500, 1280], [1300, 1280]]) }
  ];
  const photochrom = [
    { key: 'p-bas', label: 'Basilica di San Marco · entra', enter: 'atrio-genesi', poly: px(P, [[560, 1250], [700, 1090], [820, 1070], [1000, 1070], [1100, 1180], [1185, 1300], [1185, 1560], [565, 1560]]) },
    { key: 'p-camp', item: 'campanile', label: 'Il campanile (crollato nel 1902)', poly: px(P, [[1160, 1600], [1200, 560], [1270, 520], [1330, 40], [1360, 40], [1390, 520], [1420, 560], [1440, 1600]]) }
  ];

  /* ——— scene esterne in ordine di epoca: la prima valida per l'anno vince ——— */
  const exterior = [
    { id: 'recon', from: 800, to: 1495, kind: 'recon', title: 'Ricostruzione schematica', caption: 'Prima del 1496 non resta nessuna immagine della facciata: questo è un disegno schematico ricostruito sui dati dell’atlante.' },
    { id: 'e1496', from: 1496, to: 1722, kind: 'img', image: 'facciata1496', hot: bellini, caption: 'Gentile Bellini, 1496: la facciata con i mosaici medievali, i cavalli sulla loggia e il coronamento gotico.' },
    { id: 'e1723', from: 1723, to: 1894, kind: 'img', image: 'piazza1723', hot: canaletto, caption: 'Canaletto, ca. 1723: la basilica vista dalla piazza, con il campanile e le Procuratie.' },
    { id: 'e1895', from: 1895, to: 2026, kind: 'img', image: 'piazza1895', hot: photochrom, view: [.5, .56, 2.1], caption: 'Fotocromia, 1890–1900: l’immagine fotografica libera più recente. Il campanile qui è ancora quello crollato nel 1902.' }
  ];

  /* ——— scene fotografiche interne ———
     item: scheda collegata · pin: [x,y] normalizzati · t: testo breve mostrato nella barra */
  const A = images.ascensione, G = images.genesi, PE = images.pentecoste, PI = images.palaIncisione;
  const scenes = {
    'atrio-genesi': {
      title: 'Cupola della Creazione', sub: 'Atrio · ca. 1220–1230', item: 'atrio-genesi', image: 'genesi', kmax: 7, plan: [44.5, 70.25], next: 'navata',
      hot: [
        { key: 'g1', pin: [.50, .50], r: .08, label: 'Il disco centrale', t: 'Al centro un grande disco d’oro: da qui le tre fasce concentriche si leggono verso l’esterno.' },
        { key: 'g2', pin: [.27, .54], r: .1, label: 'Lo Spirito sulle acque', t: 'Sulla sinistra, sopra le acque, una colomba: l’inizio del racconto della creazione.' },
        { key: 'g3', pin: [.43, .69], r: .09, label: 'Sole e luna', t: 'Il sole rosso e la luna scura nel settore in basso: la creazione dei luminari.' },
        { key: 'g4', pin: [.82, .64], r: .1, label: 'Gli animali', t: 'A destra gli animali, nella fascia mediana.' },
        { key: 'g5', pin: [.56, .86], r: .1, label: 'Il Creatore con gli angeli', t: 'Il Creatore ha il volto di Cristo giovane, il Logos. Il gruppo di angeli ricorda la rara benedizione del settimo giorno: sei angeli, uno per ogni giorno della creazione.' },
        { key: 'g6', pin: [.93, .88], r: .08, label: 'Adamo ed Eva', t: 'In basso a destra le ultime scene, fino alla cacciata dal Paradiso.' }
      ] },
    navata: {
      title: 'La navata sinistra', sub: 'Interno · stereoscopia di inizio Novecento', item: 'navata-nord', image: 'navata', kmax: 5, plan: [24.25, 57.5], prev: 'atrio-genesi', next: 'pentecoste',
      hot: [
        { key: 'n1', pin: [.50, .40], r: .1, label: 'Le arcate', t: 'Archi a tutto sesto su colonne di marmo: la navata è scandita da grandi pilastri e da colonne di spoglio.' },
        { key: 'n2', pin: [.74, .30], r: .1, label: 'Le gallerie', t: 'In alto si intravede la balaustra del matroneo, che gira attorno alle navate.' }
      ] },
    pentecoste: {
      title: 'Cupola della Pentecoste', sub: 'Navata · prima metà del XII sec.', item: 'pentecoste', image: 'pentecoste', kmax: 6, plan: [34, 56], prev: 'navata', next: 'ascensione',
      hot: [
        { key: 'p1', pin: [.40, .53], r: .07, label: 'L’etimasia e la colomba', t: 'Al centro il trono preparato con la colomba dello Spirito Santo: da qui scendono dodici raggi.' },
        { key: 'p2', pin: [.63, .42], r: .09, label: 'Gli apostoli', t: 'Dodici apostoli seduti in trono, ognuno sotto un raggio, con le lingue di fuoco sul capo.' },
        { key: 'p3', pin: [.80, .70], r: .09, label: 'I popoli, tra le finestre', t: 'Tra le finestre, a coppie, i popoli che a Gerusalemme udirono gli apostoli ciascuno nella propria lingua, con il nome scritto.' },
        { key: 'p4', pin: [.12, .08], r: .08, label: 'Angeli nei pennacchi', t: 'Nei pennacchi, ai quattro angoli, angeli.' },
        { key: 'p5', pin: [.43, .85], r: .08, label: 'Pietro e Paolo, da vicino', t: 'Due apostoli seduti, ripresi da vicino in una foto ad alta risoluzione.', to: 'pentecoste-dettaglio' }
      ] },
    'pentecoste-dettaglio': {
      title: 'Pietro e Paolo', sub: 'Cupola della Pentecoste · dettaglio', item: 'pentecoste', image: 'pentecosteDett', kmax: 5, plan: [34, 56], hidePlan: false, parent: 'pentecoste',
      hot: [
        { key: 'd1', pin: [.28, .22], r: .08, label: 'L’apostolo a sinistra', t: 'Barba corta, mano alzata e rotolo: il dettaglio mostra le tessere d’oro e di smalto, di pochi millimetri.' },
        { key: 'd2', pin: [.76, .24], r: .08, label: 'L’apostolo a destra', t: 'Un apostolo con il libro chiuso sulle ginocchia, seduto su un trono riccamente ornato.' },
        { key: 'd3', pin: [.16, .93], r: .05, label: 'Iscrizione', t: 'In basso, a sinistra, parte dell’iscrizione dei popoli della terra («…MIA»).' }
      ] },
    ascensione: {
      title: 'Cupola dell’Ascensione', sub: 'Crociera · seconda metà del XII sec.', item: 'ascensione', image: 'ascensione', kmax: 6, plan: [34, 36.5], prev: 'pentecoste', next: 'pala',
      hot: [
        { key: 'a1', pin: [.50, .50], r: .08, label: 'Cristo sull’arcobaleno', t: 'Al vertice Cristo seduto sull’arcobaleno, in un cerchio di stelle sorretto da quattro angeli.' },
        { key: 'a2', pin: [.235, .50], r: .06, label: 'La Vergine', t: 'La Vergine, tra due angeli, in veste blu.' },
        { key: 'a3', pin: [.60, .74], r: .08, label: 'Gli apostoli', t: 'I dodici apostoli, separati da alberi, sotto la scena centrale.' },
        { key: 'a4', pin: [.20, .73], r: .06, label: 'Le Virtù', t: 'Tra le finestre sedici figure femminili: le Virtù e le Beatitudini.' },
        { key: 'a5', pin: [.14, .09], r: .07, label: 'Un evangelista', t: 'Nei pennacchi i quattro evangelisti che scrivono, seduti sopra le personificazioni dei quattro fiumi del Paradiso.' },
        { key: 'a6', pin: [.83, .10], r: .07, label: 'Un evangelista', t: 'Nei pennacchi i quattro evangelisti che scrivono, seduti sopra le personificazioni dei quattro fiumi del Paradiso.' },
        { key: 'a7', pin: [.09, .90], r: .07, label: 'Un evangelista', t: 'Nei pennacchi i quattro evangelisti che scrivono, seduti sopra le personificazioni dei quattro fiumi del Paradiso.' },
        { key: 'a8', pin: [.86, .88], r: .07, label: 'Un evangelista', t: 'Nei pennacchi i quattro evangelisti che scrivono, seduti sopra le personificazioni dei quattro fiumi del Paradiso.' }
      ] },
    pala: {
      title: 'La Pala d’Oro', sub: 'Altare maggiore · incisione del 1831', item: 'pala', image: 'palaIncisione', kmax: 7, plan: [34, 12.3], prev: 'ascensione',
      hot: [
        { key: 'l1', pin: [.529, .607], r: .1, label: 'Cristo in trono con i quattro evangelisti', t: 'Al centro Cristo in trono nella mandorla, con i quattro evangelisti nei tondi agli angoli.' },
        { key: 'l2', pin: [.474, .19], r: .06, label: 'L’arcangelo Michele', t: 'Nel registro superiore, al centro, l’arcangelo entro un quadrilobo.' },
        { key: 'l3', pin: [.144, .185], r: .05, label: 'Ingresso a Gerusalemme', t: 'Registro superiore: il ciclo delle feste di Cristo comincia a sinistra con l’ingresso a Gerusalemme.' },
        { key: 'l4', pin: [.345, .185], r: .05, label: 'Crocifissione', t: 'Registro superiore: la Crocifissione, terza scena da sinistra.' },
        { key: 'l5', pin: [.756, .185], r: .05, label: 'Pentecoste', t: 'Registro superiore, a destra del centro: la Pentecoste (tra l’Ascensione e la Dormizione).' },
        { key: 'l6', pin: [.27, .50], r: .08, label: 'Gli angeli', t: 'Sotto il registro superiore, due file di angeli ai lati del Cristo.' },
        { key: 'l7', pin: [.17, .67], r: .09, label: 'Santi sotto archi gotici', t: 'Figure di santi in nicchie sormontate da archi gotici: la cornice gotica è del 1343–45.' }
      ] },
  };
  for (const k in scenes) { scenes[k].id = k; }

  /* ——— quale scena si apre per ogni scheda ——— */
  const itemScene = { 'atrio-genesi': 'atrio-genesi', 'navata-nord': 'navata', pentecoste: 'pentecoste', ascensione: 'ascensione', pala: 'pala', altare: 'pala' };
  /* immagini mostrate in testa alla scheda */
  const itemImages = {
    'f-alipio': ['traslazione'], campanile: ['campanile1902'], pala: ['palaFoto'], pentecoste: ['pentecosteDett'], 'f-giudizio': [], 'f-cavalli': []
  };

  window.SM_MEDIA = { images, exterior, scenes, itemScene, itemImages, home: 'e1895' };
})();
