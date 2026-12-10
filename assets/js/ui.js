/* Venezia · interfaccia di studio: scheda, indice, ricerca, fonti */
(function () {
  'use strict';
  const V = window.Venezia, { $, esc } = V;

  V.initData = function (D) {
    V.data = D;
    V.byId = Object.fromEntries(D.it.map(i => [i.id, i]));
    V.numbers = {};
    for (const l of ['t', 'x']) { let n = 0; for (const it of D.it) if (it.g && it.g[l] && it.g[l].m) V.numbers[it.id] = ++n; }
    V.Clock.events = D.ev;
  };

  /* ——— scheda ——— */
  const ROUTE = [['f-trafugamento', 'in facciata, le lunette da destra a sinistra'], ['f-arco2', 'il portale maggiore e i suoi arconi'], ['atrio-genesi', 'l’Antico Testamento nell’atrio, fino a Mosè'], ['atrio-portale', 'la nicchia del portale e la Pace del 1177'], ['pentecoste', 'dentro: le tre cupole dell’asse, da ovest a est'], ['ascensione', 'il centro del programma'], ['emmanuele', 'la profezia sopra l’altare'], ['sanclemente', 'il furto del corpo, poi la Pala d’Oro'], ['inventio', 'transetto sud: il ritrovamento e il Tesoro'], ['nicopeia', 'transetto nord: Nicopeia, Mascoli, Sant’Isidoro'], ['batt-fonte', 'battistero e Cappella Zen, se aperti'], ['f-cavalli', 'Museo e loggia dei Cavalli']];
  V.ROUTE = ROUTE;

  V.cardIntro = function () {
    const D = V.data;
    return `<p class="kicker">Come si usa</p><h2>Leggere San Marco dall’esterno, dall’interno e nel tempo</h2>
<ol class="how"><li><b>Esterno</b>: la facciata ovest in immagini d’epoca, dal 1496 alle fotografie dell’Ottocento. Tocca una parte per la scheda; premi <em>Entra</em> sul portale maggiore per attraversare l’atrio.</li>
<li><b>Interno</b>: tocca una cupola con la fotocamera, oppure apri <em>Vedute da vicino</em>: ogni scena si esplora con zoom e punti numerati.</li>
<li><b>Fototeca</b>: tutte le immagini per tema o per data; toccane una per ingrandirla e passare alla scheda o alla scena collegata.</li>
<li><b>Barra del tempo</b>: dall’828 a oggi. Premi <em>Riproduci</em> e guarda crescere la basilica: muri, cupole, mosaici e cappelle compaiono e cambiano colore insieme all’anno.</li>
<li><b>Pianta</b>: la vista di studio, con mosaici colorati per secolo, pianta a terra, esterno in pianta e prospetti. Lì c’è anche il quiz.</li></ol>
<div class="facts"><div><b>76,5 × 62,6 m</b>lunghezza e larghezza</div><div><b>43 / 28 m</b>cupola centrale fuori e dentro</div><div><b>oltre 8.000 m²</b>di superficie a mosaico</div><div><b>circa 1/3</b>dei mosaici è originale</div></div>
<h3>Un ordine di lettura</h3><ol class="route">${ROUTE.map(([id, t]) => `<li><button class="lk" data-sel="${id}">${esc(V.byId[id].n)}</button> ${esc(t)}</li>`).join('')}</ol>
<p class="fine">Pianta e prospetti sono schemi ricostruttivi, non rilievi. Vedi «Fonti e limiti» nel menu.</p>`;
  };

  V.cardItem = function (id, media) {
    const D = V.data, it = V.byId[id]; if (!it) return V.cardIntro();
    const flags = [];
    if (it.c && it.c.includes('p')) flags.push('posizione schematica');
    if (it.c && it.c.includes('d')) flags.push('datazione discussa');
    let h = '';
    const pics = media && media.itemImages ? media.itemImages(id) : [];
    if (pics.length && V.galleryHTML) h += V.galleryHTML(it, pics.map(p => p.id));
    h += `<p class="kicker">${esc(it.k)}${flags.length ? ' · <span class="flag">' + flags.join(' · ') + '</span>' : ''}</p><h2>${esc(it.n)}</h2><dl>${it.w ? `<dt>Dove</dt><dd>${esc(it.w)}</dd>` : ''}${it.d ? `<dt>Data</dt><dd>${esc(it.d)}</dd>` : ''}${V.numbers[it.id] && (it.g.t && it.g.t.m || it.g.x && it.g.x.m) ? `<dt>N. in pianta</dt><dd>${V.numbers[it.id]}</dd>` : ''}</dl>`;
    if (it.ph && it.ph.length > 1) h += `<div class="ph">${it.ph.map(p => `<span><i style="background:${D.per[p[1]].c}"></i>${p[0]}${p[2] ? ' · ' + esc(p[2]) : ''}</span>`).join('<span class="arr">→</span>')}</div>`;
    for (const [k, v] of Object.entries(it.t || {})) h += `<h3>${esc(k)}</h3><p>${esc(v)}</p>`;
    h += `<div class="acts">`;
    const yy = it.ph ? it.ph[it.ph.length > 1 ? 1 : 0][0] : V.y0(it);
    if (yy && yy > 800) h += `<button class="btn sm" data-year="${yy}">Porta la barra al ${yy}</button>`;
    if (media && media.canView && media.canView(id)) h += `<button class="btn sm primary" data-view="${esc(id)}">${esc(media.viewLabel(id))}</button>`;
    h += `<button class="btn sm ghost" data-onplan="${esc(id)}">Mostra sulla pianta</button></div>`;
    h += `<p class="src">Fonti${(it.s || []).map(k => D.src[k] ? `<a href="${esc(D.src[k][1])}" target="_blank" rel="noopener">${esc(D.src[k][0])}</a>` : '').join('')}</p>`;
    return h;
  };

  /* ——— indice ——— */
  V.buildIndex = function (host, onPick) {
    const IT = V.data.it, D = V.data;
    const groups = [
      ['Cupole e volte', it => it.g.v && /Cupola|Volta|Abside|Parete|Navata/.test(it.k)],
      ['Atrio', it => it.k === 'Atrio'],
      ['Cappelle e battistero', it => /Cappella|Battistero|Ambiente/.test(it.k)],
      ['Spazi, arredi, altari, porte', it => it.g.t && !/Cappella|Battistero|Ambiente|Atrio/.test(it.k)],
      ['Esterno in pianta', it => it.g.x],
      ['Facciata ovest', it => it.g.fo],
      ['Fianco sud', it => it.g.fs],
      ['Fianco nord', it => it.g.fn && it.k !== 'Cappella']
    ];
    const used = new Set(); let h = '';
    for (const [t, f] of groups) {
      const li = IT.filter(it => it.g && !used.has(it.id) && f(it)); li.forEach(it => used.add(it.id));
      if (!li.length) continue;
      h += `<section><h3>${t}</h3><ul>${li.map(it => { const p = it.ph ? it.ph[it.ph.length - 1] : null; return `<li><button data-id="${it.id}"><i style="background:${p ? D.per[p[1]].c : 'var(--line2)'}"></i><span><b>${V.numbers[it.id] ? V.numbers[it.id] + '. ' : ''}${esc(it.n)}</b><small>${esc(it.d || it.w || '')}</small></span></button></li>`; }).join('')}</ul></section>`;
    }
    host.innerHTML = h;
    host.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) onPick(b.dataset.id); });
  };

  V.buildSources = function (host, creditsHtml) {
    const D = V.data;
    host.innerHTML = `<h2>Fonti e limiti</h2>
<p class="warn">La pianta e i prospetti sono <b>schemi ricostruttivi</b> disegnati sulle proporzioni reali (76,5 × 62,6 m), non rilievi misurati: le posizioni relative sono verificate sulle fonti, gli ingombri sono indicativi. Gli elementi con la dicitura «posizione schematica» o «datazione discussa» vanno controllati sui testi di riferimento prima di una visita guidata. Le aree cliccabili sulle fotografie sono tracciate a mano e approssimative.</p>
<h3>Fonti dei testi</h3><ul>${Object.values(D.src).map(s => `<li><a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul>
<p>Da tenere sul tavolo: O. Demus, <i>The Mosaics of San Marco in Venice</i> (1984); E. Vio (a cura di), <i>San Marco. La basilica di Venezia</i> (Marsilio 2019); M. Andaloro et al., <i>San Marco. Basilica patriarcale in Venezia: i mosaici, le iscrizioni, la Pala d’Oro</i> (1991); F. Ongania, <i>La basilica di San Marco in Venezia</i> (1881–93).</p>
${creditsHtml || ''}`;
  };

  /* ——— ricerca (combobox semplice) ——— */
  V.buildSearch = function (input, list, onPick) {
    const IT = V.data.it;
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    let idx = -1, cur = [];
    function render(q) {
      q = norm(q.trim());
      const score = i => { const n = norm(i.n); if (n === q) return 0; if (new RegExp('(^|[^a-z0-9])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)').test(n)) return n.startsWith(q) ? 1 : 2; if (n.startsWith(q)) return 3; if (n.includes(' ' + q)) return 4; if (n.includes(q)) return 5; return norm(i.k).includes(q) ? 6 : 9; };
      cur = q ? IT.map(i => [score(i), i]).filter(a => a[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 8).map(a => a[1]) : [];
      idx = cur.length ? 0 : -1;
      list.innerHTML = cur.map((i, n) => `<li role="option" data-id="${i.id}" aria-selected="${n === idx}"><b>${esc(i.n)}</b><small>${esc(i.k)}</small></li>`).join('');
      list.hidden = !cur.length;
    }
    input.addEventListener('input', () => render(input.value));
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!cur.length) return; idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + cur.length) % cur.length; [...list.children].forEach((c, n) => c.setAttribute('aria-selected', n === idx)); }
      else if (e.key === 'Enter' && cur[idx]) { onPick(cur[idx].id); input.value = ''; render(''); input.blur(); }
      else if (e.key === 'Escape') { input.value = ''; render(''); input.blur(); }
    });
    list.addEventListener('mousedown', e => { const li = e.target.closest('[data-id]'); if (li) { e.preventDefault(); onPick(li.dataset.id); input.value = ''; render(''); } });
    input.addEventListener('blur', () => setTimeout(() => (list.hidden = true), 120));
    input.addEventListener('focus', () => render(input.value));
  };
})();
