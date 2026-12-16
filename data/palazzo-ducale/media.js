/* Immagini, scene e aree cliccabili del Palazzo Ducale.
   Tutte le immagini sono di pubblico dominio (o CC0): vedi i crediti in `images` e il file CREDITS.md.
   Le coordinate delle aree (poly, pin) sono normalizzate 0–1 sull'immagine (x da sinistra, y dall'alto);
   per le aree sulle vedute esterne si usano pixel dell'immagine e il helper px().
   Le aree sono tracciate a mano: sono indicative, non rilievi.                                       */
(function () {
  'use strict';
  const IMG = 'assets/img/palazzo-ducale/';
  const COMMONS = t => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(t.replace(/ /g, '_'));
  /* Commons: licenza di default + pagina del file */
  const CM = (title, o) => Object.assign({ license: 'Pubblico dominio', source: COMMONS(title) }, o);
  const RIJKS = 'Rijksmuseum, Amsterdam';
  const LOC = n => 'Library of Congress (LCCN ' + n + ')';
  const NAYA = 'Carlo Naya';
  const NAYANOTE = n => 'N. ' + n + ' del catalogo di Naya (attivo a Venezia fino al 1882).';
  const ZANOTTO = 'Francesco Zanotto';
  const ZANHOLDER = '«Il Palazzo Ducale di Venezia illustrato» (Internet Archive)';
  const HOUSTON = 'Gary Houston';
  const WRIGHT = 'George Newenham Wright';
  const PHC = 'Photochrom Print Collection';
  const STRAFF = 'Da G. Strafforello, «La patria» (UTET, 1902)';

  /* temi della Fototeca */
  const themes = [
    { id: 'fac', n: 'Facciate e vedute' },
    { id: 'det', n: 'Porta della Carta e dettagli' },
    { id: 'cor', n: 'Cortile e scale' },
    { id: 'sal', n: 'Sale e dipinti' },
    { id: 'pri', n: 'Prigioni e Ponte dei Sospiri' },
    { id: 'dis', n: 'Disegni e piante' }
  ];

  /* ——— immagini e crediti ——— */
  const images = {
    /* — facciate e vedute — */
    barbari1500: CM("Jacopo de' Barbari - View of Venice - Google Art Project (cropped).jpg", { file: 'barbari-1500.jpg', w: 1231, h: 729, year: 1500, kind: 'Xilografia', theme: 'fac',
      title: 'Il Palazzo Ducale nella veduta di Venezia', author: 'Jacopo de’ Barbari', date: '1500', holder: 'Minneapolis Institute of Art',
      note: 'Ritaglio del palazzo dalla grande veduta a volo d’uccello (prima edizione).' }),
    incisione1700: CM('Gezicht op het dogepaleis te Venetië, RP-P-2018-3456.jpg', { file: 'incisione-1700.jpg', w: 1716, h: 1415, year: 1700, kind: 'Incisione', theme: 'fac',
      title: 'Veduta del Palazzo Ducale («Palais de St Marc»)', author: 'Anonimo', date: 'ca. 1670–1750', license: 'CC0', holder: RIJKS + ' (RP-P-2018-3456)',
      note: 'Datazione larga: la facciata è quella tra Sei e Settecento.' }),
    marieschi1735: CM("Marieschi The Doge's Palace.jpg", { file: 'marieschi-1735.jpg', w: 1750, h: 1367, year: 1735, kind: 'Dipinto', theme: 'fac',
      title: 'Il Palazzo Ducale', author: 'Michele Marieschi', date: '1735', holder: '—',
      note: 'La pagina di Commons non indica la collezione.' }),
    guardi1785: CM("Guardi - Follower of - Doge's Palace and Libreria from the Laguna, c. 1785-1790, Cat. 301.jpg", { file: 'guardi-1785.jpg', w: 1893, h: 1403, year: 1785, kind: 'Dipinto', theme: 'fac',
      title: 'Il Palazzo Ducale e la Libreria dalla laguna', author: 'Seguace di Francesco Guardi', date: 'ca. 1785–1790', holder: 'Philadelphia Museum of Art (cat. 301)' }),
    albumina1870: CM('Exterieur van het Dogepaleis in Venetië, RP-F-F01215-AY.jpg', { file: 'albumina-1870.jpg', w: 1840, h: 1349, year: 1870, kind: 'Fotografia', theme: 'fac',
      title: 'Esterno del Palazzo Ducale', author: 'Anonimo', date: 'ca. 1870–1875', license: 'CC0', holder: RIJKS + ' (RP-F-F01215-AY)',
      note: 'Stampa all’albumina.' }),
    fotocromiaMolo: CM("The Doges' Palace, Venice, Italy-LCCN2001700991.tif", { file: 'fotocromia-molo.jpg', w: 1795, h: 1303, year: 1895, kind: 'Fotocromia', theme: 'fac',
      title: 'Il Palazzo Ducale', author: PHC, date: 'tra il 1890 e il 1900', holder: LOC('2001700991') }),
    fotocromiaPiazzetta: CM("The Doges' Palace and the Piazzetta, Venice, Italy-LCCN2001700990.tif", { file: 'fotocromia-piazzetta.jpg', w: 1809, h: 1327, year: 1895, kind: 'Fotocromia', theme: 'fac',
      title: 'Il Palazzo Ducale e la Piazzetta', author: PHC, date: 'tra il 1890 e il 1900', holder: LOC('2001700990') }),
    piazzetta2005: CM('Palazzo-Ducale-Venice-20050524-033.jpg', { file: 'piazzetta-2005.jpg', w: 1920, h: 1271, year: 2005, kind: 'Fotografia', theme: 'fac',
      title: 'La facciata sulla Piazzetta', author: HOUSTON, date: '24 maggio 2005', license: 'CC0', holder: '—' }),
    molo2005: CM('Palazzo-Ducale-Venice-20050524-036.jpg', { file: 'molo-2005.jpg', w: 1920, h: 1271, year: 2005, kind: 'Fotografia', theme: 'fac',
      title: 'La facciata sul Molo', author: HOUSTON, date: '24 maggio 2005', license: 'CC0', holder: '—' }),
    portico2005: CM('Palazzo-Ducale-Venice-20050524-038.jpg', { file: 'portico-2005.jpg', w: 1280, h: 847, year: 2005, kind: 'Fotografia', theme: 'fac',
      title: 'Portico e loggia all’angolo sud-ovest', author: HOUSTON, date: '24 maggio 2005', license: 'CC0', holder: '—' }),

    /* — Porta della Carta e dettagli — */
    balconeMolo2005: CM('Justice-Palazzo-Ducale-Venice-20050524-041.jpg', { file: 'balcone-molo-2005.jpg', w: 1257, h: 1900, year: 2005, kind: 'Fotografia', theme: 'det',
      title: 'Il balcone sul Molo, con la Giustizia in cima', author: HOUSTON, date: '24 maggio 2005', license: 'CC0', holder: '—' }),
    angolo2005: CM('Palazzo-Ducale-Venice-20050524-037.jpg', { file: 'angolo-2005.jpg', w: 1280, h: 847, year: 2005, kind: 'Fotografia', theme: 'det',
      title: 'L’angolo sud-ovest con l’arcangelo Michele', author: HOUSTON, date: '24 maggio 2005', license: 'CC0', holder: '—' }),
    angoloGiudizio: CM("Angle of the Portico of the Ducal Palace, Venice - with carving of 'The Judgment of Solomon'.jpg", { file: 'angolo-giudizio.jpg', w: 836, h: 961, year: 1865, kind: 'Fotografia', theme: 'det',
      title: 'L’angolo del portico con il Giudizio di Salomone', author: NAYA, date: 'anni Sessanta dell’Ottocento', holder: 'National Galleries of Scotland (via Flickr Commons)',
      note: 'Stampa all’albumina (PGP R 753). La pagina d’origine indica «nessuna restrizione nota sul copyright»; l’autore morì nel 1882.' }),
    portaCarta1: CM('Porta della Carta, Palazzo Ducale, Venetië, RP-F-1917-34.jpg', { file: 'porta-della-carta-1.jpg', w: 1176, h: 1609, year: 1875, kind: 'Fotografia', theme: 'det',
      title: 'La Porta della Carta', author: 'Anonimo', date: '1851–1900', license: 'CC0', holder: RIJKS + ' (RP-F-1917-34)' }),
    portaCarta2: CM('Venezia porta della Carta e angolo del palazzo Ducale.jpg', { file: 'porta-della-carta-2.jpg', w: 1280, h: 1646, year: 1902, kind: 'Incisione', theme: 'det',
      title: 'La Porta della Carta e l’angolo del palazzo', author: 'Incisore ignoto', date: '1902', holder: STRAFF }),
    portaCarta3: CM('Christian Jank Venezia Porta della Carta.jpg', { file: 'porta-della-carta-3.jpg', w: 743, h: 983, year: 1856, kind: 'Gouache', theme: 'det',
      title: 'La Porta della Carta', author: 'Christian Jank', date: '27 giugno 1856', holder: '—' }),
    zanottoBalcone: CM('Zanotto, Francesco - Il Palazzo Ducale di Venezia - Tavola II.jpg', { file: 'zanotto-balcone-molo.jpg', w: 982, h: 1841, year: 1853, kind: 'Incisione', theme: 'det',
      title: 'Il balcone sul Molo (tavola II)', author: ZANOTTO, date: '1853', holder: ZANHOLDER }),
    zanottoCapitelliPiazzetta: CM('Zanotto, Francesco - Il Palazzo Ducale di Venezia - Capitals Tavola III.jpg', { file: 'zanotto-capitelli-piazzetta.jpg', w: 1665, h: 1196, year: 1853, kind: 'Incisione', theme: 'det',
      title: 'Capitelli del portico verso la Piazzetta (tavola III)', author: ZANOTTO, date: '1853', holder: ZANHOLDER }),
    zanottoCapitelliAngolo: CM('Ilpalazzoducaled01zano_orig_0222.jpg', { file: 'zanotto-capitelli-angolo.jpg', w: 1789, h: 1325, year: 1853, kind: 'Incisione', theme: 'det',
      title: 'Capitelli dell’angolo (tavola II bis)', author: ZANOTTO, date: '1853', holder: ZANHOLDER }),

    /* — cortile e scale — */
    cortileFotocromia: CM("A court in the Doges' Palace, Venice, Italy-LCCN2001700995.jpg", { file: 'cortile-fotocromia.jpg', w: 1817, h: 1321, year: 1895, kind: 'Fotocromia', theme: 'cor',
      title: 'Un cortile del Palazzo Ducale', author: PHC, date: 'tra il 1890 e il 1900', holder: LOC('2001700995') }),
    cortile2005: CM('Courtyard-Palazzo-Ducale-20050527-007.jpg', { file: 'cortile-2005.jpg', w: 1257, h: 1900, year: 2005, kind: 'Fotografia', theme: 'cor',
      title: 'Il fondo del cortile: l’Arco Foscari e la facciata dell’orologio', author: HOUSTON, date: '27 maggio 2005', license: 'CC0', holder: '—' }),
    cortileNaya: CM('Naya, Carlo (1816-1882) - n. 068 - Cortile del Palazzo Ducale.jpg', { file: 'cortile-naya.jpg', w: 697, h: 536, year: 1870, kind: 'Fotografia', theme: 'cor',
      title: 'Il cortile del Palazzo Ducale', author: NAYA, date: 'ca. 1860–1875', holder: '—', note: NAYANOTE('68') }),
    pozzoNaya: CM('Naya, Carlo (1816-1882) - n. 586 - Venezia - Pozzo di palazzo Ducale.jpg', { file: 'pozzo-naya.jpg', w: 559, h: 733, year: 1870, kind: 'Fotografia', theme: 'cor',
      title: 'Una vera da pozzo del cortile', author: NAYA, date: 'prima del 1882', holder: '—', note: NAYANOTE('586') }),
    scalaNaya1: CM('Naya, Carlo (1816-1882) - n. 054A - Venezia - Scala dei giganti.jpg', { file: 'scala-giganti-naya-1.jpg', w: 793, h: 602, year: 1870, kind: 'Fotografia', theme: 'cor',
      title: 'La Scala dei Giganti', author: NAYA, date: 'prima del 1882', holder: '—', note: NAYANOTE('54A') }),
    scalaNaya2: CM('Naya, Carlo (1816-1882) - n. 06 - Venezia - Scala dei giganti.jpg', { file: 'scala-giganti-naya-2.jpg', w: 664, h: 748, year: 1870, kind: 'Fotografia', theme: 'cor',
      title: 'La Scala dei Giganti', author: NAYA, date: 'prima del 1882', holder: '—', note: NAYANOTE('6') }),
    scalaFoto: CM('Venezia-Scale dei Giganti-Statue da Jac. Sansovino 1554-66- Ornamenti daRizzo, RP-F-F02126.jpg', { file: 'scala-giganti-foto.jpg', w: 1252, h: 985, year: 1875, kind: 'Fotografia', theme: 'cor',
      title: 'La Scala dei Giganti', author: 'Anonimo', date: '1851–1900', license: 'CC0', holder: RIJKS + ' (RP-F-F02126)',
      note: 'Il titolo sull’opera è «Venezia – Scale dei Giganti – Statue da Jac. Sansovino 1554-66 – Ornamenti da Rizzo».' }),
    scalaGuardi: CM('Guardi Palace Steps.JPG', { file: 'scala-giganti-guardi.jpg', w: 1323, h: 1700, year: 1775, kind: 'Dipinto', theme: 'cor',
      title: 'La Scala dei Giganti («Palace Steps»)', author: 'Francesco Guardi', date: 'anni Settanta del Settecento', holder: 'Muzeum Narodowe, Varsavia (M.Ob.2764)' }),
    scalaCanaletto: CM('Giovanni Antonio Canal, il Canaletto - Scala dei Giganti - WGA03967.jpg', { file: 'scala-giganti-canaletto.jpg', w: 666, h: 917, year: 1765, kind: 'Veduta', theme: 'cor',
      title: 'La Scala dei Giganti', author: 'Canaletto (Giovanni Antonio Canal)', date: '1765', holder: 'Collezione privata (WGA 03967)' }),
    incoronazioneDoge: CM('The Coronation of the Doge on the Scala dei Giganti by Canaletto, drawing.jpg', { file: 'incoronazione-doge.jpg', w: 1857, h: 1317, year: 1760, kind: 'Disegno', theme: 'cor',
      title: 'L’incoronazione del doge sulla Scala dei Giganti', author: 'Canaletto (Giovanni Antonio Canal)', date: 'senza data (Canaletto morì nel 1768)', holder: 'Fotografia di Sotheby’s',
      note: 'Penna e inchiostro bruno con acquerello, 389 × 554 mm.' }),
    scalaWright: CM("The Giants' Stairs, Ducal Palace, Venice - Wright George Newenham - 1842.jpg", { file: 'scala-giganti-wright.jpg', w: 489, h: 793, year: 1842, kind: 'Incisione', theme: 'cor',
      title: 'La Scala dei Giganti', author: WRIGHT, date: '1842', holder: 'travelogues.gr', note: 'Titolo originale: «The Giants’ Stairs, Ducal Palace, Venice».' }),

    /* — sale e dipinti — */
    maggiorConsiglio1: CM('Venezia, Salle del maggior consiglio, RP-F-F18122.jpg', { file: 'sala-maggior-consiglio-1.jpg', w: 1144, h: 882, year: 1875, kind: 'Fotografia', theme: 'sal',
      title: 'La sala del Maggior Consiglio', author: 'Anonimo', date: '1851–1900', license: 'CC0', holder: RIJKS + ' (RP-F-F18122)' }),
    maggiorConsiglio2: CM('Zaal van de Grote Raad in het Dogepaleis in Venetië Salle du Grand Conseil au Palais Ducal (titel op object), RP-F-F01002-G.jpg', { file: 'sala-maggior-consiglio-2.jpg', w: 1345, h: 1023, year: 1870, kind: 'Fotografia', theme: 'sal',
      title: 'La sala del Maggior Consiglio', author: 'Carlo Ponti', date: '1860–1881', license: 'CC0', holder: RIJKS + ' (RP-F-F01002-G)' }),
    maggiorConsiglio3: CM('Venetië (Dogenpaleis), RP-F-00-5384.jpg', { file: 'sala-maggior-consiglio-3.jpg', w: 1325, h: 1022, year: 1875, kind: 'Fotografia', theme: 'sal',
      title: 'La sala del Maggior Consiglio', author: 'Anonimo', date: '1851–1900', license: 'CC0', holder: RIJKS + ' (RP-F-00-5384)',
      note: 'Il titolo sull’opera è «Venetië (Dogenpaleis)»: la sala è identificata da noi e può essere imprecisa.' }),
    salaConsiglioWright: CM("Hall of the Council, Doge's Palace, Venice - Wright George Newenham - 1842.jpg", { file: 'sala-consiglio-wright.jpg', w: 793, h: 644, year: 1842, kind: 'Incisione', theme: 'sal',
      title: 'La sala del Consiglio', author: WRIGHT, date: '1842', holder: 'travelogues.gr',
      note: 'Titolo originale: «Hall of the Council, Doge’s Palace, Venice». L’identificazione con la sala del Maggior Consiglio è nostra.' }),
    trionfoVenezia: CM('Veronese-Triomphe de Venise.jpg', { file: 'trionfo-di-venezia.jpg', w: 1269, h: 1849, year: 1585, kind: 'Dipinto', theme: 'sal',
      title: 'Il Trionfo di Venezia', author: 'Paolo Veronese', date: 'ca. 1585', holder: 'Palazzo Ducale, sala del Maggior Consiglio',
      note: 'Ritaglio di Beao (2023) dalla fotografia del soffitto.' }),
    scrutinio1866: CM("Scrutiny of Votes at the Doge's Palace, Venice, for the Annexation of Venice to Kingdom of Italy - ILN 1866.jpg", { file: 'scrutinio-1866.jpg', w: 1876, h: 1347, year: 1866, kind: 'Incisione', theme: 'sal',
      title: 'Lo spoglio dei voti del plebiscito nel Palazzo Ducale', author: 'The Illustrated London News', date: '17 novembre 1866', holder: '—',
      note: 'Dall’Illustrated London News, p. 476.' }),
    anticollegioHansen: CM('Heinrich Hansen - Sala del Anticollegio i Dogepaladset i Venedig.jpg', { file: 'anticollegio-hansen.jpg', w: 1231, h: 1523, year: 1869, kind: 'Dipinto', theme: 'sal',
      title: 'La sala dell’Anticollegio', author: 'Heinrich Hansen', date: '1869', holder: '—' }),
    rattoEuropa: CM('Paolo Veronese - The Rape of Europa (detail) - WGA24933.jpg', { file: 'ratto-europa.jpg', w: 1129, h: 1000, year: 1580, kind: 'Dipinto', theme: 'sal',
      title: 'Il Ratto d’Europa (particolare)', author: 'Paolo Veronese', date: 'ca. 1578–1580', holder: 'Web Gallery of Art (WGA 24933)',
      note: 'Datato 1578 o 1580, secondo le fonti.' }),
    collegioNaya: CM('Naya, Carlo (1816-1882) - n. 225 - Venezia - Sala del Collegio.jpg', { file: 'collegio-naya.jpg', w: 691, h: 526, year: 1870, kind: 'Fotografia', theme: 'sal',
      title: 'La sala del Collegio', author: NAYA, date: 'prima del 1882', holder: '—', note: NAYANOTE('225') }),
    collegioLepanto: CM('(CLEMENT1894Venice)_pg431_Sala_del_Collegio._Votive_Picture_of_tbe_Battle_of_Lepanto.jpg', { file: 'collegio-lepanto.jpg', w: 1431, h: 1133, year: 1894, kind: 'Incisione', theme: 'sal',
      title: 'Sala del Collegio: il quadro votivo della battaglia di Lepanto', author: 'C. E. Clement, «The Queen of the Adriatic»', date: '1894', holder: 'British Library (HMNTS 10132.bb.28)',
      note: 'Tavola a p. 431.' }),
    senatoNaya: CM('Naya, Carlo (1816-1882) - n. 238 - Venezia - Sala del Senato.jpg', { file: 'senato-naya.jpg', w: 700, h: 530, year: 1870, kind: 'Fotografia', theme: 'sal',
      title: 'La sala del Senato', author: NAYA, date: 'prima del 1882', holder: '—', note: NAYANOTE('238') }),
    consiglioDieci: CM('Zanotto, Francesco - Il Palazzo Ducale di Venezia - Sala del Consiglio dei Dieci.jpg', { file: 'consiglio-dieci.jpg', w: 1322, h: 1177, year: 1841, kind: 'Incisione', theme: 'sal',
      title: 'Prospettiva della sala del Consiglio dei Dieci', author: ZANOTTO, date: '1841', holder: ZANHOLDER }),

    /* — prigioni e Ponte dei Sospiri — */
    ponteSospiriPonti: CM('Ponte dei Sospiri - Carlo Ponti. LCCN2013650408.jpg', { file: 'ponte-sospiri-ponti.jpg', w: 1133, h: 1569, year: 1890, kind: 'Fotografia', theme: 'pri',
      title: 'Il Ponte dei Sospiri', author: 'Carlo Ponti', date: 'ca. 1890', holder: LOC('2013650408') }),
    ponteSospiriTurner: CM('Horror und Delight-Turner-Venice, the Bridge of Sighs DSC2139.jpg', { file: 'ponte-sospiri-turner.jpg', w: 1400, h: 930, year: 1840, kind: 'Dipinto', theme: 'pri',
      title: 'Venezia, il Ponte dei Sospiri', author: 'J. M. W. Turner', date: '1840', license: 'CC0', holder: 'Tate (N00527)',
      note: 'Fotografia dell’opera di Wuselig (2019), CC0; il dipinto è di pubblico dominio.' }),
    ponteSospiri1: CM('Venezia, ponte dei sospiri, RP-F-F18111.jpg', { file: 'ponte-sospiri-1.jpg', w: 710, h: 888, year: 1875, kind: 'Fotografia', theme: 'pri',
      title: 'Il Ponte dei Sospiri', author: 'Anonimo', date: '1851–1900', license: 'CC0', holder: RIJKS + ' (RP-F-F18111)' }),
    ponteSospiriSalviati: CM('Ponte dei Sospiri, RP-F-F17181.jpg', { file: 'ponte-sospiri-salviati.jpg', w: 861, h: 1042, year: 1865, kind: 'Fotografia', theme: 'pri',
      title: 'Il Ponte dei Sospiri', author: 'Paolo Salviati', date: 'ca. 1860–1870', license: 'CC0', holder: RIJKS + ' (RP-F-F17181)' }),
    ponteSospiri1902: CM('Venezia palazzo Ducale il Ponte dei Sospiri.jpg', { file: 'ponte-sospiri-1902.jpg', w: 1360, h: 1800, year: 1902, kind: 'Incisione', theme: 'pri',
      title: 'Il Ponte dei Sospiri', author: 'Franz Robert Richard Brendámour', date: '1902', holder: STRAFF }),
    cella: CM('Cellule du Palais des prisons (Venice).jpg', { file: 'cella.jpg', w: 1275, h: 1700, year: 2025, kind: 'Fotografia', theme: 'pri',
      title: 'Una cella del Palazzo delle Prigioni', author: 'Van Der Meulen Christofle', date: '8 marzo 2025', license: 'CC0', holder: '—' }),
    piombi: CM('Piombi Prison.jpg', { file: 'piombi.jpg', w: 700, h: 466, year: 2012, kind: 'Fotografia', theme: 'pri',
      title: 'Interno dei Piombi', author: 'Viktor Omsky', date: '2012', holder: 'vseturisty.ru',
      note: 'L’autore l’ha dedicata al pubblico dominio «per qualsiasi scopo e senza condizioni» (dichiarazione riportata da Commons).' }),

    /* — piante, ridisegnate da Zanotto (1841) — */
    pianta0: CM('Palazzo Ducale Venezia Tavola 11, Francesco Zanotto-notxt.svg', { file: 'plan-p0.png', w: 1920, h: 1198, year: 1841, kind: 'Pianta', theme: 'dis',
      title: 'Tavola 11 · Pianta del piano terra', author: ZANOTTO, date: '1841 (ridisegno vettoriale del 2014)', holder: 'Wikimedia Commons', note: 'Versione senza scritte, usata come fondo della pianta di studio.' }),
    pianta1: CM('Palazzo Ducale Venezia Tavola 12, Francesco Zanotto-notxt.svg', { file: 'plan-p1.png', w: 1920, h: 1238, year: 1841, kind: 'Pianta', theme: 'dis',
      title: 'Tavola 12 · Pianta del piano delle logge', author: ZANOTTO, date: '1841 (ridisegno vettoriale del 2014)', holder: 'Wikimedia Commons', note: 'Versione senza scritte, usata come fondo della pianta di studio.' }),
    pianta2: CM('Palazzo Ducale Venezia Tavola 13, Francesco Zanotto-notxt.svg', { file: 'plan-p2.png', w: 1920, h: 1238, year: 1841, kind: 'Pianta', theme: 'dis',
      title: 'Tavola 13 · Pianta del primo piano nobile', author: ZANOTTO, date: '1841 (ridisegno vettoriale del 2014)', holder: 'Wikimedia Commons', note: 'Versione senza scritte, usata come fondo della pianta di studio.' }),
    pianta3: CM('Palazzo Ducale Venezia Tavola 14, Francesco Zanotto-notxt.svg', { file: 'plan-p3.png', w: 1920, h: 1238, year: 1841, kind: 'Pianta', theme: 'dis',
      title: 'Tavola 14 · Pianta del secondo piano nobile', author: ZANOTTO, date: '1841 (ridisegno vettoriale del 2014)', holder: 'Wikimedia Commons', note: 'Versione senza scritte, usata come fondo della pianta di studio.' }),
    zanottoProspetto: CM('Palazzo Ducale Venezia Tavola 1, Francesco Zanotto.png', { file: 'zanotto-prospetto.jpg', w: 1407, h: 717, year: 1841, kind: 'Disegno', theme: 'dis',
      title: 'Prospetto del Palazzo Ducale (tavola I)', author: ZANOTTO, date: '1841', holder: ZANHOLDER })
  };
  for (const k in images) {
    const im = images[k];
    im.id = k; im.src = IMG + im.file; im.thumb = IMG + 't/' + im.file;
    im.via = /archive\.org/.test(im.source) ? 'Internet Archive' : 'Wikimedia Commons';
    im.srcLabel = { 'Internet Archive': 'Tavola su Internet Archive', 'Wikimedia Commons': 'Pagina su Commons' }[im.via];
    im.lic = [im.license, im.holder].filter(x => x && x !== '—').join(' · '); // licenza · detentore (senza trattini)
  }

  /* ——— helper di disegno delle aree ——— */
  const px = (img, pts) => pts.map(p => [p[0] / img.w, Math.min(1, p[1] / img.h)]);

  /* ——— aree cliccabili sulle vedute d’insieme (pixel dell’immagine → coordinate normalizzate) ——— */

  const BA = images.barbari1500;
  const IN = images.incisione1700;
  const MA = images.marieschi1735;
  const GU = images.guardi1785;
  const AL = images.albumina1870;
  const PH = images.fotocromiaMolo;
  const HO = images.piazzetta2005;
  const bHot = [
    { key: 'b-palazzo', item: 'molo-facciata', label: 'Il fronte sul Molo', poly: px(BA, [[698, 205],[870, 205],[872, 314],[700, 316]]), cls: 'soft' },
    { key: 'b-muro', item: 'muro-losanghe', label: 'Il muro a losanghe', poly: px(BA, [[702, 232],[868, 232],[868, 262],[702, 262]]) },
    { key: 'b-loggia', item: 'loggia', label: 'La loggia', poly: px(BA, [[702, 262],[868, 262],[868, 282],[702, 282]]) },
    { key: 'b-portico', item: 'portico', label: 'Il portico', poly: px(BA, [[702, 282],[870, 282],[872, 314],[700, 316]]) }
  ];
  const iHot = [
    { key: 'i-balcone', item: 'balcone-molo', label: 'Il balcone centrale con la Giustizia', poly: px(IN, [[870, 395],[1030, 395],[1030, 715],[870, 715]]) },
    { key: 'i-muroS', item: 'muro-losanghe', label: 'Il muro a losanghe', poly: px(IN, [[177, 498],[869, 498],[869, 715],[177, 715]]) },
    { key: 'i-muroD', item: 'muro-losanghe', label: 'Il muro a losanghe', poly: px(IN, [[1024, 498],[1716, 498],[1716, 715],[1024, 715]]) },
    { key: 'i-corona', item: 'coronamento', label: 'Il coronamento', poly: px(IN, [[170, 440],[1716, 440],[1716, 498],[170, 498]]) },
    { key: 'i-loggia', item: 'loggia', label: 'La loggia', poly: px(IN, [[177, 732],[1716, 732],[1716, 950],[177, 950]]) },
    { key: 'i-portico', item: 'portico', label: 'Il portico', poly: px(IN, [[177, 961],[1716, 961],[1716, 1104],[177, 1104]]) }
  ];
  const mHot = [
    { key: 'm-corona', item: 'coronamento', label: 'Il coronamento', poly: px(MA, [[1010, 611],[1748, 467],[1743, 517],[1011, 649]]) },
    { key: 'm-muro', item: 'muro-losanghe', label: 'Il muro a losanghe', poly: px(MA, [[1011, 649],[1743, 517],[1729, 678],[1013, 769]]) },
    { key: 'm-loggia', item: 'loggia', label: 'La loggia', poly: px(MA, [[1013, 769],[1729, 678],[1715, 829],[1014, 882]]) },
    { key: 'm-portico', item: 'portico', label: 'Il portico', poly: px(MA, [[1014, 882],[1715, 829],[1702, 970],[1016, 987]]) }
  ];
  const gHot = [
    { key: 'g-corona', item: 'coronamento', label: 'Il coronamento', poly: px(GU, [[940, 612],[1548, 612],[1548, 650],[940, 650]]) },
    { key: 'g-muro', item: 'muro-losanghe', label: 'Il muro a losanghe', poly: px(GU, [[940, 650],[1548, 650],[1548, 800],[940, 800]]) },
    { key: 'g-loggia', item: 'loggia', label: 'La loggia', poly: px(GU, [[940, 800],[1548, 800],[1548, 852],[940, 852]]) },
    { key: 'g-portico', item: 'portico', label: 'Il portico', poly: px(GU, [[940, 852],[1548, 852],[1548, 906],[940, 906]]) }
  ];
  const aHot = [
    { key: 'a-piazzetta', item: 'piazzetta-facciata', label: 'La facciata sulla Piazzetta', poly: px(AL, [[31, 614],[900, 297],[900, 1063],[20, 986]]), cls: 'soft' },
    { key: 'a-molo', item: 'molo-facciata', label: 'La facciata sul Molo', poly: px(AL, [[930, 297],[1585, 644],[1585, 1002],[930, 1063]]), cls: 'soft' },
    { key: 'a-bpiaz', item: 'balcone-piazzetta', label: 'Il balcone della Piazzetta', poly: px(AL, [[256, 419],[344, 419],[344, 761],[256, 761]]) },
    { key: 'a-bmolo', item: 'balcone-molo', label: 'Il balcone del Molo', poly: px(AL, [[1329, 434],[1415, 434],[1415, 761],[1329, 761]]) },
    { key: 'a-angolo', item: 'angolo-adamo-eva', label: 'L’angolo con Adamo ed Eva', poly: px(AL, [[875, 675],[978, 675],[978, 1074],[875, 1074]]) }
  ];
  const pHot = [
    { key: 'p-piazz', item: 'piazzetta-facciata', label: 'La facciata sulla Piazzetta', poly: px(PH, [[411, 329],[710, 299],[710, 728],[411, 722]]), cls: 'soft' },
    { key: 'p-molo', item: 'molo-facciata', label: 'La facciata sul Molo', poly: px(PH, [[710, 255],[1733, 255],[1733, 730],[710, 730]]), cls: 'soft' },
    { key: 'p-corona', item: 'coronamento', label: 'Il coronamento', poly: px(PH, [[710, 255],[1733, 255],[1733, 303],[710, 303]]) },
    { key: 'p-muro', item: 'muro-losanghe', label: 'Il muro a losanghe', poly: px(PH, [[710, 303],[1733, 303],[1733, 495],[710, 495]]) },
    { key: 'p-loggia', item: 'loggia', label: 'La loggia', poly: px(PH, [[710, 495],[1733, 495],[1733, 622],[710, 622]]) },
    { key: 'p-portico', item: 'portico', label: 'Il portico', poly: px(PH, [[710, 622],[1733, 622],[1733, 730],[710, 730]]) },
    { key: 'p-balcone', item: 'balcone-molo', label: 'Il balcone del Molo', poly: px(PH, [[1209, 207],[1308, 207],[1308, 503],[1209, 503]]) }
  ];
  const hHot = [
    { key: 'h-corona', item: 'coronamento', label: 'Il coronamento', poly: px(HO, [[130, 523],[1920, 281],[1920, 354],[130, 575]]) },
    { key: 'h-muro', item: 'muro-losanghe', label: 'Il muro a losanghe', poly: px(HO, [[130, 575],[1920, 354],[1920, 741],[130, 861]]) },
    { key: 'h-loggia', item: 'loggia', label: 'La loggia', poly: px(HO, [[130, 861],[1920, 741],[1920, 955],[130, 990]]) },
    { key: 'h-portico', item: 'portico', label: 'Il portico', poly: px(HO, [[89, 991],[1920, 955],[1920, 1215],[89, 1164]]) },
    { key: 'h-capitelli', item: 'capitelli', label: 'I capitelli del portico', poly: px(HO, [[89, 1095],[1920, 1114],[1920, 1163],[89, 1139]]) },
    { key: 'h-balcone', item: 'balcone-piazzetta', label: 'Il balcone della Piazzetta', poly: px(HO, [[816, 336],[995, 336],[995, 796],[816, 796]]) },
    { key: 'h-angolo', item: 'angolo-giudizio', label: 'L’angolo del Giudizio di Salomone', poly: px(HO, [[55, 947],[185, 947],[185, 1207],[55, 1207]]) }
  ];

  /* ——— veduta esterna, per epoche ———
     from/to: anni in cui l'immagine vale · hot: aree cliccabili · view: inquadratura iniziale [cx, cy, zoom]
     kind 'note': anni senza immagini, al posto della veduta una nota tipografica */
  const exterior = [
    { id: 'e800', from: 800, to: 1339, kind: 'note', title: 'Il palazzo prima della pianta', caption: 'Per gli anni prima del 1340 l’atlante non ha immagini del palazzo.',
      note: { kicker: 'Prima del 1340', title: 'Il palazzo prima della pianta', lines: [
        'Nell’811 il governo si trasferisce a Rivoaltus: sull’area del palazzo',
        'sorge un edificio fortificato, con l’aspetto di un castello.',
        'Nel 1173–77 è ristrutturato in forme bizantine.',
        'Di questo primo palazzo la pianta non è documentata:',
        'la pianta nota comincia nel 1340.'] } },
    { id: 'e1340', from: 1340, to: 1599, kind: 'img', image: 'barbari1500', hot: bHot, view: [.64, .36, 3.0], caption: 'Jacopo de’ Barbari, 1500: il palazzo con i fronti gotici sul Molo e sulla Piazzetta. È la più antica immagine raccolta qui e vale anche per gli anni dal 1340.' },
    { id: 'e1600', from: 1600, to: 1732, kind: 'img', image: 'incisione1700', hot: iHot, caption: 'Veduta incisa, tra il 1670 e il 1750 circa: il fronte sul Molo con il balcone centrale e il coronamento.' },
    { id: 'e1733', from: 1733, to: 1769, kind: 'img', image: 'marieschi1735', hot: mHot, view: [.72, .52, 1.6], caption: 'Michele Marieschi, 1735: il fronte sul Molo visto di scorcio.' },
    { id: 'e1770', from: 1770, to: 1859, kind: 'img', image: 'guardi1785', hot: gHot, view: [.66, .54, 2.0], caption: 'Seguace di Francesco Guardi, 1785–90 circa: il palazzo e la Libreria visti dalla laguna.' },
    { id: 'e1860', from: 1860, to: 1889, kind: 'img', image: 'albumina1870', hot: aHot, caption: 'Fotografia all’albumina, 1870–75 circa: l’angolo tra il Molo e la Piazzetta, con le due facciate. È la più antica fotografia d’insieme raccolta qui.' },
    { id: 'e1890', from: 1890, to: 1999, kind: 'img', image: 'fotocromiaMolo', hot: pHot, caption: 'Fotocromia, 1890–1900: il palazzo con il Molo e la Piazzetta. I colori della stampa litografica non sono quelli reali.' },
    { id: 'e2000', from: 2000, to: 2026, kind: 'img', image: 'piazzetta2005', hot: hHot, caption: 'La facciata sulla Piazzetta, fotografata nel 2005.' }
  ];

  /* ——— scene fotografiche ———
     item: scheda collegata · pin: [x,y] normalizzati · t: testo breve mostrato nella barra · to: salta a un'altra scena
     ext: scena di un dettaglio esterno (si esce in piazza) · plan: segno sulla mini-pianta (null = nessuno) · layer: piano mostrato nella mini-pianta */
  const scenes = {
    /* — facciate e dettagli esterni — */
    molo: {
      title: 'La facciata sul Molo', sub: 'Facciata sud · fotografia, 2005', item: 'molo-facciata', image: 'molo2005', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'down', to: 'exterior', label: 'Molo e Piazzetta' }, { dir: 'left', to: 'angolo-adamo-eva', label: 'L’angolo di Adamo ed Eva' }, { dir: 'up', to: 'balcone-molo', label: 'Il balcone sul Molo' }],
      hot: [
        { key: 'm1', pin: [.40, .16], r: .08, label: 'Il coronamento', t: 'Al posto di una cornice, una fila di piccole punte traforate, con edicole agli angoli.' },
        { key: 'm2', pin: [.45, .31], r: .1, label: 'Il muro a losanghe', t: 'La grande superficie di marmi bianchi e rosa disposti a losanghe, aperta da finestroni ogivali. Dietro sta la sala del Maggior Consiglio, che riceve luce da sette grandi finestre ogivali.' },
        { key: 'm3', pin: [.40, .59], r: .1, label: 'La loggia a quadrilobi', t: 'Gli archi ogivali del primo ordine sono il doppio di quelli del portico; sopra gli archi corre una fila di quadrilobi forati.' },
        { key: 'm4', pin: [.45, .85], r: .1, label: 'Il portico', t: 'Al piano terra una fila di archi ogivali su colonne basse e robuste, con capitelli scolpiti.' },
        { key: 'm5', pin: [.17, .68], r: .07, label: 'L’angolo di Adamo ed Eva', to: 'angolo-adamo-eva' },
        { key: 'm6', pin: [.66, .44], r: .07, label: 'Il balcone centrale', to: 'balcone-molo' }
      ] },
    piazzetta: {
      title: 'La facciata sulla Piazzetta', sub: 'Facciata ovest · fotocromia, 1890–1900', item: 'piazzetta-facciata', image: 'fotocromiaPiazzetta', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'down', to: 'exterior', label: 'Molo e Piazzetta' }, { dir: 'right', to: 'molo', label: 'La facciata sul Molo' }, { dir: 'left', to: 'angolo-giudizio', label: 'Angolo del Giudizio di Salomone' }],
      hot: [
        { key: 'p1', pin: [.30, .22], r: .08, label: 'Il coronamento', t: 'Una fila di punte traforate al posto della cornice.' },
        { key: 'p2', pin: [.30, .34], r: .1, label: 'Il muro a losanghe', t: 'La parete di marmi bianchi e rosa a losanghe, con le grandi finestre ogivali. Nella fotocromia i colori vengono dalla stampa litografica e non sono quelli reali.' },
        { key: 'p3', pin: [.08, .43], r: .08, label: 'Il balcone della Piazzetta', t: 'Il balcone rinascimentale (1531–38) al centro dell’ordine superiore: sopra, il doge Gritti davanti al Leone di San Marco; in cima la statua di Venezia, di Alessandro Vittoria.' },
        { key: 'p4', pin: [.30, .60], r: .1, label: 'La Loggia Foscara', t: 'Il loggiato con i quadrilobi appartiene all’ala voluta da Francesco Foscari per le funzioni della giustizia: da qui si leggevano le sentenze di morte.' },
        { key: 'p5', pin: [.52, .46], r: .08, label: 'L’angolo sud-ovest', to: 'angolo-adamo-eva' },
        { key: 'p6', pin: [.83, .58], r: .08, label: 'Le colonne di San Marco e di San Teodoro', t: 'Le sentenze di morte, lette dalla loggia del palazzo, si eseguivano tra queste due colonne.' }
      ] },
    'angolo-giudizio': {
      title: 'Angolo del Giudizio di Salomone', sub: 'Angolo nord-ovest · fotografia, anni 1860', item: 'angolo-giudizio', image: 'angoloGiudizio', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'fwd', to: 'ingresso', label: 'Entra dalla Porta della Carta' }, { dir: 'down', to: 'exterior', label: 'Molo e Piazzetta' }, { dir: 'right', to: 'piazzetta', label: 'La facciata sulla Piazzetta' }],
      hot: [
        { key: 'j1', pin: [.48, .47], r: .1, label: 'Il Giudizio di Salomone', t: 'Il gruppo sull’angolo del loggiato: le sculture sono attribuite a Bartolomeo Bon. In cima all’angolo sta l’arcangelo Gabriele.' },
        { key: 'j2', pin: [.52, .70], r: .1, label: 'Il capitello della giustizia', t: 'Sotto il gruppo, la colonna d’angolo con il capitello della giustizia e dei legislatori: da qui comincia la serie dei capitelli del portico.' },
        { key: 'j3', pin: [.78, .27], r: .1, label: 'Il loggiato', t: 'In alto il loggiato con la balaustra: la loggia gira attorno al palazzo, fuori e dentro il cortile.' }
      ] },
    'angolo-adamo-eva': {
      title: 'Angolo di Adamo ed Eva', sub: 'Angolo sud-ovest · fotografia, 2005', item: 'angolo-adamo-eva', image: 'angolo2005', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'left', to: 'piazzetta', label: 'La facciata sulla Piazzetta' }, { dir: 'right', to: 'molo', label: 'La facciata sul Molo' }, { dir: 'down', to: 'exterior', label: 'Molo e Piazzetta' }],
      hot: [
        { key: 'a1', pin: [.49, .52], r: .1, label: 'L’arcangelo Michele', t: 'In alto l’arcangelo Michele con la spada sguainata: simboleggia la guerra. Sotto di lui, sullo stesso angolo, stanno Adamo ed Eva.' },
        { key: 'a2', pin: [.50, .88], r: .1, label: 'Il capitello d’angolo', t: 'La colonna d’angolo ha un capitello sul tema della creazione dell’uomo e dei pianeti.' },
        { key: 'a3', pin: [.80, .58], r: .1, label: 'I quadrilobi del Molo', t: 'A destra il fronte sul Molo: gli archi della loggia con la fila di quadrilobi forati.' },
        { key: 'a4', pin: [.15, .55], r: .1, label: 'Il fronte sulla Piazzetta', t: 'A sinistra il fronte sulla Piazzetta: nel Quattrocento non si cambiò stile e la facciata nuova riprende quella trecentesca, con capitelli del XV secolo.' }
      ] },
    'balcone-molo': {
      title: 'Il balcone sul Molo', sub: 'Facciata sud · fotografia, 2005', item: 'balcone-molo', image: 'balconeMolo2005', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'down', to: 'molo', label: 'La facciata sul Molo' }],
      hot: [
        { key: 'b1', pin: [.50, .07], r: .08, label: 'La Giustizia', t: 'In cima il coronamento ricostruito nel 1579 porta la statua della Giustizia di Alessandro Vittoria.' },
        { key: 'b2', pin: [.50, .31], r: .1, label: 'Il leone e le nicchie', t: 'Sotto la Giustizia, un leone di san Marco e, nelle nicchie, i santi Marco, Pietro e Paolo.' },
        { key: 'b3', pin: [.50, .62], r: .08, label: 'L’oculo con la Carità', t: 'L’oculo murato sopra l’arco: la Carità, tra la Fede e la Speranza.' },
        { key: 'b4', pin: [.22, .50], r: .08, label: 'I piedritti con le statue', t: 'Ai lati due piedritti ottagonali con sei statue: san Teodoro e san Giorgio in basso; Temperanza, Giustizia, Fortezza e Prudenza in alto.' },
        { key: 'b5', pin: [.50, .85], r: .12, label: 'La grande finestra', t: 'Una grande finestra ad arco ogivale, sostenuta da quattro colonnine di marmo verde e greco, con un poggiolo diviso in sei sezioni di formelle. Il balcone è opera dei fratelli Jacobello e Pierpaolo dalle Masegne (1400–04).' }
      ] },
    portico: {
      title: 'Portico e loggia all’angolo sud-ovest', sub: 'Facciata sud · fotografia, 2005', item: 'portico', image: 'portico2005', kmax: 5, plan: null, ext: true,
      nav: [{ dir: 'down', to: 'exterior', label: 'Molo e Piazzetta' }, { dir: 'right', to: 'angolo-adamo-eva', label: 'L’angolo di Adamo ed Eva' }],
      hot: [
        { key: 'q1', pin: [.60, .36], r: .1, label: 'I quadrilobi', t: 'Sopra gli archi della loggia una fila di quadrilobi forati.' },
        { key: 'q2', pin: [.72, .55], r: .1, label: 'La loggia', t: 'La loggia ha il doppio delle aperture del portico che le sta sotto, e una balaustra continua.' },
        { key: 'q3', pin: [.44, .76], r: .08, label: 'Adamo ed Eva', t: 'All’angolo, sopra la colonna, Adamo ed Eva separati dal fico su cui si avvolge il serpente; sopra di loro l’arcangelo Michele.' },
        { key: 'q4', pin: [.72, .87], r: .1, label: 'Il portico', t: 'Al piano terra gli archi ogivali su colonne basse e robuste, con capitelli scolpiti. Nel 1875 quarantadue capitelli del palazzo furono sostituiti da copie.' }
      ] },

    /* — ingresso e cortile — */
    ingresso: {
      title: 'La Porta della Carta', sub: 'Ingresso · incisione, 1902', item: 'porta-della-carta', image: 'portaCarta2', kmax: 5, layer: 'p0', plan: [39.3, 71.9],
      nav: [{ dir: 'fwd', to: 'arco-foscari', label: 'Verso il cortile' }, { dir: 'back', to: 'angolo-giudizio', label: 'Angolo del Giudizio di Salomone' }],
      hot: [
        { key: 'i1', pin: [.42, .245], r: .08, label: 'La Giustizia e san Marco', t: 'In cima un busto di san Marco, sormontato dalla Giustizia con spada e bilancia.' },
        { key: 'i2', pin: [.42, .37], r: .1, label: 'La finestra con i pinnacoli', t: 'Sopra la porta la finestra gotica, tra i pinnacoli laterali che portano due Virtù cardinali per lato.' },
        { key: 'i3', pin: [.42, .54], r: .1, label: 'Il doge Foscari e il leone', t: 'Il doge Francesco Foscari in ginocchio davanti al leone di san Marco: il Foscari che si vede oggi è una copia ottocentesca di Luigi Ferrari, perché l’originale fu distrutto dai francesi nel 1797.' },
        { key: 'i4', pin: [.44, .78], r: .1, label: 'La porta', t: 'La porta si apre sull’androne Foscari, che porta all’Arco Foscari e al cortile.' }
      ] },
    'arco-foscari': {
      title: 'L’Arco Foscari e la facciata dell’orologio', sub: 'Cortile · fotografia, 2005', item: 'arco-foscari', image: 'cortile2005', kmax: 5, layer: 'p0', plan: [44.2, 43.4],
      nav: [{ dir: 'fwd', to: 'cortile', label: 'Il cortile' }, { dir: 'back', to: 'ingresso', label: 'La Porta della Carta' }],
      hot: [
        { key: 'f1', pin: [.30, .20], r: .1, label: 'Una cupola di San Marco', t: 'Dietro la facciata dell’orologio si alza una cupola della basilica di San Marco, a ridosso del palazzo.' },
        { key: 'f2', pin: [.30, .46], r: .1, label: 'La facciata dell’orologio', t: 'La piccola facciata dell’orologio, del Seicento, sul lato verso il cortile.' },
        { key: 'f3', pin: [.82, .22], r: .1, label: 'I pinnacoli e le sculture', t: 'L’arco è coronato da pinnacoli gotici e da un gruppo di sculture con le allegorie delle arti, di Antonio Bregno e di altri maestri lombardi.' },
        { key: 'f4', pin: [.75, .46], r: .1, label: 'Le fasce alterne', t: 'Un arco trionfale a fasce alterne di pietra d’Istria bianca e di marmo rosso di Verona.' },
        { key: 'f5', pin: [.78, .92], r: .06, label: 'Una vera da pozzo', to: 'pozzo' }
      ] },
    cortile: {
      title: 'Il cortile', sub: 'Cortile · fotocromia, 1890–1900', item: 'cortile', image: 'cortileFotocromia', kmax: 5, layer: 'p0', plan: [68, 42],
      nav: [{ dir: 'fwd', to: 'scala-giganti', label: 'La Scala dei Giganti' }, { dir: 'back', to: 'arco-foscari', label: 'L’Arco Foscari' }, { dir: 'right', to: 'pozzo', label: 'Una vera da pozzo' }],
      hot: [
        { key: 'c1', pin: [.30, .20], r: .1, label: 'Le cupole di San Marco', t: 'Oltre i tetti del palazzo, le cupole della basilica di San Marco.' },
        { key: 'c2', pin: [.24, .46], r: .08, label: 'La facciata dell’orologio', t: 'La piccola facciata dell’orologio, del Seicento, sul lato verso il cortile.' },
        { key: 'c3', pin: [.42, .68], r: .1, label: 'L’Arco Foscari', t: 'Sul lato nord l’Arco Foscari, con i suoi pinnacoli e le statue ai lati dell’arco.' },
        { key: 'c4', pin: [.66, .78], r: .1, label: 'La Scala dei Giganti', to: 'scala-giganti' },
        { key: 'c5', pin: [.05, .30], r: .08, label: 'I mattoni gotici', t: 'Sul lato ovest il fronte è di mattoni, gotico; a est la facciata è marmorea e rinascimentale.' },
        { key: 'c6', pin: [.88, .40], r: .1, label: 'La facciata di Antonio Rizzo', t: 'A est la facciata marmorea rinascimentale di Antonio Rizzo, su quattro ordini, costruita tra il 1485 e il 1501 con i rilievi di Pietro Lombardo e dei figli Antonio e Tullio.' },
        { key: 'c7', pin: [.17, .92], r: .06, label: 'Una vera da pozzo', to: 'pozzo' }
      ] },
    pozzo: {
      title: 'Una vera da pozzo', sub: 'Cortile · fotografia di Carlo Naya, prima del 1882', item: 'vere-da-pozzo', image: 'pozzoNaya', kmax: 5, layer: 'p0', plan: [49.7, 31.2],
      nav: [{ dir: 'back', to: 'cortile', label: 'Il cortile' }],
      hot: [
        { key: 'w1', pin: [.56, .72], r: .1, label: 'La vera in bronzo', t: 'Una delle due grandi vere da pozzo in bronzo, ricche di figure e decorazioni: capolavori di scultura manierista, quella dell’Alberghetti e quella di Niccolò de’ Conti. Servivano all’approvvigionamento idrico del palazzo.' },
        { key: 'w2', pin: [.72, .46], r: .1, label: 'La Scala dei Giganti', to: 'scala-giganti' },
        { key: 'w3', pin: [.80, .26], r: .08, label: 'Un gigante di Sansovino', t: 'In cima alla scala, uno dei due colossi di Jacopo Sansovino: Marte e Nettuno.' }
      ] },
    'scala-giganti': {
      title: 'La Scala dei Giganti', sub: 'Cortile · fotografia di Carlo Naya, prima del 1882', item: 'scala-giganti', image: 'scalaNaya2', kmax: 5, layer: 'p0', plan: [39.2, 32.5],
      nav: [{ dir: 'fwd', to: 'anticollegio', label: 'Le sale del governo' }, { dir: 'right', to: 'maggior-consiglio', label: 'Il Maggior Consiglio' }, { dir: 'back', to: 'cortile', label: 'Il cortile' }],
      hot: [
        { key: 's1', pin: [.32, .40], r: .1, label: 'Un gigante', t: 'Uno dei due colossi di Jacopo Sansovino, Marte e Nettuno, collocati nel 1567 ai lati del pianerottolo.' },
        { key: 's2', pin: [.66, .40], r: .1, label: 'L’altro gigante', t: 'I giganti dovevano rappresentare la potenza di Venezia sulla terraferma e sul mare.' },
        { key: 's3', pin: [.50, .36], r: .08, label: 'Il pianerottolo dell’incoronazione', to: 'incoronazione' },
        { key: 's4', pin: [.78, .62], r: .1, label: 'I rilievi di Rizzo', t: 'La scala è decorata con rilievi di Antonio Rizzo, tra cui Fame e Vittorie.' },
        { key: 's5', pin: [.50, .74], r: .12, label: 'Lo scalone', t: 'Lo scalone sale dal cortile al loggiato del primo piano. Fu costruito tra il 1483 e il 1485 su progetto di Antonio Rizzo, dopo l’incendio che distrusse l’ala orientale.' }
      ] },
    incoronazione: {
      title: 'L’incoronazione del doge', sub: 'Scala dei Giganti · disegno di Canaletto', item: 'scala-giganti', image: 'incoronazioneDoge', kmax: 6, layer: 'p0', plan: [39.2, 32.5], parent: 'scala-giganti', parentLabel: 'Torna alla scala',
      nav: [],
      hot: [
        { key: 'o1', pin: [.62, .57], r: .1, label: 'I due giganti', t: 'In cima alla scala, ai lati del pianerottolo, i colossi di Sansovino: Marte e Nettuno.' },
        { key: 'o2', pin: [.62, .69], r: .08, label: 'Il doge sul pianerottolo', t: 'Lo scalone era il luogo deputato alla cerimonia dell’incoronazione del doge.' },
        { key: 'o3', pin: [.50, .88], r: .12, label: 'La folla nel cortile', t: 'In basso la folla radunata nel cortile per la cerimonia.' }
      ] },

    /* — sale del governo — */
    anticollegio: {
      title: 'Sala dell’Anticollegio', sub: 'Secondo piano nobile · dipinto di Heinrich Hansen, 1869', item: 'anticollegio', image: 'anticollegioHansen', kmax: 5, layer: 'p3', plan: [43, 21.8],
      nav: [{ dir: 'fwd', to: 'collegio', label: 'Sala del Collegio' }, { dir: 'right', to: 'consiglio-dieci', label: 'Sala del Consiglio dei Dieci' }, { dir: 'left', to: 'ratto-europa', label: 'Il Ratto d’Europa di Veronese' }, { dir: 'back', to: 'scala-giganti', label: 'La Scala dei Giganti' }],
      hot: [
        { key: 'n1', pin: [.70, .12], r: .1, label: 'La volta di Veronese', t: 'Una volta coperta di stucchi, con affreschi di Paolo Veronese: nell’ottagono centrale Venezia conferisce onori e ricompense.' },
        { key: 'n2', pin: [.57, .40], r: .1, label: 'Il portale di Vittoria', t: 'Sul portale tre figure di Alessandro Vittoria: Venezia fra la Concordia e la Gloria.' },
        { key: 'n3', pin: [.34, .52], r: .1, label: 'Un dipinto di Tintoretto', t: 'Ai lati delle porte i quattro dipinti mitologici di Tintoretto (1576): Mercurio e le Grazie, Arianna, Venere e Bacco, la Pace, la Concordia e Minerva che scaccia Marte, la Fucina di Vulcano.' },
        { key: 'n4', pin: [.10, .78], r: .1, label: 'Il camino', t: 'Il camino di marmo bianco è retto da due telamoni attribuiti a Girolamo Campagna.' },
        { key: 'n5', pin: [.40, .80], r: .1, label: 'Chi attende', t: 'Era l’anticamera d’onore, in cui le delegazioni attendevano di essere ricevute dalla Signoria.' }
      ] },
    'ratto-europa': {
      title: 'Il Ratto d’Europa', sub: 'Anticollegio · Paolo Veronese, ca. 1580', item: 'ratto-europa', image: 'rattoEuropa', kmax: 5, layer: 'p3', plan: null, parent: 'anticollegio', parentLabel: 'Torna alla sala',
      nav: [],
      hot: [
        { key: 'r1', pin: [.17, .45], r: .12, label: 'Il toro e Europa', t: 'Zeus, mutato in toro, porta Europa attraverso il mare; accanto, le compagne.' },
        { key: 'r2', pin: [.45, .55], r: .12, label: 'La corsa verso Creta', t: 'Sullo sfondo, in acqua, la corsa verso Creta.' },
        { key: 'r3', pin: [.45, .94], r: .1, label: 'I fiori', t: 'A terra i fiori che Europa e le compagne stavano raccogliendo. Il soggetto viene dalle Metamorfosi di Ovidio.' }
      ] },
    collegio: {
      title: 'Sala del Collegio', sub: 'Secondo piano nobile · fotografia di Carlo Naya, prima del 1882', item: 'collegio', image: 'collegioNaya', kmax: 5, layer: 'p3', plan: [29, 21.8],
      nav: [{ dir: 'fwd', to: 'senato', label: 'Sala del Senato' }, { dir: 'back', to: 'anticollegio', label: 'Sala dell’Anticollegio' }],
      hot: [
        { key: 'k1', pin: [.30, .08], r: .1, label: 'Il soffitto di Veronese', t: 'Un soffitto di Paolo Veronese in undici tele: nel grande ovale la Fede e la Religione; poi Marte e Nettuno, Venezia in trono tra la Giustizia e la Pace, e otto figure di virtù.' },
        { key: 'k2', pin: [.22, .40], r: .1, label: 'Il quadro votivo di Lepanto', to: 'collegio-lepanto' },
        { key: 'k3', pin: [.25, .55], r: .1, label: 'Gli scranni del doge e dei savi', t: 'Qui si riunivano i Savi e la Signoria, che insieme formavano il «Pien Collegio»; si ricevevano gli ambasciatori stranieri, e per questo la sala doveva essere particolarmente sontuosa.' },
        { key: 'k4', pin: [.74, .37], r: .08, label: 'L’orologio', t: 'Sulla parete destra uno dei due quadranti dell’orologio condiviso con il Senato.' }
      ] },
    'collegio-lepanto': {
      title: 'Il quadro votivo di Lepanto', sub: 'Sala del Collegio · incisione, 1894', item: 'collegio', image: 'collegioLepanto', kmax: 5, layer: 'p3', plan: [29, 21.8], parent: 'collegio', parentLabel: 'Torna alla sala',
      nav: [],
      hot: [
        { key: 'l1', pin: [.28, .40], r: .1, label: 'Il doge Sebastiano Venier', t: 'Sopra gli scranni del doge e dei sei savi, il ritratto votivo del doge Sebastiano Venier che ringrazia il Redentore per la vittoria di Lepanto; la battaglia è dipinta sullo sfondo.' },
        { key: 'l2', pin: [.50, .62], r: .1, label: 'Il tribunale', t: 'Un tribunale con il soglio dogale al centro, davanti alla parete del quadro.' },
        { key: 'l3', pin: [.94, .25], r: .06, label: 'L’orologio', t: 'Uno dei due quadranti dell’orologio condiviso con il Senato.' }
      ] },
    senato: {
      title: 'Sala del Senato', sub: 'Secondo piano nobile · fotografia di Carlo Naya, prima del 1882', item: 'senato', image: 'senatoNaya', kmax: 5, layer: 'p3', plan: [33.2, 10.8],
      nav: [{ dir: 'back', to: 'collegio', label: 'Sala del Collegio' }, { dir: 'fwd', to: 'consiglio-dieci', label: 'Sala del Consiglio dei Dieci' }],
      hot: [
        { key: 'e1', pin: [.55, .145], r: .12, label: 'Il soffitto di Tintoretto', t: 'Sul soffitto, completato nel 1581 su progetto di Cristoforo Sorte, Tintoretto dipinse Venezia assisa fra gli dei, in un vortice di creature marine che salgono a offrire doni.' },
        { key: 'e2', pin: [.25, .50], r: .08, label: 'Gli orologi', t: 'Sulla parete di fronte alle finestre due grandi orologi, uno con i segni dello zodiaco. L’orologio gira in senso antiorario, come quelli dell’epoca, e parte dalle sei del mattino, perché per i medievali la giornata cominciava all’alba.' },
        { key: 'e3', pin: [.58, .52], r: .12, label: 'I cicli alle pareti', t: 'Alle pareti i cicli di Tintoretto e Palma il Giovane del 1585–95, sotto il doge Pasquale Cicogna.' },
        { key: 'e4', pin: [.16, .83], r: .1, label: 'Gli scranni dei senatori', t: 'Il Senato, o Consiglio dei Pregadi, governava la Repubblica: i senatori erano eletti dal Maggior Consiglio fra i patrizi distinti in battaglia o nell’amministrazione, e «pregati» di partecipare con un invito scritto.' }
      ] },
    'consiglio-dieci': {
      title: 'Sala del Consiglio dei Dieci', sub: 'Secondo piano nobile · incisione di Francesco Zanotto, 1841', item: 'consiglio-dieci', image: 'consiglioDieci', kmax: 5, layer: 'p3', plan: [70, 11.1],
      nav: [{ dir: 'back', to: 'senato', label: 'Sala del Senato' }, { dir: 'fwd', to: 'maggior-consiglio', label: 'Sala del Maggior Consiglio' }],
      hot: [
        { key: 'd1', pin: [.50, .145], r: .12, label: 'L’ovale centrale', t: 'Al centro del soffitto, Giove che fulmina i vizi: è una copia, perché l’originale, confiscato da Napoleone, è al Louvre.' },
        { key: 'd2', pin: [.25, .16], r: .1, label: 'Il soffitto di Veronese', t: 'Un soffitto di nove tele, opera d’esordio di Veronese a Venezia: aveva ventisei anni.' },
        { key: 'd3', pin: [.50, .35], r: .1, label: 'Il fregio', t: 'Sotto il soffitto, un fregio di putti, armi e trofei.' },
        { key: 'd4', pin: [.12, .32], r: .08, label: 'I dipinti alle pareti', t: 'Alle pareti dipinti di Vassilachi, del Bassano e di Marco Vecellio.' },
        { key: 'd5', pin: [.50, .58], r: .1, label: 'Il podio dei Dieci', t: 'I Dieci sedevano su un podio ligneo semicircolare.' },
        { key: 'd6', pin: [.20, .56], r: .1, label: 'Le armadiature di legno', t: 'Un passaggio segreto, nascosto in un’armadiatura di legno, portava alla stanza dei Tre Capi, dietro la sala.' }
      ] },
    'maggior-consiglio': {
      title: 'Sala del Maggior Consiglio', sub: 'Primo piano nobile · fotografia di Carlo Ponti, 1860–81', item: 'maggior-consiglio', image: 'maggiorConsiglio2', kmax: 5, layer: 'p2', plan: [105.8, 50.8],
      nav: [{ dir: 'back', to: 'consiglio-dieci', label: 'Sala del Consiglio dei Dieci' }, { dir: 'fwd', to: 'scrutinio', label: 'Sala dello Scrutinio' }],
      hot: [
        { key: 'x1', pin: [.52, .30], r: .12, label: 'Il soffitto: il Trionfo di Venezia', to: 'trionfo-di-venezia' },
        { key: 'x2', pin: [.17, .42], r: .1, label: 'Il fregio dei dogi', t: 'Sotto il soffitto corre il fregio con i ritratti dei primi settantasei dogi. Marin Faliero, il doge che tentò un colpo di Stato nel 1355, è rappresentato da un drappo nero.' },
        { key: 'x3', pin: [.60, .55], r: .12, label: 'Il Paradiso', t: 'Sulla parete di fondo, dietro il podio del doge, il Paradiso di Tintoretto.' },
        { key: 'x4', pin: [.62, .74], r: .1, label: 'La tribuna del doge', t: 'Qui stavano il doge e la Signoria; i membri del Consiglio sedevano su lunghe panche a doppio seggio, perpendicolari alla parete di fondo.' },
        { key: 'x5', pin: [.20, .78], r: .1, label: 'Gli scaffali', t: 'Dopo la caduta della Repubblica vi si riunì la Municipalità democratica, poi vi ebbe sede la Biblioteca Marciana: in basso a sinistra si vedono gli scaffali.' }
      ] },
    'trionfo-di-venezia': {
      title: 'Il Trionfo di Venezia', sub: 'Soffitto del Maggior Consiglio · Paolo Veronese, ca. 1585', item: 'trionfo-di-venezia', image: 'trionfoVenezia', kmax: 5, layer: 'p2', plan: [105.8, 35.8], parent: 'maggior-consiglio', parentLabel: 'Torna alla sala',
      nav: [],
      hot: [
        { key: 'y1', pin: [.48, .19], r: .1, label: 'La Vittoria', t: 'Una Vittoria incorona Venezia. La sua posizione anomala, quasi una capriola, potrebbe alludere alle sconfitte che Venezia aveva subìto da poco contro gli Ottomani.' },
        { key: 'y2', pin: [.50, .31], r: .1, label: 'Venezia in trono', t: 'Venezia in trono tra le dee dell’Olimpo.' },
        { key: 'y3', pin: [.34, .40], r: .1, label: 'Le dee dell’Olimpo', t: 'Intorno al trono le dee dell’Olimpo, tra le nuvole.' },
        { key: 'y4', pin: [.50, .60], r: .1, label: 'La balaustra', t: 'Sotto, una balaustra con dame.' },
        { key: 'y5', pin: [.30, .78], r: .12, label: 'Cavalieri e armati', t: 'Più in basso, cavalieri e armati.' }
      ] },
    scrutinio: {
      title: 'Sala dello Scrutinio', sub: 'Primo piano nobile · lo spoglio del plebiscito, incisione, 1866', item: 'scrutinio', image: 'scrutinio1866', kmax: 5, layer: 'p2', plan: [66.8, 68.2],
      nav: [{ dir: 'back', to: 'maggior-consiglio', label: 'Sala del Maggior Consiglio' }, { dir: 'fwd', to: 'ponte-sospiri', label: 'Il Ponte dei Sospiri' }],
      hot: [
        { key: 'z1', pin: [.50, .12], r: .12, label: 'Il soffitto', t: 'Un soffitto a comparti di Cristoforo Sorte (1578–85): circa quaranta dipinti in una struttura dorata.' },
        { key: 'z2', pin: [.55, .40], r: .12, label: 'La parete del Giudizio', t: 'Sopra il tribunale il Giudizio universale di Palma il Giovane.' },
        { key: 'z3', pin: [.57, .52], r: .1, label: 'Il tribunale e le bandiere', t: 'Il 27 ottobre 1866 qui si contarono i voti del plebiscito per l’annessione del Veneto all’Italia; Sebastiano Tecchio proclamò l’esito dal balcone della sala.' },
        { key: 'z4', pin: [.50, .88], r: .12, label: 'La folla', t: 'Davanti al tribunale la folla che assiste allo spoglio dei voti.' }
      ] },

    /* — prigioni — */
    'ponte-sospiri': {
      title: 'Il Ponte dei Sospiri', sub: 'Rio di Palazzo · fotografia di Carlo Ponti, ca. 1890', item: 'ponte-sospiri', image: 'ponteSospiriPonti', kmax: 5, layer: 'pr', plan: [105.1, 0],
      nav: [{ dir: 'fwd', to: 'cella', label: 'Le Prigioni Nuove' }, { dir: 'back', to: 'scrutinio', label: 'Sala dello Scrutinio' }],
      hot: [
        { key: 'u1', pin: [.22, .30], r: .1, label: 'Il palazzo', t: 'A sinistra la facciata del palazzo sul Rio di Palazzo, da cui il ponte parte.' },
        { key: 'u2', pin: [.50, .31], r: .1, label: 'Il ponte', t: 'Un ponte chiuso e coperto, di pietra d’Istria, in forme barocche. Dentro, due corridoi paralleli separati da un muro. Sull’esterno è scolpito lo stemma del doge Marino Grimani.' },
        { key: 'u3', pin: [.55, .56], r: .1, label: 'Il ponte dipinto da Turner', to: 'ponte-turner' },
        { key: 'u4', pin: [.90, .45], r: .1, label: 'Le Prigioni Nuove', t: 'A destra, oltre il rio, le Prigioni Nuove: una facciata austera, di pietra.' }
      ] },
    'ponte-turner': {
      title: 'Il Ponte dei Sospiri secondo Turner', sub: 'Dipinto, 1840', item: 'ponte-sospiri', image: 'ponteSospiriTurner', kmax: 5, layer: 'pr', plan: [105.1, 0], parent: 'ponte-sospiri', parentLabel: 'Torna alla fotografia',
      nav: [],
      hot: [
        { key: 'v1', pin: [.15, .33], r: .1, label: 'Il Palazzo Ducale', t: 'A sinistra il palazzo, con il coronamento a punte.' },
        { key: 'v2', pin: [.38, .40], r: .08, label: 'Il Ponte dei Sospiri', t: 'Il ponte, appena accennato, tra il palazzo e le Prigioni. Il nome è romantico: Lord Byron lo rese celebre nel Childe Harold (1818).' },
        { key: 'v3', pin: [.57, .40], r: .1, label: 'Le Prigioni Nuove', t: 'A destra del ponte, le Prigioni Nuove.' }
      ] },
    cella: {
      title: 'Una cella delle Prigioni Nuove', sub: 'Prigioni · fotografia, 2025', item: 'prigioni-nuove', image: 'cella', kmax: 5, layer: 'pr', plan: [92.5, -13],
      nav: [{ dir: 'back', to: 'ponte-sospiri', label: 'Il Ponte dei Sospiri' }, { dir: 'fwd', to: 'piombi', label: 'I Piombi' }],
      hot: [
        { key: 'h1', pin: [.62, .20], r: .1, label: 'La porta a sbarre', t: 'Una porta a sbarre di ferro chiude la cella.' },
        { key: 'h2', pin: [.34, .58], r: .08, label: 'La serratura', t: 'La serratura, con la lastra di ferro che rinforza il battente.' },
        { key: 'h3', pin: [.50, .42], r: .1, label: 'L’interno', t: 'Le celle delle Prigioni Nuove erano più ampie di quelle del palazzo e i detenuti avevano più servizi: fu il primo edificio d’Europa usato soltanto per la detenzione.' }
      ] },
    piombi: {
      title: 'I Piombi', sub: 'Sottotetto dell’ala orientale · fotografia', item: 'piombi', image: 'piombi', kmax: 5, layer: 'pr', plan: [89, 8.5],
      nav: [{ dir: 'back', to: 'cella', label: 'Le Prigioni Nuove' }],
      hot: [
        { key: 'g1', pin: [.19, .60], r: .1, label: 'Il corridoio', t: 'Il corridoio lungo le porte: il sottotetto è diviso in sei o sette ambienti da tramezze di legno rinforzate con chiodi e lamine di ferro.' },
        { key: 'g2', pin: [.44, .65], r: .1, label: 'La porta con lo spioncino', t: 'Una porta di legno con lamine e chiodi di ferro e uno spioncino rotondo. Nei Piombi stavano i prigionieri di riguardo: nobili, ricchi, religiosi, membri del Consiglio dei Dieci accusati di delitti politici.' },
        { key: 'g3', pin: [.83, .40], r: .12, label: 'La grata', t: 'Una finestra con una grata di ferro. I Piombi devono il nome alla copertura di lastre di piombo; il prigioniero più celebre, Giacomo Casanova, evase il 31 ottobre 1756 passando dal tetto.' }
      ] }
  };
  for (const k in scenes) { scenes[k].id = k; }

  /* ——— quale scena si apre per ogni scheda ——— */
  const itemScene = {
    'molo-facciata': 'molo', 'muro-losanghe': 'molo', coronamento: 'molo', 'piazzetta-facciata': 'piazzetta', 'balcone-piazzetta': 'piazzetta',
    portico: 'portico', loggia: 'portico', capitelli: 'portico', 'balcone-molo': 'balcone-molo', 'angolo-giudizio': 'angolo-giudizio', 'angolo-adamo-eva': 'angolo-adamo-eva',
    'porta-della-carta': 'ingresso', 'arco-foscari': 'arco-foscari', cortile: 'cortile', 'vere-da-pozzo': 'pozzo', 'scala-giganti': 'scala-giganti',
    anticollegio: 'anticollegio', 'ratto-europa': 'ratto-europa', collegio: 'collegio', senato: 'senato', 'consiglio-dieci': 'consiglio-dieci',
    'maggior-consiglio': 'maggior-consiglio', 'trionfo-di-venezia': 'trionfo-di-venezia', scrutinio: 'scrutinio',
    'ponte-sospiri': 'ponte-sospiri', 'prigioni-nuove': 'cella', piombi: 'piombi'
  };
  /* immagini mostrate nella scheda (la prima è quella grande) */
  const itemImages = {
    'molo-facciata': ['molo2005', 'fotocromiaMolo', 'albumina1870', 'marieschi1735', 'guardi1785', 'incisione1700', 'barbari1500', 'zanottoProspetto'],
    'piazzetta-facciata': ['piazzetta2005', 'fotocromiaPiazzetta', 'albumina1870'],
    'muro-losanghe': ['molo2005', 'fotocromiaPiazzetta'],
    coronamento: ['molo2005', 'piazzetta2005'],
    portico: ['portico2005', 'zanottoCapitelliAngolo'],
    loggia: ['portico2005', 'molo2005'],
    capitelli: ['zanottoCapitelliPiazzetta', 'zanottoCapitelliAngolo', 'portico2005'],
    'balcone-molo': ['balconeMolo2005', 'zanottoBalcone', 'fotocromiaMolo'],
    'balcone-piazzetta': ['piazzetta2005', 'fotocromiaPiazzetta'],
    'angolo-giudizio': ['angoloGiudizio', 'piazzetta2005'],
    'angolo-adamo-eva': ['angolo2005', 'zanottoCapitelliAngolo'],
    'porta-della-carta': ['portaCarta2', 'portaCarta1', 'portaCarta3'],
    'arco-foscari': ['cortile2005', 'scalaGuardi'],
    cortile: ['cortileFotocromia', 'cortileNaya', 'cortile2005', 'pozzoNaya'],
    'vere-da-pozzo': ['pozzoNaya', 'cortileNaya'],
    'scala-giganti': ['scalaNaya2', 'scalaNaya1', 'scalaFoto', 'scalaGuardi', 'scalaCanaletto', 'incoronazioneDoge', 'scalaWright', 'cortileNaya'],
    'museo-opera': ['zanottoCapitelliPiazzetta', 'zanottoCapitelliAngolo'],
    'maggior-consiglio': ['maggiorConsiglio2', 'maggiorConsiglio1', 'maggiorConsiglio3', 'salaConsiglioWright'],
    'trionfo-di-venezia': ['trionfoVenezia'],
    scrutinio: ['scrutinio1866'],
    anticollegio: ['anticollegioHansen', 'rattoEuropa'],
    'ratto-europa': ['rattoEuropa'],
    collegio: ['collegioNaya', 'collegioLepanto'],
    senato: ['senatoNaya'],
    'consiglio-dieci': ['consiglioDieci'],
    paradiso: ['maggiorConsiglio2'],
    'loggia-foscara': ['fotocromiaPiazzetta', 'piazzetta2005'],
    'ponte-sospiri': ['ponteSospiriPonti', 'ponteSospiriTurner', 'ponteSospiri1', 'ponteSospiriSalviati', 'ponteSospiri1902'],
    'prigioni-nuove': ['cella'],
    piombi: ['piombi']
  };

  /* indici inversi: da immagine a schede, scene ed epoche esterne */
  const imageItems = {}, imageScene = {}, imageEpoch = {};
  for (const id in itemImages) for (const k of itemImages[id]) (imageItems[k] = imageItems[k] || []).push(id);
  for (const k in scenes) (imageScene[scenes[k].image] = imageScene[scenes[k].image] || []).push(k);
  for (const e of exterior) if (e.image) (imageEpoch[e.image] = imageEpoch[e.image] || []).push(e.id);

  /* elenco «Vedute»: le scene raggruppate */
  const sceneGroups = [
    { n: 'Facciate e dettagli esterni', ids: ['molo', 'piazzetta', 'angolo-giudizio', 'angolo-adamo-eva', 'balcone-molo', 'portico'] },
    { n: 'Ingresso e cortile', ids: ['ingresso', 'arco-foscari', 'cortile', 'pozzo', 'scala-giganti', 'incoronazione'] },
    { n: 'Sale del governo', ids: ['anticollegio', 'ratto-europa', 'collegio', 'collegio-lepanto', 'senato', 'consiglio-dieci'] },
    { n: 'Maggior Consiglio e Scrutinio', ids: ['maggior-consiglio', 'trionfo-di-venezia', 'scrutinio'] },
    { n: 'Prigioni', ids: ['ponte-sospiri', 'ponte-turner', 'cella', 'piombi'] }
  ];

  /* frecce della veduta d'insieme: verso gli angoli, il balcone e il portico */
  const exteriorNav = [
    { dir: 'left', to: 'angolo-giudizio', label: 'Angolo del Giudizio di Salomone' },
    { dir: 'right', to: 'molo', label: 'La facciata sul Molo' },
    { dir: 'up', to: 'balcone-molo', label: 'Il balcone sul Molo' },
    { dir: 'down', to: 'portico', label: 'Portico e loggia' }
  ];

  window.SM_MEDIA = { exteriorNav, images, themes, exterior, scenes, sceneGroups, itemScene, itemImages, imageItems, imageScene, imageEpoch, home: 'e2000' };
})();
