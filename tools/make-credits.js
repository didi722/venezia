// Genera CREDITS.md dai metadati in data/<luogo>/media.js
// uso: node tools/make-credits.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../data/san-marco/media.js'), 'utf8'), ctx);
const M = ctx.window.SM_MEDIA;
let out = `# Crediti delle immagini\n\nTutte le immagini incluse sono di pubblico dominio (o CC0) secondo la pagina del file su Wikimedia Commons. Le pagine d'origine restano il riferimento: verifica la licenza prima di un uso editoriale.\n\n## San Marco\n\n`;
for (const im of Object.values(M.images)) {
  out += `### ${im.title}\n- File: \`${im.src}\`\n- Tipo: ${im.kind} · ${im.author} · ${im.date}\n- Licenza: ${im.license} · ${im.holder}\n${im.note ? `- Nota: ${im.note}\n` : ''}- Fonte: ${im.source}\n\n`;
}
fs.writeFileSync(path.join(__dirname, '../CREDITS.md'), out);
console.log('CREDITS.md scritto,', Object.keys(M.images).length, 'immagini');
