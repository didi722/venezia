// Genera CREDITS.md dai metadati in data/san-marco/media.js
// uso: node tools/make-credits.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['data.js', 'media.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../data/san-marco', f), 'utf8'), ctx);
const M = ctx.window.SM_MEDIA, BY = Object.fromEntries(ctx.window.SM.it.map(i => [i.id, i]));
const ims = Object.values(M.images);
const nIA = ims.filter(i => i.via === 'Internet Archive').length, nOwn = ims.filter(i => i.via === 'Foto originale').length;

let out = `# Crediti delle immagini

Le ${ims.length} immagini dell’atlante sono di pubblico dominio (o CC0) secondo la pagina d’origine: ${ims.length - nIA - nOwn} da Wikimedia Commons, ${nIA} dall’Internet Archive, ${nOwn} foto originali dell’autore del progetto (CC0).
Le pagine d’origine restano il riferimento: verifica la licenza prima di un uso editoriale.

- **Tavole dell’Ongania** (eliotipie di C. Jacobi, 1881–1893, da «La Basilica di San Marco in Venezia», copia della Brigham Young University sull’Internet Archive): le tavole non hanno didascalia. Il soggetto di ogni tavola è stato identificato da noi e può essere impreciso: la nota dell’immagine lo segnala.
- Le date di alcuni dipinti e mosaici sono quelle della scheda d’origine (a volte «secondo la scheda» o approssimate al secolo).
- I file sono ridimensionati e ricompressi (JPEG); le miniature stanno in \`assets/img/san-marco/t/\`.

Questo file è generato da \`node tools/make-credits.js\`: non modificarlo a mano.

## San Marco
`;
const where = k => {
  const w = [];
  for (const id of M.imageItems[k] || []) if (BY[id]) w.push(`scheda «${BY[id].n}»`);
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
fs.writeFileSync(path.join(__dirname, '../CREDITS.md'), out.replace(/\n{3,}/g, '\n\n').trimEnd() + '\n');
console.log('CREDITS.md scritto,', ims.length, 'immagini');
