/* Immagini, scene e aree cliccabili della Basilica di San Marco.
   Tutte le immagini sono di pubblico dominio (o CC0): vedi i crediti in `images` e il file CREDITS.md.
   Le coordinate delle aree (poly, pin) sono normalizzate 0–1 sull'immagine (x da sinistra, y dall'alto);
   per le aree sulla facciata si usano pixel dell'immagine e il helper px().
   Le aree sono tracciate a mano: sono indicative, non rilievi.                                       */
(function () {
  'use strict';
  const IMG = 'assets/img/san-marco/';
  const OWN = 'https://github.com/didi722/venezia/tree/main/assets/img/san-marco';
  const COMMONS = t => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(t.replace(/ /g, '_'));
  /* Commons: licenza di default + pagina del file */
  const CM = (title, o) => Object.assign({ license: 'Pubblico dominio', source: COMMONS(title) }, o);
  /* Ongania, «La basilica di San Marco in Venezia illustrata nella storia e nell’arte» (1881–93), copia digitalizzata della BYU su Internet Archive */
  const ARCH = (vol, leaf) => 'https://archive.org/details/labasilicadisanm' + vol + 'onga/page/n' + leaf + '/mode/1up';
  const ONGNOTE = 'Tavola senza didascalia: il soggetto è identificato da noi e può essere impreciso.';
  const ONG = (vol, leaf, file, w, h, theme, title, note) => ({
    file, w, h, year: 1886, kind: 'Eliotipia', theme, title, author: 'Ferdinando Ongania (ed.), eliotipia di C. Jacobi', date: '1881–1893',
    license: 'Pubblico dominio', holder: 'Internet Archive · copia della Brigham Young University', source: ARCH(vol, leaf),
    note: note ? note + ' ' + ONGNOTE : ONGNOTE
  });
  const ONGPAV = (leaf, file, w, h, title) => Object.assign(ONG('04', leaf, file, w, h, 'pav', title, 'Cromolitografia dal volume sui pavimenti.'), { kind: 'Cromolitografia', year: 1884 });
  const MUSIVI = 'Maestranze musive (ignote)';

  /* temi della Fototeca */
  const themes = [
    { id: 'fac', n: 'Facciata, piazza e campanile' },
    { id: 'det', n: 'Scultura e dettagli esterni' },
    { id: 'mos', n: 'Mosaici' },
    { id: 'int', n: 'Interni, arredi e vedute' },
    { id: 'pav', n: 'Pavimento' }
  ];

  /* ——— immagini e crediti ——— */
  const images = {
    facciata1496: { file: 'facciata-1496.jpg', w: 1967, h: 1043, year: 1496, kind: 'Dipinto', theme: 'fac',
      title: 'Processione in piazza San Marco (particolare della facciata)', author: 'Gentile Bellini', date: '1496', license: 'Pubblico dominio',
      holder: 'Gallerie dell’Accademia, Venezia', source: COMMONS('Accademia - Procession in piazza San Marco by Gentile Bellini.jpg'),
      note: 'Ritaglio della sola facciata. Mostra i mosaici medievali poi sostituiti, i cavalli sulla loggia e il coronamento gotico appena finito.' },
    piazza1723: { file: 'piazza-1723.jpg', w: 1920, h: 1492, year: 1723, kind: 'Dipinto', theme: 'fac',
      title: 'Piazza San Marco guardando a est verso la basilica e il campanile', author: 'Canaletto (Giovanni Antonio Canal)', date: 'ca. 1723–24', license: 'Pubblico dominio',
      holder: 'Royal Collection (RCIN 405934)', source: COMMONS('Canaletto (Venice 1697-Venice 1768) - Piazza San Marco looking East towards the Basilica and the Campanile - RCIN 405934 - Royal Collection.jpg') },
    piazza1895: { file: 'piazza-1895.jpg', w: 1800, h: 2455, year: 1895, kind: 'Fotocromia', theme: 'fac',
      title: 'Concerto di domenica in piazza San Marco', author: 'Photochrom Print Collection', date: 'tra il 1890 e il 1900', license: 'Pubblico dominio',
      holder: 'Library of Congress (LCCN 2001701002)', source: COMMONS('Concert in St. Mark\'s Place, Venice, Italy-LCCN2001701002.jpg'),
      note: 'Ritaglio dei bordi. Il campanile è quello poi crollato nel 1902.' },
    facciata2026: { file: 'facciata-2026.jpg', w: 2000, h: 1146, year: 2026, kind: 'Fotografia', theme: 'fac',
      title: 'La facciata di San Marco oggi', author: 'Davide Tomio', date: '29 agosto 2026', license: 'CC0',
      holder: 'Foto originale del progetto', source: OWN,
      note: 'Ritaglio: tolta la fascia di piazza in primo piano. I cavalli sulla loggia sono le copie del 1982.' },
    piazza2026: { file: 'piazza-2026.jpg', w: 2000, h: 1100, year: 2026, kind: 'Fotografia', theme: 'fac',
      title: 'La basilica e il campanile dalla piazza, oggi', author: 'Davide Tomio', date: '29 agosto 2026', license: 'CC0',
      holder: 'Foto originale del progetto', source: OWN,
      note: 'Ritaglio: tolta la fascia di piazza in primo piano.' },
    genesi: { file: 'cupola-genesi.jpg', w: 850, h: 870, year: 1225, kind: 'Mosaico', theme: 'mos',
      title: 'Cupola della Creazione (Genesi), atrio', author: 'Maestranze musive veneziane (ignote)', date: 'ca. 1210–1230', license: 'Pubblico dominio',
      holder: 'Web Gallery of Art (WGA 16274)', source: COMMONS('Unknown artist - Cupola of Genesis - WGA16274.jpg') },
    ascensione: { file: 'cupola-ascensione.jpg', w: 1000, h: 942, year: 1180, kind: 'Mosaico', theme: 'mos',
      title: 'Cupola dell’Ascensione', author: 'Maestranze musive (ignote)', date: '1150–1200', license: 'Pubblico dominio',
      holder: 'Web Gallery of Art (WGA 16265)', source: COMMONS('Unknown artist - Dome of the Ascension - WGA16265.jpg') },
    pentecoste: { file: 'cupola-pentecoste.jpg', w: 1592, h: 1190, year: 1130, kind: 'Mosaico · diapositiva', theme: 'mos',
      title: 'Mosaico della cupola di San Marco (cupola della Pentecoste)', author: 'Henry A. Millon', date: 'prima del 1976', license: 'Pubblico dominio (secondo Wikimedia Commons)',
      holder: 'Archivio Accademia delle Scienze di Torino, Millon 48 13 252', source: COMMONS('Mosaico della cupola di San Marco, prima del 1976 - Archivio Accademia delle Scienze Torino, Millon 48 13 252.jpg'),
      note: 'Diapositiva ritagliata dalla cornice nera.' },
    pentecosteDett: { file: 'cupola-pentecoste-dettaglio.jpg', w: 1920, h: 1625, year: 1130, kind: 'Mosaico · dettaglio', theme: 'mos',
      title: 'Cupola della Pentecoste: Pietro e Paolo', author: 'Foto di Zairon, ritaglio e correzione colore di Venicescapes', date: '2021', license: 'Pubblico dominio (secondo Wikimedia Commons)',
      holder: '—', source: COMMONS('St Mark\'s Basilica-Dome of Pentecost-Peter and Paul.jpg') },
    palaIncisione: { file: 'pala-d-oro-incisione.jpg', w: 3000, h: 2130, year: 1831, kind: 'Incisione', theme: 'int',
      title: 'La Pala d’Oro, collocata sul Maggior Altare della Basilica di S. Marco (tavola XV)', author: 'Dionisio Moretti', date: '1831', license: 'Pubblico dominio',
      holder: 'da «Pianta, prospetti… di Piazza San Marco» (Quadri–Moretti)', source: COMMONS('Quadri-Moretti, Piazza San Marco (1831), 15.jpg') },
    palaFoto: { file: 'pala-d-oro.jpg', w: 1920, h: 1633, year: 1343, kind: 'Fotografia', theme: 'int',
      title: 'Pala d’Oro (particolare)', author: 'Autore ignoto', date: 'n. d.', license: 'Pubblico dominio (secondo Wikimedia Commons)',
      holder: '—', source: COMMONS('Pala d\'oro, GD018329.jpg'), note: 'Diapositiva in bianco e nero.' },
    palaColore: { file: 'pala-d-oro-colore.jpg', w: 2000, h: 1500, year: 2005, kind: 'Fotografia a colori', theme: 'int',
      title: 'La Pala d’Oro (parte centrale)', author: 'Ptyx', date: '2005', license: 'Pubblico dominio',
      holder: '—', source: COMMONS('Pala D\'OroII.jpg'),
      note: 'Veduta obliqua: non mostra tutta la pala. Il riquadro chiaro a reticolo è il riflesso di una finestra sul metallo lucido.' },
    navata: { file: 'navata-stereoscopia-1900.jpg', w: 723, h: 742, year: 1900, kind: 'Stereoscopia colorata', theme: 'int',
      title: 'Interno di San Marco, navata, lato sinistro', author: 'Editore ignoto', date: 'ca. 1900–1940', license: 'CC0',
      holder: 'Rijksmuseum (RP-F-F07332)', source: COMMONS('Interieur van de Basiliek van San Marco te Venetië Interior of St. Marco, Nave, left hand, Venice (titel op object), RP-F-F07332.jpg'),
      note: 'Metà sinistra della carta stereoscopica. Bassa risoluzione.' },
    campanile1902: { file: 'campanile-1902.jpg', w: 1772, h: 1306, year: 1902, kind: 'Fotografia', theme: 'fac',
      title: 'Le macerie del campanile di San Marco', author: 'Autore ignoto', date: '14 luglio 1902', license: 'Pubblico dominio',
      holder: '—', source: COMMONS('Ruins of St Mark\'s Campanile.jpg') },

    /* — facciata, piazza e campanile (nuove) — */
    hallwylBasilica: CM('Fotografi av Basilica S. Marco i Venedig - Hallwylska museet - 103010.tif', { file: 'basilica-1880.jpg', w: 1852, h: 1398, year: 1880, kind: 'Fotografia', theme: 'fac',
      title: 'La basilica di San Marco', author: 'Autore ignoto', date: '1880–1881', holder: 'Hallwylska museet, Stoccolma (inv. 103010)',
      note: 'Ritagliata dal cartoncino di montaggio. È la più antica fotografia d’insieme della facciata tra quelle raccolte qui: la lunetta centrale è già il Giudizio rifatto nel 1836.' }),
    hallwylPiazza: CM('Fotografi över Markusplatsen, Venedig - Hallwylska museet - 107357.tif', { file: 'piazza-1883.jpg', w: 1808, h: 1422, year: 1883, kind: 'Fotografia', theme: 'fac',
      title: 'Piazza San Marco', author: 'Autore ignoto', date: '1883', holder: 'Hallwylska museet, Stoccolma (inv. 107357)',
      note: 'Ritagliata dal cartoncino di montaggio. Si vede il campanile prima del crollo del 1902.' }),
    brutailsPiazza: CM('Basilique Saint-Marc de Venise - J-A Brutails - Université Bordeaux Montaigne - 1348.jpg', { file: 'brutails-piazza.jpg', w: 1173, h: 1609, year: 1900, kind: 'Fotografia', theme: 'fac',
      title: 'La piazza con il campanile e la basilica sullo sfondo', author: 'Jean-Auguste Brutails', date: 'n. d. (prima del 1902)', holder: 'Université Bordeaux Montaigne (inv. 1348)',
      note: 'Ritagliata dal cartoncino. Il campanile è quello crollato il 14 luglio 1902.' }),
    ruskinPiazzetta: CM('Piazzetta and St Marks Venice Ruskin.jpg', { file: 'ruskin-1835.jpg', w: 1280, h: 974, year: 1835, kind: 'Disegno', theme: 'fac',
      title: 'La Piazzetta e San Marco', author: 'John Ruskin', date: 'ca. 1835', holder: '—', note: 'Titolo su Commons: «Piazzetta and St Marks Venice». Disegno giovanile.' }),
    ruskinAngolo: CM('North West Angle of the façade St Mark Ruskin.jpg', { file: 'ruskin-angolo-nord-ovest.jpg', w: 1163, h: 1800, year: 1851, kind: 'Disegno', theme: 'fac',
      title: 'L’angolo nord-ovest della facciata', author: 'John Ruskin', date: 'metà XIX sec.', holder: '—', note: 'Titolo su Commons: «North West Angle of the façade St Mark».' }),
    ruskinSud: CM('The South Side of St Mark Ruskin.jpg', { file: 'ruskin-fianco-sud.jpg', w: 867, h: 1800, year: 1877, kind: 'Disegno', theme: 'fac',
      title: 'Il fianco sud', author: 'John Ruskin', date: 'XIX sec.', holder: '—', note: 'Titolo su Commons: «The South Side of St Mark».' }),
    ruskinPart: CM('Part of St Mark Venice Ruskin.jpg', { file: 'ruskin-portale.jpg', w: 1220, h: 1800, year: 1877, kind: 'Disegno', theme: 'fac',
      title: 'Una parte della facciata', author: 'John Ruskin', date: 'XIX sec.', holder: '—', note: 'Titolo su Commons: «Part of St Mark, Venice».' }),
    ruskinPorch: CM('North West Porch of St Mark.jpg', { file: 'ruskin-portico-nord-ovest.jpg', w: 1280, h: 1069, year: 1851, kind: 'Disegno', theme: 'fac',
      title: 'Il portale nord-ovest', author: 'John Ruskin', date: 'metà XIX sec.', holder: '—', note: 'Titolo su Commons: «North West Porch of St Mark».' }),
    phcColonne: CM('Columns of St. Mark\'s Church, Venice, Italy-LCCN2001701001.jpg', { file: 'fotocromia-pilastri-tetrarchi.jpg', w: 1264, h: 935, year: 1895, kind: 'Fotocromia', theme: 'fac',
      title: 'I pilastri acritani e i Tetrarchi', author: 'Photochrom Print Collection', date: 'tra il 1890 e il 1900', holder: 'Library of Congress (LCCN 2001701001)',
      note: 'Titolo originale: «Columns of St. Mark’s Church». Al centro i pilastri acritani; in basso a destra, tagliati dal bordo, i Tetrarchi.' }),

    /* — esterno: stampe, fotografie e fotocromie aggiunte per muoversi attorno alla basilica — */
    facciata1831: CM('Quadri-Moretti, Piazza San Marco (1831), 04.jpg', { file: 'facciata-1831.jpg', w: 3200, h: 1662, year: 1831, kind: 'Incisione', theme: 'fac',
      title: 'La basilica di San Marco, facciata ovest (tavola IV)', author: 'Dionisio Moretti', date: '1831', holder: 'da «Pianta, prospetti… di Piazza San Marco» (Quadri–Moretti)',
      note: 'Le scritte in basso nominano ciò che sta attorno: Piazzetta dei Leoni, Patriarcato, chiesa di San Basso, Pietra del Bando, gruppo di porfido, colonne acritane.' }),
    campanile1831: CM('Quadri-Moretti, Piazza San Marco (1831), 12.jpg', { file: 'campanile-1831.jpg', w: 1169, h: 1920, year: 1831, kind: 'Incisione', theme: 'fac',
      title: 'Il campanile di San Marco: prospetto, sezione e piante (tavola XII)', author: 'Dionisio Moretti', date: '1831', holder: 'da «Pianta, prospetti… di Piazza San Marco» (Quadri–Moretti)',
      note: 'Prospetto del lato della loggia, spaccato, pianta della cella delle campane e pianta a terra: la torre com’era prima del crollo del 1902.' }),
    campanileFoto: CM('St. Mark\'s Place, with campanile, Venice, Italy-LCCN2001701007.jpg', { file: 'campanile-fotocromia.jpg', w: 1312, h: 1800, year: 1895, kind: 'Fotocromia', theme: 'fac',
      title: 'Piazza San Marco con il campanile', author: 'Photochrom Print Collection', date: 'tra il 1890 e il 1900', holder: 'Library of Congress (LCCN 2001701007)',
      note: 'Titolo originale: «St. Mark’s Place, with campanile». Il campanile è quello antico, crollato nel 1902. Ritaglio dei bordi.' }),
    piazzetta1895: CM('St. Mark\'s Place with campanile, Venice, Italy-LCCN2001701008.jpg', { file: 'piazzetta-fotocromia.jpg', w: 1340, h: 1770, year: 1895, kind: 'Fotocromia', theme: 'fac',
      title: 'La Piazzetta e il campanile dal bacino', author: 'Photochrom Print Collection', date: 'tra il 1890 e il 1900', holder: 'Library of Congress (LCCN 2001701008)',
      note: 'Titolo su Commons: «St. Mark’s Place with campanile»; nella stampa: «Piazzetta di San Marco». A sinistra il campanile antico, a destra Palazzo Ducale, in fondo la basilica. Ritaglio dei bordi.' }),
    angoloSud1895: CM('Clock tower, St. Mark\'s, and Doges\' Palace, Piazzetta di San Marco, Venice, Italy-LCCN2001701080.jpg', { file: 'angolo-sud-fotocromia.jpg', w: 1848, h: 1348, year: 1895, kind: 'Fotocromia', theme: 'fac',
      title: 'La facciata dall’angolo sud-ovest della piazza', author: 'Photochrom Print Collection', date: 'tra il 1890 e il 1900', holder: 'Library of Congress (LCCN 2001701080)',
      note: 'Titolo su Commons: «Clock tower, St. Mark’s, and Doges’ Palace, Piazzetta di San Marco». A sinistra la Torre dell’Orologio, a destra Palazzo Ducale. Ritaglio dei bordi.' }),
    fiancoSud1876: CM('Venice. Southern Façade of St. Mark\'s Cathedral and the Doge\'s Palace (3611946110).jpg', { file: 'fianco-sud-1876.jpg', w: 1920, h: 1470, year: 1876, kind: 'Fotografia', theme: 'fac',
      title: 'L’angolo sud-ovest e il fianco sud, con Palazzo Ducale', author: 'Autore ignoto', date: '1876', license: 'Pubblico dominio', holder: 'Cornell University Library (Flickr Commons: «nessuna restrizione»)',
      note: 'Titolo originale: «Venice. Southern Façade of St. Mark’s Cathedral and the Doge’s Palace». Fotografia all’albumina; a destra l’angolo di Palazzo Ducale con la Porta della Carta.' }),
    lunGiudizio2026: { file: 'lunetta-giudizio-2026.jpg', w: 1040, h: 580, year: 2026, kind: 'Fotografia', theme: 'mos',
      title: 'Lunetta centrale: il Giudizio universale', author: 'Davide Tomio', date: '29 agosto 2026', license: 'CC0',
      holder: 'Foto originale del progetto', source: OWN,
      note: 'Particolare ingrandito dalla fotografia della facciata: la risoluzione è quella di una veduta d’insieme. Mosaico del 1836 su cartone di Lattanzio Querena.' },
    lunGiudizio1880: CM('Fotografi av Basilica S. Marco i Venedig - Hallwylska museet - 103010.tif', { file: 'lunetta-giudizio-1880.jpg', w: 930, h: 480, year: 1880, kind: 'Fotografia', theme: 'mos',
      title: 'Lunetta centrale: il Giudizio universale, come appariva nel 1880', author: 'Autore ignoto', date: '1880–1881', holder: 'Hallwylska museet, Stoccolma (inv. 103010)',
      note: 'Particolare ingrandito dalla fotografia d’insieme della facciata; il palo di una bandiera attraversa l’immagine.' }),
    lunTraslazione: CM('Transportation of the body of St Mark - St Mark\'s Basilica n01.jpg', { file: 'lunetta-traslazione.jpg', w: 1920, h: 1275, year: 1265, kind: 'Fotografia', theme: 'mos',
      title: 'Lunetta di Sant’Alipio: la traslazione del corpo di san Marco nella basilica', author: 'Marie-Lan Nguyen (Jastrow)', date: 'mosaico ca. 1265–1270; foto 2013', holder: 'Wikimedia Commons',
      note: 'Il solo mosaico medievale rimasto sulla facciata: dietro la processione la basilica com’era nel Duecento. L’iscrizione in latino corre lungo l’arco.' }),
    lunVenerazione: CM('St Mark venerated by Venetian magistrates St Mark\'s Basilica n01.jpg', { file: 'lunetta-venerazione.jpg', w: 1920, h: 1275, year: 1728, kind: 'Fotografia', theme: 'mos',
      title: 'Lunetta della Venerazione del corpo di san Marco', author: 'Marie-Lan Nguyen (Jastrow)', date: 'mosaico 1728; foto 2013', holder: 'Wikimedia Commons',
      note: 'Cartone di Sebastiano Ricci, mosaico di Leopoldo dal Pozzo.' }),
    lunArrivo: CM('0 Venise, mosaïque extérieure de la basilique Saint-Marc.JPG', { file: 'lunetta-arrivo.jpg', w: 1920, h: 1280, year: 1660, kind: 'Fotografia', theme: 'mos',
      title: 'Lunetta dell’arrivo del corpo di san Marco a Venezia', author: 'Jean-Pol Grandmont', date: 'mosaico 1660; foto 2014', holder: 'Wikimedia Commons',
      note: 'Il soggetto è identificato dalla posizione (quarto portale da sinistra), non dalla didascalia del file.' }),
    lunTrafugamento: CM('Mosaic-St-Marks-20050527-003.jpg', { file: 'lunetta-trafugamento.jpg', w: 1920, h: 1271, year: 1660, kind: 'Fotografia', theme: 'mos',
      title: 'Lunetta del trafugamento del corpo di san Marco da Alessandria', author: 'Gary Houston', date: 'mosaico 1660; foto 27 maggio 2005', license: 'CC0', holder: 'Wikimedia Commons',
      note: 'Il corpo è nascosto sotto la carne di maiale: le guardie musulmane si ritraggono. Il soggetto è identificato da noi.' }),

    /* — scultura e dettagli esterni — */
    o_loggia: ONG('54', 42, 'ongania-loggia-cavalli.jpg', 1600, 1202, 'det', 'La loggia con due dei quattro cavalli', 'Nel 1881–93 sulla loggia c’erano ancora gli originali, oggi nel Museo di San Marco.'),
    o_cavallo: ONG('54', 44, 'ongania-cavallo.jpg', 1600, 1342, 'det', 'Uno dei cavalli di San Marco, da vicino'),
    o_iscr1: ONG('52', 64, 'ongania-iscrizione-cavalli-1.jpg', 1600, 1096, 'det', 'Iscrizione sotto i cavalli (1)', 'Nella tavola si legge in parte «…a Venetis Bysantio capta…» e «MCCIV»: ricorda la conquista di Costantinopoli (1204). Trascrizione parziale e nostra.'),
    o_iscr2: ONG('52', 58, 'ongania-iscrizione-cavalli-2.jpg', 1600, 1185, 'det', 'Iscrizione sotto i cavalli (2)', 'Compare il nome di «Franc. I Imp.»: l’imperatore Francesco I d’Austria, sotto il cui governo i cavalli tornarono da Parigi nel 1815. Trascrizione parziale e nostra.'),
    morettiCavallo: CM('Quadri-Moretti, Piazza San Marco (1831), horse.jpg', { file: 'moretti-cavallo-1831.jpg', w: 1280, h: 861, year: 1831, kind: 'Incisione', theme: 'det',
      title: 'Un cavallo di San Marco', author: 'Dionisio Moretti', date: '1831', holder: 'da «Pianta, prospetti… di Piazza San Marco» (Quadri–Moretti)' }),
    o_tetrarchi: ONG('53', 92, 'ongania-tetrarchi.jpg', 1093, 1600, 'det', 'I Tetrarchi all’angolo del Tesoro'),
    o_pilastri1: ONG('53', 104, 'ongania-pilastro-acritano.jpg', 1212, 1600, 'det', 'Un pilastro acritano'),
    o_pilastri2: ONG('53', 106, 'ongania-pilastri-acritani.jpg', 1218, 1600, 'det', 'I pilastri acritani'),
    o_pietra: ONG('53', 108, 'ongania-tronco-porfido.jpg', 1188, 1600, 'det', 'Un tronco di colonna in porfido', 'L’identificazione con la Pietra del Bando è nostra e incerta.'),
    o_cupole1: ONG('54', 6, 'ongania-cupole-1.jpg', 1600, 1243, 'det', 'Le cupole sopraelevate (1)'),
    o_cupole2: ONG('54', 10, 'ongania-cupole-2.jpg', 1600, 1210, 'det', 'Le cupole sopraelevate (2)'),
    o_lanterna: ONG('54', 12, 'ongania-lanterna.jpg', 867, 1600, 'det', 'La lanterna di una cupola'),
    o_edicola: ONG('54', 40, 'ongania-edicola.jpg', 508, 1600, 'det', 'Un’edicola con statua'),
    o_cuspide: ONG('54', 74, 'ongania-cuspide-leone.jpg', 1600, 1255, 'det', 'La cuspide con il leone di san Marco'),
    o_lun1: ONG('54', 84, 'ongania-lunetta-deposizione.jpg', 1259, 1600, 'det', 'Lunetta della Deposizione'),
    o_lun2: ONG('54', 80, 'ongania-lunetta-limbo.jpg', 1256, 1600, 'det', 'Lunetta della Discesa al Limbo'),
    o_lun3: ONG('54', 38, 'ongania-lunetta-resurrezione.jpg', 1238, 1600, 'det', 'Lunetta della Resurrezione'),
    o_lun4: ONG('54', 32, 'ongania-lunetta-ascensione.jpg', 1284, 1600, 'det', 'Lunetta dell’Ascensione'),
    o_carmagnola: ONG('54', 54, 'ongania-balaustra-testa-porfido.jpg', 1204, 1600, 'det', 'La balaustra con la testa di porfido', 'L’identificazione con il «Carmagnola» è nostra.'),
    o_rilievi: ONG('51', 16, 'ongania-rilievi-santo-arcangelo.jpg', 1600, 1009, 'det', 'Rilievi con un santo e un arcangelo'),
    o_orante: ONG('52', 14, 'ongania-capitello-orante.jpg', 1600, 990, 'det', 'Rilievo con una figura orante', 'Forse la Vergine dei rilievi dell’Annunciazione: identificazione nostra.'),
    o_archivolto: ONG('54', 48, 'ongania-archivolto-figure.jpg', 1131, 1600, 'det', 'Un archivolto con figure'),
    o_tralci1: ONG('52', 100, 'ongania-archivolto-tralci-1.jpg', 1129, 1600, 'det', 'Un archivolto a tralci (1)'),
    o_tralci2: ONG('52', 104, 'ongania-archivolto-tralci-2.jpg', 1295, 1600, 'det', 'Un archivolto a tralci (2)'),
    o_trifora: ONG('53', 86, 'ongania-trifora-gotica.jpg', 1600, 1219, 'det', 'Una trifora gotica', 'L’identificazione con la trifora del fianco nord è nostra e incerta.'),
    o_croce: ONG('53', 76, 'ongania-pannello-croce-leoni.jpg', 1600, 1332, 'det', 'Un pannello con croce e leoni'),
    ruskinCapitello: CM('Basket and Lily Capital St Mark.jpg', { file: 'ruskin-capitello.jpg', w: 1183, h: 1800, year: 1851, kind: 'Disegno', theme: 'det',
      title: 'Un capitello «a cesto e giglio»', author: 'John Ruskin', date: 'metà XIX sec.', holder: '—', note: 'Titolo su Commons: «Basket and Lily Capital St Mark».' }),

    /* — mosaici — */
    esodo: CM('Byzantinischer Mosaizist des 13. Jahrhunderts 001.jpg', { file: 'atrio-esodo.jpg', w: 1280, h: 877, year: 1260, kind: 'Mosaico', theme: 'mos',
      title: 'Miracolo durante l’Esodo (atrio)', author: 'Mosaicista bizantino del XIII sec. (ignoto)', date: 'XIII sec.', holder: '—', note: 'Il soggetto è quello indicato su Commons; l’associazione al cupolino di Mosè è nostra.' }),
    giuseppe: CM('Joseph Gathering Corn (San Marco).jpg', { file: 'atrio-giuseppe-grano.jpg', w: 1280, h: 899, year: 1260, kind: 'Mosaico', theme: 'mos',
      title: 'Giuseppe raccoglie il grano (atrio)', author: MUSIVI, date: 'XIII sec.', holder: '—', note: 'Titolo su Commons: «Joseph Gathering Corn (San Marco)»; a quale dei cupolini di Giuseppe appartenga è da verificare.' }),
    abramo: CM('Abraham meets Melchisedech (San Marco).jpg', { file: 'atrio-abramo-melchisedek.jpg', w: 1280, h: 1002, year: 1235, kind: 'Mosaico', theme: 'mos',
      title: 'Abramo incontra Melchisedek (atrio)', author: MUSIVI, date: 'XIII sec.', holder: '—' }),
    noeVolta: CM('Zuidelijke tongewelf van de westelijke narthex met scènes uit het leven van Noah De zondvloed, het lossen van de Ark, dankoffer van Noach, GD009740.jpg', { file: 'atrio-noe-diluvio-diapositiva.jpg', w: 746, h: 959, year: 1235, kind: 'Mosaico · diapositiva', theme: 'mos',
      title: 'Volta del Diluvio (atrio)', author: 'Verlag Dr. Franz Stoedtner, Berlino (diapositiva); mosaico di maestranze ignote', date: 'XIII sec.', holder: 'Diapositiva su vetro (GD009740)',
      note: 'Diapositiva ritagliata dal bordo. Titolo su Commons: volta sud del nartece occidentale con il Diluvio, lo sbarco dall’arca e il sacrificio di Noè.' }),
    noeArcobaleno: CM('Unidentified artists - Stories of Noah - The Rainbow - WGA16279.jpg', { file: 'atrio-noe-arcobaleno.jpg', w: 760, h: 1000, year: 1235, kind: 'Mosaico', theme: 'mos',
      title: 'Storie di Noè: l’arcobaleno', author: MUSIVI, date: 'XIII sec.', holder: 'Web Gallery of Art (WGA 16279)' }),
    noeEbbrezza: CM('Unidentified artists - Stories of Noah - The Drunkenness of Noah - WGA16280.jpg', { file: 'atrio-noe-ebbrezza.jpg', w: 1083, h: 700, year: 1235, kind: 'Mosaico', theme: 'mos',
      title: 'Storie di Noè: l’ebbrezza di Noè', author: MUSIVI, date: 'XIII sec.', holder: 'Web Gallery of Art (WGA 16280)' }),
    noeArca: CM('Unidentified artists - Stories of Noah - Noah and the Ark - WGA16281.jpg', { file: 'atrio-noe-arca.jpg', w: 1010, h: 650, year: 1235, kind: 'Mosaico', theme: 'mos',
      title: 'Storie di Noè: Noè e l’arca', author: MUSIVI, date: 'XIII sec.', holder: 'Web Gallery of Art (WGA 16281)' }),
    adamoEva: CM('Unknown artist - Adam and Eve - WGA16278.jpg', { file: 'genesi-adamo-eva.jpg', w: 931, h: 700, year: 1225, kind: 'Mosaico', theme: 'mos',
      title: 'Adamo ed Eva (atrio)', author: MUSIVI, date: 'XIII sec.', holder: 'Web Gallery of Art (WGA 16278)' }),
    abacuc: CM('Dome of Immanuel in St Mark\'s Basilica-Habakkuk.jpg', { file: 'emmanuele-abacuc.jpg', w: 721, h: 1024, year: 1140, kind: 'Mosaico · dettaglio', theme: 'mos',
      title: 'Cupola dell’Emmanuele: il profeta Abacuc', author: MUSIVI, date: 'inizio XII sec. (parti più antiche)', holder: '—' }),
    osea: CM('Dome of Immanuel in St Mark\'s Basilica-Hosea.jpg', { file: 'emmanuele-osea.jpg', w: 722, h: 1024, year: 1140, kind: 'Mosaico · dettaglio', theme: 'mos',
      title: 'Cupola dell’Emmanuele: il profeta Osea', author: MUSIVI, date: 'inizio XII sec. (parti più antiche)', holder: '—' }),
    isaia: CM('Dome of Immanuel in St Mark\'s Basilica-Isaiah.jpg', { file: 'emmanuele-isaia.jpg', w: 719, h: 1024, year: 1170, kind: 'Mosaico · dettaglio', theme: 'mos',
      title: 'Cupola dell’Emmanuele: il profeta Isaia', author: MUSIVI, date: 'XII sec.', holder: '—' }),
    geremia: CM('Dome of Immanuel in St Mark\'s Basilica-Jeremiah.jpg', { file: 'emmanuele-geremia.jpg', w: 723, h: 1024, year: 1140, kind: 'Mosaico · dettaglio', theme: 'mos',
      title: 'Cupola dell’Emmanuele: il profeta Geremia', author: MUSIVI, date: 'inizio XII sec. (parti più antiche)', holder: '—' }),
    getsemani: CM('Unknown artist - Agony in the Garden - WGA16282.jpg', { file: 'passione-getsemani.jpg', w: 1280, h: 659, year: 1200, kind: 'Mosaico', theme: 'mos',
      title: 'Agonia nel Getsemani', author: MUSIVI, date: 'ca. 1200', holder: 'Web Gallery of Art (WGA 16282)' }),
    lavanda: CM('Unknown artist - Christ Washing the Feet of His Disciples - WGA16276.jpg', { file: 'passione-lavanda-piedi.jpg', w: 1101, h: 607, year: 1200, kind: 'Mosaico', theme: 'mos',
      title: 'Cristo lava i piedi ai discepoli', author: MUSIVI, date: 'ca. 1200', holder: 'Web Gallery of Art (WGA 16276)' }),
    crocifissione: CM('Unknown artist - Crucifixion - WGA16272.jpg', { file: 'passione-crocifissione.jpg', w: 668, h: 1000, year: 1200, kind: 'Mosaico', theme: 'mos',
      title: 'Crocifissione', author: MUSIVI, date: 'ca. 1200', holder: 'Web Gallery of Art (WGA 16272)' }),
    visitazione: CM('Unknown artist - The Visitation (detail) - WGA16266.jpg', { file: 'infanzia-visitazione.jpg', w: 799, h: 934, year: 1150, kind: 'Mosaico', theme: 'mos',
      title: 'Visitazione (particolare)', author: MUSIVI, date: 'XII sec.', holder: 'Web Gallery of Art (WGA 16266)' }),
    orante: CM('Unknown artist - Virgin Praying - WGA16277.jpg', { file: 'ascensione-vergine-orante.jpg', w: 517, h: 1300, year: 1180, kind: 'Mosaico', theme: 'mos',
      title: 'La Vergine orante (cupola dell’Ascensione)', author: MUSIVI, date: 'XII sec.', holder: 'Web Gallery of Art (WGA 16277)' }),
    battista: CM('Unknown artist - Martyrdom of St John the Baptist - WGA16286.jpg', { file: 'battistero-erode-salome.jpg', w: 1168, h: 700, year: 1345, kind: 'Mosaico', theme: 'mos',
      title: 'Il banchetto di Erode e il martirio del Battista (battistero)', author: MUSIVI, date: '1343–1354', holder: 'Web Gallery of Art (WGA 16286)' }),

    /* — interni, arredi e vedute — */
    canNave: CM('Canaletto (Venice 1697-Venice 1768) - The Nave of San Marco looking East - RCIN 400575 - Royal Collection.jpg', { file: 'canaletto-navata.jpg', w: 1280, h: 1406, year: 1750, kind: 'Dipinto', theme: 'int',
      title: 'La navata di San Marco guardando a est', author: 'Canaletto (Giovanni Antonio Canal)', date: 'anni 1750', holder: 'Royal Collection (RCIN 400575)',
      note: 'L’interno nel Settecento: la cupola centrale, l’iconostasi con il crocifisso, i grandi lampadari.' }),
    canCrociera: CM('Canaletto (Venice 1697-Venice 1768) - The Crossing of San Marco looking to the North Transept on Good Friday - RCIN 400567 - Royal Collection.jpg', { file: 'canaletto-crociera.jpg', w: 1096, h: 1650, year: 1725, kind: 'Dipinto', theme: 'int',
      title: 'La crociera di San Marco verso il transetto nord, il Venerdì Santo', author: 'Canaletto (Giovanni Antonio Canal)', date: 'anni 1720 (secondo la scheda di Commons)', holder: 'Royal Collection (RCIN 400567)' }),
    guardi: CM('Guardi st marks basil.jpg', { file: 'guardi-cerimonia.jpg', w: 1100, h: 721, year: 1776, kind: 'Dipinto', theme: 'int',
      title: 'Cerimonia in San Marco', author: 'Francesco Guardi', date: '1775–1777 (secondo Wikimedia Commons)', holder: '—' }),
    phcInterno: CM('Interior of St. Mark\'s, Venice, Italy-LCCN2001701006.jpg', { file: 'fotocromia-interno.jpg', w: 1264, h: 928, year: 1895, kind: 'Fotocromia', theme: 'int',
      title: 'Interno della chiesa di San Marco', author: 'Photochrom Print Collection', date: 'tra il 1890 e il 1900', holder: 'Library of Congress (LCCN 2001701006)',
      note: 'Ripresa da un punto sopraelevato, probabilmente dal matroneo.' }),
    tupper: CM('Interior, San Marco Cathedral (view 2) by Boston Public Library.jpg', { file: 'tupper-navata.jpg', w: 1242, h: 1006, year: 1892, kind: 'Fotografia all’albumina, colorata a mano', theme: 'int',
      title: 'La navata verso l’iconostasi', author: 'William Vaughn Tupper', date: '1891–1894', holder: 'Boston Public Library', note: 'Ritagliata dalla pagina d’album.' }),
    brass: CM('Interior of the transept of San Marco during the Great War bombings, Venice (1915-16), by Italico Brass.jpg', { file: 'brass-1916.jpg', w: 1264, h: 1679, year: 1916, kind: 'Dipinto', theme: 'int',
      title: 'L’interno del transetto durante i bombardamenti', author: 'Italico Brass', date: '1915–1916', holder: '—' }),
    navarrete: CM('En la basílica de San Marcos de Venecia (Museo del Prado).jpg', { file: 'navarrete-ambone.jpg', w: 1262, h: 1800, year: 1881, kind: 'Dipinto', theme: 'int',
      title: 'Nella basilica di San Marco', author: 'Ricardo María Navarrete Fos', date: '1881', holder: 'Museo del Prado',
      note: 'Titolo originale: «En la basílica de San Marcos de Venecia». Riconosciamo il pulpito come l’Ambone doppio e, a destra, l’iconostasi.' }),
    stuartSmith: CM('Thomas Stuart Smith-Interior of San Marco.jpg', { file: 'stuart-smith-battistero.jpg', w: 896, h: 1200, year: 1845, kind: 'Dipinto', theme: 'int',
      title: 'Il battistero', author: 'Thomas Stuart Smith', date: '1845', holder: '—',
      note: 'Titolo su Commons: «Interior of San Marco». Il soggetto è il battistero, con il fonte e, a destra, la tomba di Andrea Dandolo.' }),
    schram: CM('Alois Hans Schram Taufkapelle von San Marco in Venedig.jpg', { file: 'schram-battistero.jpg', w: 1271, h: 1800, year: 1901, kind: 'Dipinto', theme: 'int',
      title: 'La cappella battesimale', author: 'Alois Hans Schram', date: '1901', holder: '—', note: 'Titolo su Commons: «Taufkapelle von San Marco in Venedig».' }),
    brandeis: CM('Antonietta Brandeis Battistero di San Marco.jpg', { file: 'brandeis-battistero.jpg', w: 1000, h: 1800, year: 1905, kind: 'Dipinto', theme: 'int',
      title: 'Il fonte del battistero', author: 'Antonietta Brandeis', date: 'prima del 1910', holder: '—' }),
    brutailsIconostasi: CM('Basilique Saint-Marc de Venise - J-A Brutails - Université Bordeaux Montaigne - 2496.jpg', { file: 'brutails-iconostasi.jpg', w: 1279, h: 1681, year: 1900, kind: 'Fotografia', theme: 'int',
      title: 'L’iconostasi e i pulpiti', author: 'Jean-Auguste Brutails', date: 'n. d.', holder: 'Université Bordeaux Montaigne (inv. 2496)', note: 'Ritagliata dal bordo della lastra.' }),
    ruskinDandolo: CM('John Ruskin Sketch of the tomb of Andrea Dandolo.jpg', { file: 'ruskin-tomba-dandolo.jpg', w: 1280, h: 1548, year: 1851, kind: 'Disegno', theme: 'int',
      title: 'La tomba di Andrea Dandolo', author: 'John Ruskin', date: 'XIX sec.', holder: '—', note: 'Titolo su Commons: «Sketch of the tomb of Andrea Dandolo».' }),
    o_altare: ONG('57', 68, 'ongania-altare-maggiore-ciborio.jpg', 1149, 1600, 'int', 'L’altare maggiore con il ciborio'),
    o_ciborio: ONG('57', 48, 'ongania-colonne-ciborio.jpg', 1600, 1336, 'int', 'Le colonne del ciborio'),
    o_fonte: ONG('55', 46, 'ongania-fonte-battesimale.jpg', 1156, 1600, 'int', 'Il fonte battesimale del battistero'),
    o_ambone1: ONG('56', 98, 'ongania-ambone-doppio.jpg', 1105, 1600, 'int', 'L’ambone doppio'),
    o_ambone2: ONG('58', 44, 'ongania-ambone-cupolino.jpg', 1117, 1600, 'int', 'Il cupolino dell’ambone'),
    o_pulpito: ONG('57', 28, 'ongania-pulpito-baldacchino.jpg', 1175, 1600, 'int', 'Il pulpito con il baldacchino'),
    o_apostoli: ONG('58', 50, 'ongania-statue-apostoli.jpg', 1442, 1147, 'int', 'Statue di apostoli', 'Forse dall’iconostasi: identificazione nostra e incerta.'),
    o_vergine: ONG('57', 76, 'ongania-statue-vergine-santa.jpg', 1481, 1139, 'int', 'Statue della Vergine e di un santo'),
    o_portasacr: ONG('57', 98, 'ongania-porta-bronzea.jpg', 872, 1600, 'int', 'La porta di bronzo della sacrestia', 'La porta di Sansovino, con la Deposizione e la Resurrezione.'),
    o_tomba1: ONG('55', 68, 'ongania-tomba-bronzo.jpg', 1600, 1318, 'int', 'Una tomba di bronzo con figure', 'Forse il monumento del cardinale Zen nella Cappella Zen: identificazione nostra e incerta.'),
    o_tomba2: ONG('55', 42, 'ongania-tomba-parete.jpg', 1153, 1600, 'int', 'Un monumento funebre a parete'),
    o_tomba3: ONG('56', 72, 'ongania-tomba-arca.jpg', 1600, 1101, 'int', 'Un’arca sepolcrale'),
    o_altgot: ONG('56', 22, 'ongania-altare-gotico.jpg', 1078, 1600, 'int', 'Un altare gotico'),
    o_pieta: ONG('55', 26, 'ongania-pieta.jpg', 1200, 1600, 'int', 'Una Pietà'),
    o_bronzo1: ONG('58', 24, 'ongania-rilievo-bronzo-1.jpg', 1600, 1210, 'int', 'Un rilievo in bronzo (1)'),
    o_bronzo2: ONG('58', 32, 'ongania-rilievo-bronzo-2.jpg', 1600, 1189, 'int', 'Un rilievo in bronzo (2)'),
    o_galleria: ONG('53', 72, 'ongania-matroneo.jpg', 999, 1600, 'int', 'Il matroneo'),

    /* — pavimento — */
    sargent: CM('Sargent - Pavement of St Mark\'s, Venice, c. 1880-82, nr. 812.jpg', { file: 'sargent-pavimento.jpg', w: 1000, h: 738, year: 1881, kind: 'Dipinto', theme: 'pav',
      title: 'Il pavimento di San Marco', author: 'John Singer Sargent', date: 'ca. 1880–1882', holder: '—', note: 'Titolo su Commons: «Pavement of St Mark’s, Venice».' }),
    o_pav1: ONGPAV(10, 'ongania-pavimento-tondo.jpg', 1334, 1800, 'Pavimento: motivo a tondo'),
    o_pav2: ONGPAV(22, 'ongania-pavimento-nastri.jpg', 1235, 1800, 'Pavimento: motivo a nastri'),
    o_pav3: ONGPAV(24, 'ongania-pavimento-rosoni.jpg', 1351, 1800, 'Pavimento: motivo a rosoni'),
    o_pav4: ONGPAV(26, 'ongania-pavimento-spirale.jpg', 1359, 1800, 'Pavimento: motivo a spirale'),
    o_pav5: ONGPAV(46, 'ongania-pavimento-scacchiera.jpg', 1388, 1800, 'Pavimento: motivo a scacchiera'),
    o_pav6: ONGPAV(118, 'ongania-pavimento-stella.jpg', 1356, 1800, 'Pavimento: motivo a stella'),
    o_pav7: ONGPAV(6, 'ongania-pavimento-croce.jpg', 1396, 1800, 'Pavimento: motivo a croce'),
    o_pav8: ONGPAV(38, 'ongania-pavimento-reticolo.jpg', 1209, 1800, 'Pavimento: motivo a reticolo'),
    o_pav9: ONGPAV(14, 'ongania-pavimento-fasce.jpg', 1314, 1800, 'Pavimento: motivo a fasce')
  };
  for (const k in images) {
    const im = images[k];
    im.id = k; im.src = IMG + im.file; im.thumb = IMG + 't/' + im.file;
    im.via = /archive\.org/.test(im.source) ? 'Internet Archive' : im.source === OWN ? 'Foto originale' : 'Wikimedia Commons';
    im.srcLabel = { 'Internet Archive': 'Tavola su Internet Archive', 'Foto originale': 'File nel repository', 'Wikimedia Commons': 'Pagina su Commons' }[im.via];
    im.lic = [im.license, im.holder].filter(x => x && x !== '—').join(' · '); // licenza · detentore (senza trattini)
  }

  /* ——— helper di disegno delle aree ——— */
  const px = (img, pts) => pts.map(p => [p[0] / img.w, Math.min(1, p[1] / img.h)]);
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
    { key: 'b-enter', item: 'f-porta', label: 'Entra nella basilica', enter: 'ingresso', poly: arch(B, 862, 1070, 935, 790) }
  ];

  /* ——— piazza nel 1895 (fotocromia) ——— */
  const P = images.piazza1895;
  const photochrom = [
    { key: 'p-bas', label: 'Basilica di San Marco · entra', enter: 'ingresso', cls: 'soft', poly: px(P, [[560, 1250], [700, 1090], [820, 1070], [1000, 1070], [1100, 1180], [1185, 1300], [1185, 1560], [565, 1560]]) },
    { key: 'p-camp', item: 'campanile', label: 'Il campanile (crollato nel 1902)', poly: px(P, [[1160, 1600], [1200, 560], [1270, 520], [1330, 40], [1360, 40], [1390, 520], [1420, 560], [1440, 1600]]) },
    { key: 'p-cup1', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(P, 870, 1100, 1080, 1280), cls: 'soft' },
    { key: 'p-cup2', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(P, 743, 1160, 840, 1287), cls: 'soft' },
    { key: 'p-cup3', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(P, 1127, 1187, 1180, 1273), cls: 'soft' },
    { key: 'p-fin', item: 'f-finestra', label: 'Il grande arco con il leone di san Marco', poly: arch(P, 813, 927, 1387, 1307) },
    { key: 'p-loggia', item: 'f-loggia', label: 'La loggia (terrazza)', poly: rect(P, 567, 1393, 1177, 1425), cls: 'soft' },
    { key: 'p-up1', item: 'f-up1', label: 'Lunetta superiore: Deposizione', poly: arch(P, 620, 687, 1375, 1330) },
    { key: 'p-up2', item: 'f-up2', label: 'Lunetta superiore: Discesa al Limbo', poly: arch(P, 700, 757, 1375, 1330) },
    { key: 'p-up3', item: 'f-up3', label: 'Lunetta superiore: Resurrezione', poly: arch(P, 973, 1033, 1375, 1330) },
    { key: 'p-up4', item: 'f-up4', label: 'Lunetta superiore: Ascensione', poly: arch(P, 1047, 1120, 1375, 1330) },
    { key: 'p-alipio', item: 'f-alipio', label: 'Lunetta di Sant’Alipio', poly: arch(P, 600, 680, 1487, 1423) },
    { key: 'p-ricci', item: 'f-ricci', label: 'Lunetta della Venerazione del corpo', poly: arch(P, 697, 757, 1487, 1423) },
    { key: 'p-giud', item: 'f-giudizio', label: 'Lunetta centrale: il Giudizio', poly: arch(P, 797, 920, 1467, 1393) },
    { key: 'p-arrivo', item: 'f-arrivo', label: 'Lunetta dell’arrivo del corpo', poly: arch(P, 947, 1027, 1487, 1423) },
    { key: 'p-traf', item: 'f-trafugamento', label: 'Lunetta del trafugamento', poly: arch(P, 1040, 1127, 1487, 1423) },
    { key: 'p-enter', item: 'f-porta', label: 'Entra nella basilica', enter: 'ingresso', poly: arch(P, 830, 905, 1545, 1470) }
  ];

  /* ——— facciata nel 1831 (Quadri–Moretti, tavola IV): coordinate sull'immagine ridotta 1920×997 ——— */
  const Q = { w: 1920, h: 997 };
  const stampa1831 = [
    { key: 'q-cup1', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(Q, 1022, 130, 1190, 300), cls: 'soft' },
    { key: 'q-cup2', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(Q, 1208, 262, 1322, 340), cls: 'soft' },
    { key: 'q-cup3', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(Q, 1625, 285, 1748, 415), cls: 'soft' },
    { key: 'q-fin', item: 'f-finestra', label: 'Il grande arco con il leone di san Marco', poly: arch(Q, 852, 1085, 420, 215) },
    { key: 'q-arconi', item: 'f-arco2', label: 'Portale maggiore: gli arconi', poly: arch(Q, 850, 1070, 560, 422) },
    { key: 'q-alipio', item: 'f-alipio', label: 'Lunetta di Sant’Alipio', poly: arch(Q, 500, 650, 548, 470) },
    { key: 'q-ricci', item: 'f-ricci', label: 'Lunetta della Venerazione del corpo', poly: arch(Q, 660, 810, 548, 470) },
    { key: 'q-giud', item: 'f-giudizio', label: 'Lunetta centrale: il Giudizio (prima del rifacimento del 1836)', poly: arch(Q, 892, 1045, 550, 468) },
    { key: 'q-arrivo', item: 'f-arrivo', label: 'Lunetta dell’arrivo del corpo', poly: arch(Q, 1100, 1250, 548, 472) },
    { key: 'q-traf', item: 'f-trafugamento', label: 'Lunetta del trafugamento', poly: arch(Q, 1270, 1420, 548, 472) },
    { key: 'q-cav1', item: 'f-cavalli', label: 'I cavalli di San Marco', poly: rect(Q, 853, 360, 932, 430) },
    { key: 'q-cav2', item: 'f-cavalli', label: 'I cavalli di San Marco', poly: rect(Q, 1003, 360, 1080, 430) },
    { key: 'q-loggia', item: 'f-loggia', label: 'La loggia', poly: rect(Q, 395, 436, 852, 458) },
    { key: 'q-loggia2', item: 'f-loggia', label: 'La loggia', poly: rect(Q, 1082, 438, 1565, 462) },
    { key: 'q-up1', item: 'f-up1', label: 'Lunetta superiore (sinistra)', poly: arch(Q, 515, 652, 400, 332) },
    { key: 'q-up2', item: 'f-up2', label: 'Lunetta superiore', poly: arch(Q, 680, 820, 400, 335) },
    { key: 'q-up3', item: 'f-up3', label: 'Lunetta superiore', poly: arch(Q, 1120, 1255, 400, 335) },
    { key: 'q-up4', item: 'f-up4', label: 'Lunetta superiore (destra)', poly: arch(Q, 1295, 1425, 400, 335) },
    { key: 'q-sm', item: 'f-sanmarco', label: 'Statua di san Marco', poly: rect(Q, 958, 98, 992, 160) },
    { key: 'q-ed1', item: 'f-edicole', label: 'Edicole con statue', poly: rect(Q, 477, 205, 520, 400) },
    { key: 'q-ed2', item: 'f-edicole', label: 'Edicole con statue', poly: rect(Q, 652, 208, 693, 345) },
    { key: 'q-ed3', item: 'f-edicole', label: 'Edicole con statue', poly: rect(Q, 818, 208, 853, 345) },
    { key: 'q-ed4', item: 'f-edicole', label: 'Edicole con statue', poly: rect(Q, 1260, 205, 1302, 345) },
    { key: 'q-ed5', item: 'f-edicole', label: 'Edicole con statue', poly: rect(Q, 1435, 200, 1482, 345) },
    { key: 'q-gue1', item: 'f-guerrieri', label: 'Statue sui colmi degli archi', poly: rect(Q, 575, 215, 620, 280) },
    { key: 'q-gue2', item: 'f-guerrieri', label: 'Statue sui colmi degli archi', poly: rect(Q, 745, 210, 775, 278) },
    { key: 'q-bando', item: 'pietra-bando', label: 'Pietra del Bando', poly: rect(Q, 1518, 660, 1558, 706) },
    { key: 'q-pil', item: 'pilastri', label: 'Pilastri acritani', poly: rect(Q, 1692, 612, 1742, 702) },
    { key: 'q-tetr', item: 'tetrarchi', label: 'I Tetrarchi', poly: rect(Q, 1748, 640, 1780, 692) },
    { key: 'q-enter', item: 'f-porta', label: 'Entra nella basilica', enter: 'ingresso', poly: arch(Q, 937, 1003, 700, 592) }
  ];

  /* ——— facciata nel 1880–81 (fotografia Hallwyl): la lunetta centrale è il Giudizio del 1836 ——— */
  const H = images.hallwylBasilica;
  const hallwyl = [
    { key: 'h-cup1', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(H, 750, 340, 1078, 520), cls: 'soft' },
    { key: 'h-cup2', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(H, 410, 430, 620, 600), cls: 'soft' },
    { key: 'h-cup3', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(H, 1215, 430, 1440, 600), cls: 'soft' },
    { key: 'h-fin', item: 'f-finestra', label: 'Il grande arco con il leone di san Marco', poly: px(H, [[772, 718], [775, 660], [800, 610], [850, 572], [900, 545], [912, 500], [925, 545], [975, 572], [1025, 610], [1062, 660], [1092, 718]]) },
    { key: 'h-arconi', item: 'f-arco2', label: 'Portale maggiore: gli arconi', poly: arch(H, 840, 1045, 1030, 945) },
    { key: 'h-alipio', item: 'f-alipio', label: 'Lunetta di Sant’Alipio', poly: arch(H, 305, 488, 962, 872) },
    { key: 'h-ricci', item: 'f-ricci', label: 'Lunetta della Venerazione del corpo', poly: arch(H, 540, 712, 962, 880) },
    { key: 'h-giud', item: 'f-giudizio', label: 'Lunetta centrale: il Giudizio del 1836', poly: arch(H, 812, 1052, 952, 835) },
    { key: 'h-arrivo', item: 'f-arrivo', label: 'Lunetta dell’arrivo del corpo', poly: arch(H, 1160, 1322, 962, 880) },
    { key: 'h-traf', item: 'f-trafugamento', label: 'Lunetta del trafugamento', poly: arch(H, 1362, 1528, 958, 878) },
    { key: 'h-cavalli', item: 'f-cavalli', label: 'I cavalli di San Marco', poly: rect(H, 800, 720, 1100, 800) },
    { key: 'h-loggia', item: 'f-loggia', label: 'La loggia', poly: rect(H, 160, 808, 805, 842) },
    { key: 'h-loggia2', item: 'f-loggia', label: 'La loggia', poly: rect(H, 1058, 808, 1718, 842) },
    { key: 'h-up1', item: 'f-up1', label: 'Lunetta superiore (sinistra)', poly: arch(H, 335, 498, 742, 650) },
    { key: 'h-up2', item: 'f-up2', label: 'Lunetta superiore', poly: arch(H, 548, 728, 742, 648) },
    { key: 'h-up3', item: 'f-up3', label: 'Lunetta superiore', poly: arch(H, 1122, 1300, 742, 648) },
    { key: 'h-up4', item: 'f-up4', label: 'Lunetta superiore (destra)', poly: arch(H, 1348, 1510, 742, 655) },
    { key: 'h-sm', item: 'f-sanmarco', label: 'Statua di san Marco', poly: rect(H, 898, 322, 942, 405) },
    { key: 'h-ed1', item: 'f-edicole', label: 'Edicole con statue', poly: rect(H, 262, 560, 316, 655) },
    { key: 'h-ed2', item: 'f-edicole', label: 'Edicole con statue', poly: rect(H, 498, 560, 545, 655) },
    { key: 'h-ed3', item: 'f-edicole', label: 'Edicole con statue', poly: rect(H, 715, 560, 765, 655) },
    { key: 'h-ed4', item: 'f-edicole', label: 'Edicole con statue', poly: rect(H, 1085, 560, 1132, 655) },
    { key: 'h-ed5', item: 'f-edicole', label: 'Edicole con statue', poly: rect(H, 1300, 560, 1345, 655) },
    { key: 'h-ed6', item: 'f-edicole', label: 'Edicole con statue', poly: rect(H, 1520, 560, 1580, 655) },
    { key: 'h-gue1', item: 'f-guerrieri', label: 'Statue sui colmi degli archi', poly: rect(H, 392, 500, 422, 562) },
    { key: 'h-gue2', item: 'f-guerrieri', label: 'Statue sui colmi degli archi', poly: rect(H, 615, 495, 645, 560) },
    { key: 'h-gue3', item: 'f-guerrieri', label: 'Statue sui colmi degli archi', poly: rect(H, 1195, 492, 1225, 552) },
    { key: 'h-santi', item: 'f-santi', label: 'Rilievi: san Demetrio e san Giorgio', poly: rect(H, 728, 862, 766, 918) },
    { key: 'h-santi2', item: 'f-santi', label: 'Rilievi: san Demetrio e san Giorgio', poly: rect(H, 1096, 862, 1132, 918) },
    { key: 'h-annunc', item: 'f-annunc', label: 'Rilievi: la Vergine e l’arcangelo Gabriele', poly: rect(H, 497, 862, 525, 905) },
    { key: 'h-annunc2', item: 'f-annunc', label: 'Rilievi: la Vergine e l’arcangelo Gabriele', poly: rect(H, 1326, 865, 1356, 908) },
    { key: 'h-ercole', item: 'f-ercole', label: 'Rilievi di Ercole', poly: rect(H, 255, 868, 287, 922) },
    { key: 'h-ercole2', item: 'f-ercole', label: 'Rilievi di Ercole', poly: rect(H, 1565, 868, 1595, 915) },
    { key: 'h-pili1', item: 'pili', label: 'Pili portastendardo', poly: rect(H, 425, 1090, 480, 1170) },
    { key: 'h-pili2', item: 'pili', label: 'Pili portastendardo', poly: rect(H, 962, 1040, 1004, 1172) },
    { key: 'h-pili3', item: 'pili', label: 'Pili portastendardo', poly: rect(H, 1440, 1085, 1500, 1165) },
    { key: 'h-enter', item: 'f-porta', label: 'Entra nella basilica', enter: 'ingresso', poly: arch(H, 866, 960, 1162, 990) }
  ];

  /* ——— facciata oggi (foto dell'autore, 29 agosto 2026) ——— */
  const T = images.facciata2026;
  const oggi = [
    { key: 't-cup1', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(T, 1050, 385, 1435, 660), cls: 'soft' },
    { key: 't-cup2', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(T, 720, 515, 965, 680), cls: 'soft' },
    { key: 't-cup3', item: 'f-cupole', label: 'Le cupole sopraelevate', poly: rect(T, 1580, 490, 1835, 690), cls: 'soft' },
    { key: 't-fin', item: 'f-finestra', label: 'Il grande arco con il leone di san Marco', poly: arch(T, 925, 1175, 812, 685) },
    { key: 't-arconi', item: 'f-arco2', label: 'Portale maggiore: gli arconi', poly: arch(T, 905, 1180, 1040, 875) },
    { key: 't-alipio', item: 'f-alipio', label: 'Lunetta di Sant’Alipio', poly: arch(T, 465, 625, 1035, 962) },
    { key: 't-ricci', item: 'f-ricci', label: 'Lunetta della Venerazione del corpo', poly: arch(T, 655, 825, 1035, 962) },
    { key: 't-giud', item: 'f-giudizio', label: 'Lunetta centrale: il Giudizio', poly: arch(T, 920, 1145, 1035, 915) },
    { key: 't-arrivo', item: 'f-arrivo', label: 'Lunetta dell’arrivo del corpo', poly: arch(T, 1245, 1405, 1035, 962) },
    { key: 't-traf', item: 'f-trafugamento', label: 'Lunetta del trafugamento', poly: arch(T, 1445, 1625, 1035, 962) },
    { key: 't-cavalli', item: 'f-cavalli', label: 'I cavalli di San Marco (copie)', poly: rect(T, 900, 805, 1180, 870) },
    { key: 't-loggia', item: 'f-loggia', label: 'La loggia', poly: rect(T, 330, 890, 900, 918) },
    { key: 't-loggia2', item: 'f-loggia', label: 'La loggia', poly: rect(T, 1145, 890, 1800, 918) },
    { key: 't-up1', item: 'f-up1', label: 'Lunetta superiore (sinistra)', poly: arch(T, 505, 645, 812, 742) },
    { key: 't-up2', item: 'f-up2', label: 'Lunetta superiore', poly: arch(T, 695, 850, 812, 742) },
    { key: 't-up3', item: 'f-up3', label: 'Lunetta superiore', poly: arch(T, 1240, 1405, 812, 735) },
    { key: 't-up4', item: 'f-up4', label: 'Lunetta superiore (destra)', poly: arch(T, 1450, 1605, 812, 735) },
    { key: 't-sm', item: 'f-sanmarco', label: 'Statua di san Marco', poly: rect(T, 1030, 405, 1068, 485) },
    { key: 't-ed1', item: 'f-edicole', label: 'Edicole con statue', poly: rect(T, 438, 600, 500, 745) },
    { key: 't-ed2', item: 'f-edicole', label: 'Edicole con statue', poly: rect(T, 628, 590, 692, 745) },
    { key: 't-ed3', item: 'f-edicole', label: 'Edicole con statue', poly: rect(T, 1205, 630, 1252, 728) },
    { key: 't-ed4', item: 'f-edicole', label: 'Edicole con statue', poly: rect(T, 1410, 632, 1462, 732) },
    { key: 't-ed5', item: 'f-edicole', label: 'Edicole con statue', poly: rect(T, 1640, 625, 1700, 735) },
    { key: 't-pili1', item: 'pili', label: 'Pili portastendardo', poly: rect(T, 398, 1090, 440, 1190) },
    { key: 't-pili2', item: 'pili', label: 'Pili portastendardo', poly: rect(T, 858, 1090, 895, 1195) },
    { key: 't-pili3', item: 'pili', label: 'Pili portastendardo', poly: rect(T, 1316, 1095, 1356, 1198) },
    { key: 't-enter', item: 'f-porta', label: 'Entra nella basilica', enter: 'ingresso', poly: arch(T, 985, 1095, 1190, 1045) }
  ];

  /* ——— scene esterne in ordine di epoca: la prima valida per l'anno vince ——— */
  const exterior = [
    { id: 'recon', from: 800, to: 1495, kind: 'recon', title: 'Ricostruzione schematica', caption: 'Prima del 1496 non resta nessuna immagine della facciata: questo è un disegno schematico ricostruito sui dati dell’atlante.' },
    { id: 'e1496', from: 1496, to: 1722, kind: 'img', image: 'facciata1496', hot: bellini, caption: 'Gentile Bellini, 1496: la facciata con i mosaici medievali, i cavalli sulla loggia e il coronamento gotico.' },
    { id: 'e1723', from: 1723, to: 1835, kind: 'img', image: 'facciata1831', hot: stampa1831, caption: 'Quadri e Moretti, 1831: la facciata prima del rifacimento della lunetta centrale (1836), con i cavalli antichi tornati da Parigi nel 1815.' },
    { id: 'e1836', from: 1836, to: 1894, kind: 'img', image: 'hallwylBasilica', hot: hallwyl, caption: 'Fotografia, 1880–81: la facciata con la lunetta centrale rifatta nel 1836. È la più antica immagine fotografica d’insieme raccolta qui.' },
    { id: 'e1895', from: 1895, to: 1981, kind: 'img', image: 'piazza1895', hot: photochrom, view: [.5, .56, 2.1], caption: 'Fotocromia, 1890–1900: la piazza prima del crollo del campanile (1902), che qui è ancora quello antico.' },
    { id: 'e1982', from: 1982, to: 2026, kind: 'img', image: 'facciata2026', hot: oggi, caption: 'La facciata oggi. I cavalli sulla loggia sono le copie del 1982.' }
  ];

  /* ——— scene fotografiche ———
     item: scheda collegata · pin: [x,y] normalizzati · t: testo breve mostrato nella barra · to: salta a un'altra scena
     ext: scena di un dettaglio esterno (si esce in piazza) · plan: segno sulla mini-pianta (null = nessuno) */
  const A = images.ascensione, G = images.genesi, PE = images.pentecoste, PI = images.palaIncisione;
  const scenes = {
    'atrio-genesi': {
      title: 'Cupola della Creazione', sub: 'Atrio · ca. 1220–1230', item: 'atrio-genesi', image: 'genesi', kmax: 7, plan: [44.5, 70.25],
      nav: [{ dir: 'left', to: 'atrio-noe1', label: 'Volta del Diluvio' }, { dir: 'fwd', to: 'ingresso', label: 'Entra in basilica' }],
      hot: [
        { key: 'g1', pin: [.50, .50], r: .08, label: 'Il disco centrale', t: 'Al centro un grande disco d’oro: da qui le tre fasce concentriche si leggono verso l’esterno.' },
        { key: 'g2', pin: [.27, .54], r: .1, label: 'Lo Spirito sulle acque', t: 'Sulla sinistra, sopra le acque, una colomba: l’inizio del racconto della creazione.' },
        { key: 'g3', pin: [.43, .69], r: .09, label: 'Sole e luna', t: 'Il sole rosso e la luna scura nel settore in basso: la creazione dei luminari.' },
        { key: 'g4', pin: [.82, .64], r: .1, label: 'Gli animali', t: 'A destra gli animali, nella fascia mediana.' },
        { key: 'g5', pin: [.56, .86], r: .1, label: 'Il Creatore con gli angeli', t: 'Il Creatore ha il volto di Cristo giovane, il Logos. Il gruppo di angeli ricorda la rara benedizione del settimo giorno: sei angeli, uno per ogni giorno della creazione.' },
        { key: 'g6', pin: [.93, .88], r: .08, label: 'Adamo ed Eva', t: 'In basso a destra le ultime scene, fino alla cacciata dal Paradiso.' }
      ] },
    'atrio-noe1': {
      title: 'Volta del Diluvio', sub: 'Atrio · mosaico, XIII sec.', item: 'atrio-noe1', image: 'noeVolta', kmax: 6, plan: [39.8, 70.25],
      nav: [{ dir: 'right', to: 'atrio-genesi', label: 'Cupola della Creazione' }, { dir: 'left', to: 'atrio-noe2', label: 'Noè e la Torre di Babele' }, { dir: 'fwd', to: 'ingresso', label: 'Entra in basilica' }], hot: [] },
    'atrio-noe2': {
      title: 'Volta di Noè II e Torre di Babele', sub: 'Atrio · l’ebbrezza di Noè, XIII sec.', item: 'atrio-noe2', image: 'noeEbbrezza', kmax: 6, plan: [28.25, 70.25],
      nav: [{ dir: 'right', to: 'atrio-noe1', label: 'Volta del Diluvio' }, { dir: 'left', to: 'atrio-abramo', label: 'Cupola di Abramo' }, { dir: 'fwd', to: 'ingresso', label: 'Entra in basilica' }], hot: [] },
    'atrio-abramo': {
      title: 'Cupola di Abramo', sub: 'Atrio · Abramo incontra Melchisedek, XIII sec.', item: 'atrio-abramo', image: 'abramo', kmax: 6, plan: [23.5, 70.3],
      nav: [{ dir: 'right', to: 'atrio-noe2', label: 'Noè e la Torre di Babele' }, { dir: 'left', to: 'atrio-giuseppe3', label: 'Cupolini di Giuseppe' }, { dir: 'fwd', to: 'ingresso', label: 'Entra in basilica' }], hot: [] },
    'atrio-giuseppe3': {
      title: 'Cupolini di Giuseppe', sub: 'Atrio · Giuseppe raccoglie il grano, XIII sec.', item: 'atrio-giuseppe3', image: 'giuseppe', kmax: 6, plan: [15.3, 59],
      nav: [{ dir: 'right', to: 'atrio-abramo', label: 'Cupola di Abramo' }, { dir: 'left', to: 'atrio-mose', label: 'Cupolino di Mosè' }], hot: [] },
    'atrio-mose': {
      title: 'Cupolino di Mosè', sub: 'Atrio · un miracolo durante l’Esodo, XIII sec.', item: 'atrio-mose', image: 'esodo', kmax: 6, plan: [15.3, 53.7],
      nav: [{ dir: 'back', to: 'atrio-giuseppe3', label: 'Cupolini di Giuseppe' }], hot: [] },
    navata: {
      title: 'La navata sinistra', sub: 'Interno · stereoscopia di inizio Novecento', item: 'navata-nord', image: 'navata', kmax: 5, plan: [24.25, 57.5],
      nav: [{ dir: 'right', to: 'ingresso', label: 'Verso la navata centrale' }, { dir: 'fwd', to: 'pentecoste', label: 'Cupola della Pentecoste' }, { dir: 'back', to: 'atrio-genesi', label: 'Atrio' }],
      hot: [
        { key: 'n1', pin: [.50, .40], r: .1, label: 'Le arcate', t: 'Archi a tutto sesto su colonne di marmo: la navata è scandita da grandi pilastri e da colonne di spoglio.' },
        { key: 'n2', pin: [.74, .30], r: .1, label: 'Le gallerie', t: 'In alto si intravede la balaustra del matroneo, che gira attorno alle navate.' }
      ] },
    pentecoste: {
      title: 'Cupola della Pentecoste', sub: 'Navata · prima metà del XII sec.', item: 'pentecoste', image: 'pentecoste', kmax: 6, plan: [34, 56],
      nav: [{ dir: 'fwd', to: 'ascensione', label: 'Cupola dell’Ascensione' }, { dir: 'back', to: 'ingresso', label: 'La basilica dall’ingresso' }, { dir: 'left', to: 'navata', label: 'Navata sinistra' }],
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
      title: 'Cupola dell’Ascensione', sub: 'Crociera · seconda metà del XII sec.', item: 'ascensione', image: 'ascensione', kmax: 6, plan: [34, 36.5],
      nav: [{ dir: 'fwd', to: 'ciborio', label: 'Altare maggiore' }, { dir: 'back', to: 'pentecoste', label: 'Cupola della Pentecoste' }, { dir: 'left', to: 'pulpito-navarrete', label: 'Ambone nord' }],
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
    ciborio: {
      title: 'L’altare maggiore e il ciborio', sub: 'Presbiterio · eliotipia, 1881–93', item: 'altare', image: 'o_altare', kmax: 5, plan: [34, 14.6],
      nav: [{ dir: 'fwd', to: 'pala', label: 'Pala d’Oro' }, { dir: 'back', to: 'ascensione', label: 'La crociera' }],
      hot: [
        { key: 'o1', pin: [.74, .70], r: .1, label: 'Una colonna del ciborio', t: 'Le colonne d’alabastro sono scolpite a fasce sovrapposte con piccole storie di Cristo e della Vergine. Sono tra i problemi più discussi: paleocristiane o veneziane del Duecento.' },
        { key: 'o2', pin: [.16, .68], r: .1, label: 'La colonna di sinistra', t: 'La colonna a sinistra, con gli stessi riquadri scolpiti. I fusti sono quattro: due si vedono qui, due restano dietro l’altare.' },
        { key: 'o3', pin: [.50, .82], r: .1, label: 'La mensa dell’altare', t: 'L’altare è una mensa di marmo a pannelli. Sotto riposano le reliquie dell’evangelista: dal 1094 al 1835 il corpo era nella cripta.' },
        { key: 'o4', pin: [.57, .62], r: .1, label: 'Croce e candelieri', t: 'Sull’altare il crocifisso e i candelieri; dietro, una grata metallica a rete.' },
        { key: 'o5', pin: [.45, .26], r: .12, label: 'L’arco del ciborio', t: 'In alto l’arco con la cornice scolpita a girali; più su, nella penombra, i mosaici a fondo oro.' }
      ] },
    pala: {
      title: 'La Pala d’Oro', sub: 'Altare maggiore · fotografia, 2005', item: 'pala', image: 'palaColore', kmax: 6, plan: [34, 12.3],
      nav: [{ dir: 'back', to: 'ciborio', label: 'L’altare maggiore' }, { dir: 'right', to: 'pala-incisione', label: 'La pala intera, in un’incisione' }],
      hot: [
        { key: 'l1', pin: [.455, .52], r: .12, label: 'Cristo in trono', t: 'Al centro Cristo benedicente, seduto in trono dentro una mandorla fatta di gemme, perle e smalti.' },
        { key: 'l2', pin: [.325, .63], r: .06, label: 'Un evangelista nel tondo', t: 'Ai quattro angoli della mandorla c’è un evangelista in un tondo: qui, in basso a sinistra, uno dei quattro.' },
        { key: 'l3', pin: [.485, .135], r: .06, label: 'Il ciclo delle feste', t: 'In alto, in una fascia di piccole placche di smalto, le feste di Cristo: al centro la Crocifissione.' },
        { key: 'l4', pin: [.47, .255], r: .06, label: 'Il registro sopra la mandorla', t: 'Sopra la mandorla un secondo registro con tondi e riquadri: figure di angeli e di apostoli in smalto.' },
        { key: 'l5', pin: [.79, .56], r: .1, label: 'Santi sotto archi gotici', t: 'Figure di santi in nicchie sormontate da archi gotici: la cornice gotica è del 1343–45.' },
        { key: 'l6', pin: [.28, .8], r: .07, label: 'Una targa con iscrizione', t: 'In basso una targa con un’iscrizione in maiuscole; un’altra, quasi uguale, sta a destra del centro.' },
        { key: 'l7', pin: [.64, .375], r: .08, label: 'Il riflesso di una finestra', t: 'Il riquadro chiaro a reticolo non fa parte della pala: è il riflesso di una finestra sul metallo lucido.' }
      ] },
    'pala-incisione': {
      title: 'La Pala d’Oro intera', sub: 'Altare maggiore · incisione, 1831', item: 'pala', image: 'palaIncisione', kmax: 7, plan: [34, 12.3], parent: 'pala', parentLabel: 'Torna alla fotografia',
      hot: [
        { key: 'l1', pin: [.529, .607], r: .1, label: 'Cristo in trono con i quattro evangelisti', t: 'Al centro Cristo in trono nella mandorla, con i quattro evangelisti nei tondi agli angoli.' },
        { key: 'l2', pin: [.474, .19], r: .06, label: 'L’arcangelo Michele', t: 'Nel registro superiore, al centro, l’arcangelo entro un quadrilobo.' },
        { key: 'l3', pin: [.144, .185], r: .05, label: 'Ingresso a Gerusalemme', t: 'Registro superiore: il ciclo delle feste di Cristo comincia a sinistra con l’ingresso a Gerusalemme.' },
        { key: 'l4', pin: [.345, .185], r: .05, label: 'Crocifissione', t: 'Registro superiore: la Crocifissione, terza scena da sinistra.' },
        { key: 'l5', pin: [.756, .185], r: .05, label: 'Pentecoste', t: 'Registro superiore, a destra del centro: la Pentecoste (tra l’Ascensione e la Dormizione).' },
        { key: 'l6', pin: [.27, .50], r: .08, label: 'Gli angeli', t: 'Sotto il registro superiore, due file di angeli ai lati del Cristo.' },
        { key: 'l7', pin: [.17, .67], r: .09, label: 'Santi sotto archi gotici', t: 'Figure di santi in nicchie sormontate da archi gotici: la cornice gotica è del 1343–45.' }
      ] },

    /* — viste storiche dell'interno — */
    'navata-canaletto': {
      title: 'La navata nel Settecento', sub: 'Interno · Canaletto, anni 1750', item: 'sp-navata', image: 'canNave', kmax: 5, plan: [34, 52],
      nav: [{ dir: 'fwd', to: 'crociera-canaletto', label: 'La crociera' }, { dir: 'back', to: 'ingresso', label: 'La basilica dall’ingresso' }],
      hot: [
        { key: 'c1', pin: [.52, .17], r: .12, label: 'La cupola dell’Ascensione', t: 'In alto la cupola dell’Ascensione, vista dal basso, con gli apostoli tra le finestre.', to: 'ascensione' },
        { key: 'c2', pin: [.68, .47], r: .08, label: 'La cupola dell’Emmanuele', t: 'Più in fondo, sopra il presbiterio, la cupola dell’Emmanuele con i profeti tra le finestre.' },
        { key: 'c3', pin: [.60, .72], r: .1, label: 'L’iconostasi', t: 'Il tramezzo con le statue e, al centro, il grande crocifisso: separa la navata dal presbiterio.' },
        { key: 'c4', pin: [.47, .71], r: .05, label: 'Il cupolino dell’ambone', t: 'A sinistra dell’iconostasi il cupolino dorato dell’Ambone doppio, sul pilastro nord-est.' },
        { key: 'c5', pin: [.28, .55], r: .1, label: 'I lampadari', t: 'Grandi lampadari dorati, carichi di ornamenti e di scudi, pendono dalle volte: fanno parte dell’allestimento che Canaletto vedeva.' },
        { key: 'c6', pin: [.50, .90], r: .1, label: 'I fedeli', t: 'In basso, inginocchiati sulle panche, i fedeli: le figure sono minuscole rispetto alle arcate e danno la scala dell’edificio.' }
      ] },
    ingresso: {
      title: 'La basilica dall’ingresso', sub: 'Interno · fotografia, 1891–94', item: 'sp-navata', image: 'tupper', kmax: 5, plan: [34, 64.5],
      nav: [{ dir: 'fwd', to: 'navata-canaletto', label: 'Navata centrale' }, { dir: 'left', to: 'navata', label: 'Navata sinistra' }, { dir: 'right', to: 'battistero', label: 'Navata destra e battistero' }, { dir: 'back', to: 'atrio-genesi', label: 'Atrio' }, { dir: 'up', to: 'galleria-fotocromia', label: 'Sali alla galleria' }],
      hot: [
        { key: 't1', pin: [.65, .08], r: .12, label: 'La cupola dell’Ascensione', t: 'In alto, attraverso l’arco, il tamburo con le finestre della cupola dell’Ascensione.', to: 'ascensione' },
        { key: 't2', pin: [.64, .34], r: .09, label: 'La cupola dell’Emmanuele', t: 'Più in fondo, sopra il presbiterio, le finestre della cupola dell’Emmanuele.', to: 'emmanuele' },
        { key: 't3', pin: [.52, .47], r: .08, label: 'L’abside e l’altare maggiore', t: 'In fondo, nel catino dell’abside, si distingue Cristo in trono; più in basso l’altare maggiore con il ciborio.', to: 'ciborio' },
        { key: 't4', pin: [.70, .66], r: .12, label: 'L’iconostasi', t: 'La trave con le statue e il crocifisso, sostenuta da colonne: il confine tra navata e presbiterio.', to: 'iconostasi' },
        { key: 't5', pin: [.83, .56], r: .1, label: 'Un lampadario di ferro', t: 'A destra, nella navata sud, un grande lampadario di ferro con una sfera traforata.' },
        { key: 't6', pin: [.20, .55], r: .12, label: 'Le colonne della navata', t: 'In primo piano le colonne delle arcate, con capitelli corinzi: molte sono di spoglio.' }
      ] },
    'crociera-canaletto': {
      title: 'La crociera il Venerdì Santo', sub: 'Interno · Canaletto', item: 'sp-crocera', image: 'canCrociera', kmax: 5, plan: [34, 36.5],
      nav: [{ dir: 'fwd', to: 'ciborio', label: 'Altare maggiore' }, { dir: 'back', to: 'navata-canaletto', label: 'La navata' }, { dir: 'left', to: 'pulpito-navarrete', label: 'Ambone nord' }],
      hot: [
        { key: 'x1', pin: [.47, .68], r: .09, label: 'L’ambone, vestito a festa', t: 'A sinistra dell’iconostasi l’ambone con il cupolino dorato, coperto da drappi per la cerimonia: lo riconosciamo come l’Ambone doppio del pilastro nord-est.' },
        { key: 'x2', pin: [.76, .64], r: .1, label: 'L’iconostasi, di scorcio', t: 'A destra la balaustra con le statue, coperta in basso da ricchi tendaggi.' },
        { key: 'x3', pin: [.73, .50], r: .06, label: 'Il crocifisso', t: 'Il grande crocifisso al centro dell’iconostasi, visto di scorcio.' },
        { key: 'x4', pin: [.30, .78], r: .07, label: 'Una lampada sospesa', t: 'Una lampada pende sopra la folla dei partecipanti alla cerimonia.' }
      ] },
    'galleria-fotocromia': {
      title: 'L’interno dalla galleria', sub: 'Interno · fotocromia, 1890–1900', item: 'sp-navata', image: 'phcInterno', kmax: 5, plan: null,
      nav: [{ dir: 'down', to: 'ingresso', label: 'Scendi in navata' }],
      hot: [
        { key: 'f1', pin: [.30, .22], r: .12, label: 'I mosaici della Passione', t: 'A sinistra, su due registri, mosaici a fondo oro con episodi della Passione: in alto si riconosce la Crocifissione.' },
        { key: 'f2', pin: [.30, .57], r: .1, label: 'La balaustra del matroneo', t: 'Sotto i mosaici la balaustra di marmo scolpita a pannelli con croci e rosette: appartiene alla galleria che gira attorno alle navate.' },
        { key: 'f3', pin: [.80, .58], r: .1, label: 'L’iconostasi e l’ambone', t: 'In fondo a destra l’iconostasi con le statue e la croce; a sinistra di essa il cupolino dorato dell’ambone.' },
        { key: 'f4', pin: [.40, .80], r: .1, label: 'Colonne e capitelli', t: 'Le colonne di marmo rosato con i capitelli dorati, sotto la galleria.' },
        { key: 'f5', pin: [.78, .90], r: .1, label: 'Il pavimento', t: 'In basso a destra il pavimento musivo a disegni geometrici.' }
      ] },
    'pulpito-navarrete': {
      title: 'L’ambone e l’iconostasi nel 1881', sub: 'Interno · dipinto di Navarrete', item: 'ambone-nord', image: 'navarrete', kmax: 5, plan: [25.8, 31.2],
      nav: [{ dir: 'right', to: 'crociera-canaletto', label: 'La crociera' }],
      hot: [
        { key: 'v1', pin: [.44, .24], r: .07, label: 'Il cupolino dorato', t: 'Il pulpito è coronato da un piccolo tempietto con cupola dorata, retto da colonnine.' },
        { key: 'v2', pin: [.44, .52], r: .09, label: 'Il corpo del pulpito', t: 'Il parapetto poligonale di marmi scuri e, in una nicchia, una statuetta dorata; il pulpito poggia su colonne.' },
        { key: 'v3', pin: [.78, .20], r: .1, label: 'Le statue sull’architrave', t: 'A destra, sopra le colonne di marmo scuro, le statue allineate sull’architrave: sono quelle dell’iconostasi.' },
        { key: 'v4', pin: [.70, .70], r: .1, label: 'Una donna e una bambina', t: 'Sui gradini una donna vestita di nero con una bambina: la scena di genere che dà vita al quadro e la scala dell’ambiente.' },
        { key: 'v5', pin: [.50, .90], r: .12, label: 'Il pavimento', t: 'In basso il pavimento: lastre di marmo e disegni geometrici a tessere, con grandi dischi scuri.' }
      ] },
    battistero: {
      title: 'Il battistero', sub: 'Battistero · dipinto di Stuart Smith, 1845', item: 'batt-fonte', image: 'stuartSmith', kmax: 5, plan: [52.75, 58.5],
      nav: [{ dir: 'left', to: 'ingresso', label: 'Navata centrale' }],
      hot: [
        { key: 'b1', pin: [.47, .70], r: .1, label: 'Il fonte battesimale', t: 'Al centro il fonte di Jacopo Sansovino (1545); sul coperchio la statua del Battista.' },
        { key: 'b2', pin: [.40, .22], r: .12, label: 'La cupola degli apostoli', t: 'In alto la cupola: Cristo invia gli apostoli, e ciascuno battezza un popolo diverso.' },
        { key: 'b3', pin: [.74, .62], r: .08, label: 'La tomba di Andrea Dandolo', t: 'A destra del fonte il sarcofago sotto un baldacchino: la tomba del doge Andrea Dandolo, che volle i mosaici del battistero.' },
        { key: 'b4', pin: [.40, .55], r: .08, label: 'L’altare con la Crocifissione', t: 'Sul fondo l’abside dell’altare con la Crocifissione a mosaico: il battistero ha due campate, quella del fonte e quella dell’altare.' },
        { key: 'b5', pin: [.865, .50], r: .05, label: 'La finestra gotica', t: 'A destra una finestra con trafori gotici.' }
      ] },

    /* — dettagli esterni — */
    cavalli: {
      title: 'I cavalli sulla loggia', sub: 'Facciata · eliotipia, 1881–93', item: 'f-cavalli', image: 'o_loggia', kmax: 5, plan: null, ext: true, next: 'angolo-tesoro',
      nav: [{ dir: 'down', to: 'exterior', label: 'Facciata ovest' }, { dir: 'right', to: 'sud-ovest', label: 'Angolo sud-ovest e fianco sud' }],
      hot: [
        { key: 'k1', pin: [.37, .62], r: .1, label: 'Il cavallo di sinistra', t: 'Il cavallo con una zampa anteriore sollevata. Nel 1881–93 sulla loggia erano ancora gli originali: dal 1982 sono nel Museo di San Marco e qui stanno copie.' },
        { key: 'k2', pin: [.64, .50], r: .1, label: 'Il secondo cavallo', t: 'Un altro cavallo della quadriga (nella tavola se ne vedono due). Vengono da Costantinopoli e arrivarono a Venezia con il bottino del 1204.' },
        { key: 'k3', pin: [.80, .30], r: .12, label: 'La grande vetrata', t: 'Dietro i cavalli la vetrata a dischi di vetro legati a piombo: il finestrone centrale, aperto dopo l’incendio del 1419.' },
        { key: 'k4', pin: [.08, .66], r: .07, label: 'L’iscrizione', t: 'In basso a sinistra una fascia con un’iscrizione in maiuscole, qui leggibile solo in parte: due altre tavole la mostrano da vicino.' }
      ] },
    /* — attorno alla basilica: fianco sud, angolo nord-ovest, campanile — */
    'sud-ovest': {
      title: 'Angolo sud-ovest e fianco sud', sub: 'Fotografia, 1876', item: 'tesoro', image: 'fiancoSud1876', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'left', to: 'exterior', label: 'Facciata ovest' }, { dir: 'fwd', to: 'angolo-tesoro', label: 'Pilastri acritani e Tetrarchi' }],
      hot: [
        { key: 'a1', pin: [.20, .52], r: .08, label: 'I cavalli sulla loggia', t: 'Nel 1876 sulla loggia stavano ancora gli originali: dal 1982 sono nel Museo di San Marco e qui ci sono le copie.' },
        { key: 'a2', pin: [.60, .30], r: .08, label: 'Le cupole sopraelevate', t: 'Calotte di legno rivestite di piombo, montate sopra le cupole in muratura: il profilo che rende la basilica riconoscibile da lontano.' },
        { key: 'a3', pin: [.52, .62], r: .08, label: 'Porta da Mar (oggi Cappella Zen)', t: 'L’ampia arcata chiusa da una grata è l’antico ingresso solenne dal mare, murato nel 1504. Dentro, le arcate fanno da abside alla Cappella Zen.' },
        { key: 'a4', pin: [.654, .77], r: .05, label: 'Il pilastro acritano', t: 'Pilastro scolpito a vasi e tralci, isolato davanti al battistero. Viene dalla chiesa di San Polieucto a Costantinopoli (VI sec.); il nome «acritani» nasce da una leggenda sulla vittoria di Acri (1258).' },
        { key: 'a5', pin: [.724, .765], r: .05, label: 'Il secondo pilastro', t: 'L’altro dei due pilastri isolati, più vicino all’angolo del Tesoro.' },
        { key: 'a6', pin: [.79, .60], r: .08, label: 'Il Tesoro e il suo muro di marmi', t: 'La parete sud del Tesoro, rivestita di marmi e rilievi «bizantini». Molte di queste presunte spoglie furono in realtà scolpite a Venezia: la città fabbricava il proprio passato orientale.' },
        { key: 'a7', pin: [.80, .79], r: .05, label: 'I Tetrarchi', t: 'I quattro imperatori in porfido, abbracciati a coppie, murati all’angolo del Tesoro dopo il 1231. Arrivarono con il bottino del 1204.' },
        { key: 'a8', pin: [.935, .62], r: .06, label: 'La Porta della Carta', t: 'La porta gotica di Palazzo Ducale (1438–1442), a ridosso del Tesoro.' }
      ] },
    'nord-ovest': {
      title: 'Angolo nord-ovest', sub: 'Disegno di John Ruskin, metà Ottocento', item: 'f-loggia', image: 'ruskinAngolo', kmax: 4, plan: null, ext: true,
      nav: [{ dir: 'right', to: 'exterior', label: 'Facciata ovest' }, { dir: 'fwd', to: 'portico-nord-ovest', label: 'Il portale di Sant’Alipio' }],
      hot: [
        { key: 'n1', pin: [.50, .22], r: .1, label: 'La balaustra della loggia', t: 'La terrazza che corre sopra l’ordine inferiore gira l’angolo e continua sul fianco nord, quello verso la Piazzetta dei Leoncini.' },
        { key: 'n2', pin: [.64, .63], r: .1, label: 'Il cantonale', t: 'Qui la facciata gira sul fianco nord: l’angolo è un fascio di colonne con capitelli scolpiti che reggono la terrazza.' },
        { key: 'n3', pin: [.19, .42], r: .08, label: 'Un rilievo murato', t: 'Tra gli archi sono murati rilievi di epoche diverse; presso gli angoli nord e sud si trovano quelli con le fatiche di Ercole.' },
        { key: 'n4', pin: [.44, .47], r: .08, label: 'Tondi e formelle', t: 'Dischi di marmo e di porfido e piccole formelle scolpite sono incastrati nella muratura: il rivestimento mescola pezzi antichi e scultura nuova.' }
      ] },
    'portico-nord-ovest': {
      title: 'Il portale di Sant’Alipio', sub: 'Disegno di John Ruskin, metà Ottocento', item: 'f-alipio', image: 'ruskinPorch', kmax: 4, plan: null, ext: true,
      nav: [{ dir: 'back', to: 'nord-ovest', label: 'Angolo nord-ovest' }],
      hot: [
        { key: 'p1', pin: [.70, .24], r: .12, label: 'La lunetta di Sant’Alipio', t: 'Il mosaico duecentesco con la traslazione del corpo di san Marco: sullo sfondo la basilica com’era intorno al 1265, con le cupole e i cavalli già sulla loggia.' },
        { key: 'p2', pin: [.20, .45], r: .1, label: 'Colonne e archi del portico', t: 'Gruppi di colonne con capitelli diversi reggono gli archi del portale più a nord della facciata.' }
      ] },
    campanile: {
      title: 'Il campanile', sub: 'Fotocromia, 1890–1900', item: 'campanile', image: 'campanileFoto', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'down', to: 'exterior', label: 'Facciata ovest' }, { dir: 'left', to: 'campanile-crollo', label: 'Il crollo del 1902' }, { dir: 'right', to: 'campanile-oggi', label: 'Il campanile oggi' }, { dir: 'up', to: 'campanile-disegno', label: 'Prospetto e sezione, 1831' }],
      hot: [
        { key: 'c1', pin: [.785, .04], r: .06, label: 'L’angelo in cima', t: 'In cima alla cuspide piramidale c’è l’arcangelo Gabriele, una statua dorata che gira come banderuola.' },
        { key: 'c2', pin: [.785, .23], r: .07, label: 'Venezia tra i leoni', t: 'Il pannello sotto la cuspide mostra Venezia in veste di Giustizia, seduta tra due leoni.' },
        { key: 'c3', pin: [.785, .31], r: .07, label: 'La cella campanaria', t: 'Quattro arcate per lato lasciano uscire il suono delle campane, che da qui si sentiva su tutta la città e sulla laguna.' },
        { key: 'c4', pin: [.785, .60], r: .08, label: 'Il fusto di mattoni', t: 'Una canna di mattoni scandita da lesene e da piccole finestre, alta quasi cento metri: 98,6 m con l’angelo.' },
        { key: 'c5', pin: [.42, .70], r: .08, label: 'La basilica sullo sfondo', t: 'La facciata ovest vista dall’altro capo della piazza, con le cupole sopraelevate e i pili con le bandiere.' }
      ] },
    'campanile-crollo': {
      title: 'Il crollo del 1902', sub: 'Fotografia, 14 luglio 1902', item: 'campanile', image: 'campanile1902', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'right', to: 'campanile', label: 'Prima del crollo' }],
      hot: [
        { key: 'r1', pin: [.62, .56], r: .12, label: 'Le macerie', t: 'Il campanile crollò il 14 luglio 1902, senza vittime umane. Le macerie spezzarono la Pietra del Bando e ricoprirono parte della piazza.' },
        { key: 'r2', pin: [.90, .22], r: .08, label: 'La Loggetta', t: 'La Loggetta del Sansovino, ai piedi del campanile, fu sfondata dal crollo. Fu poi ricomposta con i frammenti recuperati.' },
        { key: 'r3', pin: [.26, .34], r: .1, label: 'Palazzo Ducale', t: 'Sullo sfondo a sinistra l’angolo di Palazzo Ducale. Il campanile fu ricostruito «com’era e dov’era» e inaugurato il 25 aprile 1912.' }
      ] },
    'campanile-oggi': {
      title: 'Il campanile oggi', sub: 'Fotografia, 29 agosto 2026', item: 'campanile', image: 'piazza2026', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'left', to: 'campanile', label: 'Prima del crollo' }],
      hot: [
        { key: 'o1', pin: [.895, .38], r: .1, label: 'La torre ricostruita', t: 'Il campanile attuale è la ricostruzione del 1912: stesso fusto di mattoni con le lesene e le finestrelle, ripetuto «com’era e dov’era».' },
        { key: 'o2', pin: [.56, .62], r: .1, label: 'Le cupole sopraelevate', t: 'Dalla piazza si vedono i profili delle cupole sopraelevate dietro la facciata.' }
      ] },
    'campanile-disegno': {
      title: 'Prospetto e sezione del campanile', sub: 'Incisione, 1831', item: 'campanile', image: 'campanile1831', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'down', to: 'campanile', label: 'La torre prima del crollo' }],
      hot: [
        { key: 'd1', pin: [.24, .035], r: .06, label: 'L’angelo', t: 'La statua dorata in cima alla cuspide.' },
        { key: 'd2', pin: [.24, .42], r: .1, label: 'Il prospetto', t: 'Il lato della loggia, dal basamento con la Loggetta fino alla cuspide.' },
        { key: 'd3', pin: [.83, .50], r: .1, label: 'La sezione', t: 'Lo spaccato mostra lo spessore dei muri e la struttura interna del fusto, con la cella campanaria e la cuspide in cima.' },
        { key: 'd4', pin: [.49, .50], r: .08, label: 'Pianta della cella delle campane', t: 'Un quadrato con pilastri e colonne che reggono le arcate da cui esce il suono.' },
        { key: 'd5', pin: [.49, .69], r: .08, label: 'Pianta a terra', t: 'I muri massicci del basamento attorno a un vano centrale; sotto, in tratteggio, l’ingombro della Loggetta.' },
        { key: 'd6', pin: [.24, .88], r: .08, label: 'La Loggetta', t: 'La loggia alla base della torre, sul lato verso la basilica.' }
      ] },
    'angolo-tesoro': {
      title: 'Pilastri acritani e Tetrarchi', sub: 'Fianco sud · fotocromia, 1890–1900', item: 'pilastri', image: 'phcColonne', kmax: 5, plan: null, ext: true, prev: 'cavalli',
      nav: [{ dir: 'back', to: 'sud-ovest', label: 'Angolo sud-ovest e fianco sud' }],
      hot: [
        { key: 'z1', pin: [.40, .55], r: .1, label: 'Il primo pilastro acritano', t: 'Pilastro quadrato scolpito a vasi, tralci e palmette. Viene dalla chiesa di San Polieucto a Costantinopoli (VI sec.); il nome «acritani» nasce da una leggenda sulla vittoria di Acri (1258).' },
        { key: 'z2', pin: [.60, .50], r: .1, label: 'Il secondo pilastro', t: 'Il secondo pilastro, più vicino a chi guarda: sulla faccia in luce un vaso da cui escono i tralci.' },
        { key: 'z3', pin: [.95, .72], r: .08, label: 'I Tetrarchi', t: 'In basso a destra, tagliato dal bordo, il gruppo in porfido dei Tetrarchi, murato all’angolo del Tesoro: quattro figure abbracciate a coppie, portate da Costantinopoli dopo il 1204.' }
      ] }
  };
  for (const k in scenes) { scenes[k].id = k; }

  /* ——— quale scena si apre per ogni scheda ——— */
  const itemScene = {
    'atrio-genesi': 'atrio-genesi', 'atrio-noe1': 'atrio-noe1', 'atrio-noe2': 'atrio-noe2', 'atrio-abramo': 'atrio-abramo', 'atrio-giuseppe3': 'atrio-giuseppe3', 'atrio-mose': 'atrio-mose',
    'navata-nord': 'navata', pentecoste: 'pentecoste', ascensione: 'ascensione', pala: 'pala', altare: 'ciborio',
    'sp-navata': 'ingresso', 'sp-crocera': 'crociera-canaletto', 'ambone-nord': 'pulpito-navarrete', 'batt-fonte': 'battistero',
    'f-cavalli': 'cavalli', tetrarchi: 'angolo-tesoro', pilastri: 'angolo-tesoro', 's-tetrarchi': 'angolo-tesoro', 's-pilastri': 'angolo-tesoro',
    campanile: 'campanile', 's-tesoro': 'sud-ovest', 's-cartaporta': 'sud-ovest', 's-zen': 'sud-ovest', 'f-alipio': 'portico-nord-ovest'
  };
  /* immagini mostrate nella scheda (la prima è quella grande) */
  const itemImages = {
    'f-alipio': ['lunTraslazione', 'ruskinPorch'], 'f-ricci': ['lunVenerazione'], 'f-giudizio': ['lunGiudizio2026', 'lunGiudizio1880', 'hallwylBasilica'], 'f-arrivo': ['lunArrivo'], 'f-trafugamento': ['lunTrafugamento'], 'f-cavalli': ['o_loggia', 'o_cavallo', 'o_iscr1', 'o_iscr2', 'morettiCavallo'],
    'f-up1': ['o_lun1'], 'f-up2': ['o_lun2'], 'f-up3': ['o_lun3'], 'f-up4': ['o_lun4'],
    'f-cupole': ['facciata2026', 'o_cupole1', 'o_cupole2', 'o_lanterna'], 'f-edicole': ['o_edicola'], 'f-finestra': ['o_cuspide'], 'f-sanmarco': ['o_cuspide'],
    'f-santi': ['o_rilievi'], 'f-annunc': ['o_orante', 'o_rilievi'],
    tetrarchi: ['o_tetrarchi', 'phcColonne'], 's-tetrarchi': ['o_tetrarchi', 'phcColonne'], pilastri: ['o_pilastri1', 'o_pilastri2', 'phcColonne'], 's-pilastri': ['o_pilastri1', 'o_pilastri2', 'phcColonne'],
    's-bando': ['o_pietra'], 's-carmagnola': ['o_carmagnola'], 'n-trifora': ['o_trifora'], zen: ['o_tomba1'],
    campanile: ['campanileFoto', 'campanile1831', 'campanile1902', 'piazza2026', 'piazzetta1895', 'hallwylPiazza', 'brutailsPiazza', 'piazza1723'],
    's-tesoro': ['fiancoSud1876'], 's-cartaporta': ['fiancoSud1876'], 's-zen': ['fiancoSud1876'], 'pietra-bando': ['o_pietra', 'fiancoSud1876'],
    'atrio-genesi': ['adamoEva'], 'atrio-noe1': ['noeVolta', 'noeArcobaleno', 'noeArca'], 'atrio-noe2': ['noeEbbrezza'], 'atrio-abramo': ['abramo'],
    'atrio-giuseppe3': ['giuseppe'], 'atrio-mose': ['esodo'],
    pentecoste: ['pentecosteDett'], ascensione: ['orante'], emmanuele: ['abacuc', 'osea', 'isaia', 'geremia'],
    'arco-ovest': ['getsemani', 'lavanda', 'crocifissione'], 'arco-est': ['visitazione'],
    'sp-navata': ['canNave', 'tupper', 'phcInterno'], 'sp-crocera': ['canCrociera', 'brass', 'guardi'],
    iconostasi: ['brutailsIconostasi', 'navarrete', 'o_apostoli'], 'ambone-nord': ['navarrete', 'o_ambone1', 'o_ambone2'], 'ambone-sud': ['o_pulpito'],
    altare: ['o_altare', 'o_ciborio'], pala: ['palaColore', 'palaFoto', 'palaIncisione'], sacrestia: ['o_portasacr'],
    'batt-fonte': ['stuartSmith', 'brandeis', 'schram', 'o_fonte', 'battista'], 'tomba-dandolo': ['ruskinDandolo'],
    pavimento: ['sargent', 'o_pav1', 'o_pav2', 'o_pav3', 'o_pav4', 'o_pav5', 'o_pav6', 'o_pav7', 'o_pav8', 'o_pav9']
  };

  /* ogni elemento dell'interno che ha immagini ma nessuna scena scritta a mano riceve una scena con la prima immagine:
     compare così sulla pianta con la fotocamera e si apre come le altre (le immagini restanti stanno nella scheda) */
  (function () {
    const SM = window.SM; if (!SM || !SM.it) return;
    const bbox = g => {
      if (g.m && g.m[0]) return [g.m[0][0], g.m[0][1], g.m[0][0], g.m[0][1]];
      if (g.c) return [g.c[0] - g.c[2], g.c[1] - g.c[2], g.c[0] + g.c[2], g.c[1] + g.c[2]];
      if (g.r) { const r = Array.isArray(g.r[0]) ? g.r[0] : g.r; return [r[0], r[1], r[0] + r[2], r[1] + r[3]]; }
      if (g.p) { const n = (g.p.match(/-?\d+\.?\d*/g) || []).map(Number), xs = [], ys = []; for (let i = 0; i + 1 < n.length; i += 2) { xs.push(n[i]); ys.push(n[i + 1]); } return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
      return null;
    };
    for (const it of SM.it) {
      if (itemScene[it.id] || !itemImages[it.id] || !it.g) continue;
      const g = it.g.v || it.g.t; if (!g || it.g.fo || it.g.fs || it.g.fn || it.g.x) continue;
      const b = bbox(g), im = images[itemImages[it.id][0]]; if (!im) continue;
      scenes[it.id] = { id: it.id, title: it.n, sub: im.title + ' · ' + im.date, item: it.id, image: itemImages[it.id][0], kmax: 6, plan: b ? [+((b[0] + b[2]) / 2).toFixed(2), +((b[1] + b[3]) / 2).toFixed(2)] : null, hot: [], implicit: true };
      itemScene[it.id] = it.id;
    }
  })();

  /* indici inversi: da immagine a schede, scene ed epoche esterne */
  const imageItems = {}, imageScene = {}, imageEpoch = {};
  for (const id in itemImages) for (const k of itemImages[id]) (imageItems[k] = imageItems[k] || []).push(id);
  for (const k in scenes) (imageScene[scenes[k].image] = imageScene[scenes[k].image] || []).push(k);
  for (const e of exterior) if (e.image) (imageEpoch[e.image] = imageEpoch[e.image] || []).push(e.id);

  /* elenco «Vedute da vicino»: le scene raggruppate (la scena di dettaglio con parent resta fuori) */
  const sceneGroups = [
    { n: 'Atrio', ids: ['atrio-genesi', 'atrio-noe1', 'atrio-noe2', 'atrio-abramo', 'atrio-giuseppe3', 'atrio-mose'] },
    { n: 'Navate e cupole', ids: ['ingresso', 'navata', 'pentecoste', 'ascensione'] },
    { n: 'Presbiterio', ids: ['ciborio', 'pala', 'pala-incisione'] },
    { n: 'Viste storiche dell’interno', ids: ['navata-canaletto', 'crociera-canaletto', 'galleria-fotocromia', 'pulpito-navarrete', 'battistero'] },
    { n: 'Attorno alla basilica', ids: ['sud-ovest', 'angolo-tesoro', 'nord-ovest', 'portico-nord-ovest', 'cavalli'] },
    { n: 'Il campanile', ids: ['campanile', 'campanile-crollo', 'campanile-oggi', 'campanile-disegno'] }
  ];
  /* le scene create dal generatore finiscono in un gruppo a parte */
  { const known = new Set(sceneGroups.flatMap(g => g.ids)), more = Object.keys(scenes).filter(k => !known.has(k) && !scenes[k].parent);
    if (more.length) sceneGroups.splice(sceneGroups.length - 2, 0, { n: 'Altri mosaici e dettagli dell’interno', ids: more }); }

  /* frecce della veduta della facciata: verso i fianchi e il campanile */
  const exteriorNav = [
    { dir: 'left', to: 'nord-ovest', label: 'Angolo nord-ovest e fianco nord' },
    { dir: 'right', to: 'sud-ovest', label: 'Angolo sud-ovest e fianco sud' },
    { dir: 'up', to: 'campanile', label: 'Il campanile' }
  ];

  window.SM_MEDIA = { exteriorNav, images, themes, exterior, scenes, sceneGroups, itemScene, itemImages, imageItems, imageScene, imageEpoch, home: 'e1982' };
})();
