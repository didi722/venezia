// Genera CREDITS.md dai metadati di ogni luogo: data/<luogo>/{data,media,place}.js
// uso: node tools/make-credits.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');

// ordine dei luoghi (come nella home) e note che valgono solo per le sue immagini
const PLACES = {
  'san-marco': [
    '**Tavole dell’Ongania** (eliotipie di C. Jacobi, 1881–1893, da «La Basilica di San Marco in Venezia», copia della Brigham Young University sull’Internet Archive): le tavole non hanno didascalia. Il soggetto di ogni tavola è stato identificato da noi e può essere impreciso: la nota dell’immagine lo segnala.',
    'Le date di alcuni dipinti e mosaici sono quelle della scheda d’origine (a volte «secondo la scheda» o approssimate al secolo).'
  ],
  'palazzo-ducale': [
    'Le **piante** sono le tavole 11–14 di Francesco Zanotto, *Il Palazzo Ducale di Venezia illustrato* (Venezia 1841–1853), ridisegnate in vettoriale e caricate su Wikimedia Commons (versione senza scritte). Le sale cliccabili dell’atlante sono rettangoli tracciati da noi sopra le tavole.',
    'Le **fotocromie** (1890–1900) hanno i colori aggiunti dalla stampa: non sono i colori reali.',
    'Quando il file non dice quale sala o quale parte sia ritratta, il soggetto è identificato da noi e può essere impreciso: la nota dell’immagine lo segnala. Le date di alcuni dipinti e fotografie sono quelle della pagina d’origine, a volte approssimate.'
  ]
};
const known = fs.readdirSync(path.join(ROOT, 'data')).filter(d => fs.existsSync(path.join(ROOT, 'data', d, 'media.js')));
for (const d of known) if (!PLACES[d]) console.warn('Attenzione: data/' + d + ' non è nell’elenco PLACES di tools/make-credits.js, non compare in CREDITS.md');

function load(place) {
  const ctx = { window: {} }; vm.createContext(ctx);
  for (const f of ['data.js', 'media.js', 'place.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'data', place, f), 'utf8'), ctx);
  return { M: ctx.window.SM_MEDIA, BY: Object.fromEntries(ctx.window.SM.it.map(i => [i.id, i])), P: ctx.window.PLACE };
}

const loaded = Object.keys(PLACES).filter(p => known.includes(p)).map(p => ({ id: p, ...load(p) }));
const total = loaded.reduce((n, l) => n + Object.keys(l.M.images).length, 0);

let out = `# Crediti delle immagini

Le ${total} immagini dell’atlante sono di pubblico dominio (o CC0) secondo la pagina d’origine. Le pagine d’origine restano il riferimento: verifica la licenza prima di un uso editoriale.

Questo file è generato da \`node tools/make-credits.js\`: non modificarlo a mano.
`;

for (const { id, M, BY, P } of loaded) {
  const ims = Object.values(M.images);
  const via = v => ims.filter(i => i.via === v).length;
  const parts = [[via('Wikimedia Commons'), 'da Wikimedia Commons'], [via('Internet Archive'), 'dall’Internet Archive'], [via('Foto originale'), 'foto originali dell’autore del progetto (CC0)']].filter(([n]) => n);
  out += `\n## ${P.name}\n\nLe ${ims.length} immagini di questo luogo: ${parts.map(([n, t]) => `${n} ${t}`).join(', ')}.\n\n`;
  for (const n of PLACES[id]) out += `- ${n}\n`;
  out += `- I file sono ridimensionati e ricompressi (JPEG); le miniature stanno in \`assets/img/${id}/t/\`.\n`;

  const where = k => {
    const w = [];
    for (const it of M.imageItems[k] || []) if (BY[it]) w.push(`scheda «${BY[it].n}»`);
    for (const s of M.imageScene[k] || []) w.push(`scena «${M.scenes[s].title}»`);
    for (const e of M.imageEpoch[k] || []) { const ep = M.exterior.find(x => x.id === e); w.push(`facciata ${ep.from}–${ep.to}`); }
    return w.length ? w.join('; ') : 'solo in Fototeca';
  };
  for (const th of M.themes) {
    out += `\n### ${th.n}\n\n`;
    for (const im of ims.filter(i => i.theme === th.id).sort((a, b) => a.year - b.year || a.title.localeCompare(b.title, 'it'))) {
      out += `#### ${im.title}\n- File: \`${im.src}\`\n- Tipo: ${im.kind} · ${im.author} · ${im.date}\n- Licenza: ${im.lic}\n${im.note ? `- Nota: ${im.note}\n` : ''}- Usata in: ${where(im.id)}\n- Fonte: ${im.source}\n\n`;
    }
  }
}
fs.writeFileSync(path.join(ROOT, 'CREDITS.md'), out.replace(/\n{3,}/g, '\n\n').trimEnd() + '\n');
console.log('CREDITS.md scritto:', loaded.map(l => l.P.name + ' ' + Object.keys(l.M.images).length).join(', '), '→ totale', total, 'immagini');
