/* Venezia · galleria: immagini nelle schede, lightbox con zoom e Fototeca
   Usa i dati di window.SM_MEDIA (images, themes, itemImages, imageItems, imageScene, imageEpoch).
   Non conosce l'atlante: gli spostamenti (scheda, scena, facciata, crediti) passano dai callback di init(). */
(function () {
  'use strict';
  const V = window.Venezia, { $, $$, esc } = V;
  const M = window.SM_MEDIA;
  if (!M) return;
  const IM = M.images;
  const imgUrl = im => '../' + im.src, thumbUrl = im => '../' + im.thumb;
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const byId = () => V.byId || {};
  const credit = im => `${im.kind} · ${im.author}, ${im.date}`;
  let cb = {};

  /* ——— immagini nella scheda: foto grande + strisce di miniature ——— */
  function heroHTML(key) {
    const im = IM[key];
    return `<button class="cfig-b" data-lb="${esc(key)}" aria-label="Ingrandisci: ${esc(im.title)}"><img src="${esc(imgUrl(im))}" alt="${esc(im.title)}" loading="lazy" decoding="async"></button>`
      + `<figcaption><span class="cap">${esc(credit(im))}</span> <a href="#" data-credit="${esc(key)}">crediti</a></figcaption>`;
  }
  V.galleryHTML = function (it, keys) {
    keys = (keys || []).filter(k => IM[k]); if (!keys.length) return '';
    const im0 = IM[keys[0]];
    let h = `<div class="cgal" data-item="${esc(it.id)}"><figure class="cfig${im0.w < im0.h * .95 ? ' p' : ''}">${heroHTML(keys[0])}</figure>`;
    if (keys.length > 1) {
      h += `<div class="cstrip" role="group" aria-label="Altre immagini">${keys.map((k, i) => `<button class="cth${i ? '' : ' on'}" data-pick="${esc(k)}" aria-label="${esc(IM[k].title)}" title="${esc(IM[k].title)}"><img src="${esc(thumbUrl(IM[k]))}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>`;
    }
    return h + '</div>';
  };
  function pick(btn) {
    const g = btn.closest('.cgal'); if (!g) return;
    const key = btn.dataset.pick, im = IM[key], fig = $('.cfig', g);
    fig.classList.toggle('p', im.w < im.h * .95);
    fig.innerHTML = heroHTML(key);
    $$('.cth', g).forEach(b => b.classList.toggle('on', b === btn));
  }

  /* ——— lightbox ——— */
  let el = null, vw = null, list = [], idx = 0, lastFocus = null, swipe = null;
  function ensureLightbox() {
    if (el) return;
    el = document.createElement('div');
    el.className = 'lightbox'; el.id = 'lightbox'; el.hidden = true;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Immagine ingrandita');
    el.innerHTML = `<div class="lb-main"><div class="lb-stage" id="lb-vw"></div>
      <button class="lb-x" data-lbx aria-label="Chiudi">×</button>
      <button class="lb-nav prev" data-lbn="-1" aria-label="Immagine precedente">‹</button>
      <button class="lb-nav next" data-lbn="1" aria-label="Immagine successiva">›</button></div>
      <div class="lb-cap" id="lb-cap"></div>`;
    document.body.appendChild(el);
    vw = V.Viewer($('#lb-vw', el), {});
    const stage = $('#lb-vw', el);
    stage.addEventListener('pointerdown', e => { swipe = { x: e.clientX, y: e.clientY, t: Date.now() }; });
    stage.addEventListener('pointerup', e => {
      if (!swipe) return; const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y, s = swipe; swipe = null;
      if (vw.k <= 1.15 && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && Date.now() - s.t < 700) step(dx < 0 ? 1 : -1);
    });
  }
  function open(keys, i) {
    keys = (keys || []).filter(k => IM[k]); if (!keys.length) return;
    ensureLightbox();
    list = keys; idx = Math.max(0, Math.min(i || 0, keys.length - 1));
    if (el.hidden) lastFocus = document.activeElement;
    el.hidden = false; document.body.classList.add('lb-open');
    show();
    $('.lb-x', el).focus({ preventScroll: true });
  }
  function close() {
    if (!el || el.hidden) return;
    el.hidden = true; document.body.classList.remove('lb-open');
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  function isOpen() { return !!el && !el.hidden; }
  function step(d) { if (list.length < 2) return; idx = (idx + d + list.length) % list.length; show(); }
  function show() {
    const key = list[idx], im = IM[key], stage = $('#lb-vw', el);
    stage.classList.add('loading');
    // prima la miniatura (di solito già in cache), poi l'originale ottimizzato
    vw.setContent({ layers: [{ type: 'img', src: thumbUrl(im), alt: im.title }], W: im.w, H: im.h, fit: 'contain', pad: .03, kmax: 8, hot: [] });
    const layer = vw.layer(0), big = new Image();
    big.onload = () => { if (list[idx] === key && vw.layer(0) === layer) layer.src = big.src; stage.classList.remove('loading'); };
    big.onerror = () => stage.classList.remove('loading');
    big.src = imgUrl(im);
    $('.lb-nav.prev', el).hidden = $('.lb-nav.next', el).hidden = list.length < 2;
    caption(key);
    for (const d of [-1, 1]) { const n = IM[list[idx + d]]; if (n) new Image().src = imgUrl(n); }
  }
  function caption(key) {
    const im = IM[key], BY = byId();
    const items = (M.imageItems[key] || []).filter(id => BY[id]), scenes = M.imageScene[key] || [], eps = M.imageEpoch[key] || [];
    let acts = '';
    if (scenes.length) acts += `<button class="btn sm primary" data-lbscene="${esc(scenes[0])}">Esplora la scena</button>`;
    if (eps.length) { const e = M.exterior.find(x => x.id === eps[0]); acts += `<button class="btn sm primary" data-lbepoch="${esc(eps[0])}" title="Porta la barra del tempo al ${e.from}">Mostra in facciata</button>`; }
    for (const id of items.slice(0, 3)) acts += `<button class="btn sm" data-lbitem="${esc(id)}" title="${esc(BY[id].n)}"><span>Scheda · ${esc(BY[id].n)}</span></button>`;
    $('#lb-cap', el).innerHTML = `<div class="lb-info"><b class="lb-t">${esc(im.title)}</b>
      <span class="lb-m">${esc(credit(im))}</span>
      <span class="lb-m">${esc(im.lic)}</span>
      ${im.note ? `<span class="lb-n">${esc(im.note)}</span>` : ''}</div>
      <div class="lb-act">${list.length > 1 ? `<span class="lb-count">${idx + 1} / ${list.length}</span>` : ''}${acts}
      <button class="btn sm ghost" data-lbcredit="${esc(key)}">Crediti</button>
      <a class="btn sm ghost" href="${esc(im.source)}" target="_blank" rel="noopener">${im.via === 'Internet Archive' ? 'Tavola su Internet Archive' : 'Pagina su Commons'} ↗</a></div>`;
  }

  /* ——— Fototeca ——— */
  const ft = { built: false, theme: 'all', q: '', sort: 'tema', keys: [] };
  const themeOrder = Object.fromEntries(M.themes.map((t, i) => [t.id, i]));
  let haystack = null;
  function buildFoto() {
    if (ft.built) return; ft.built = true;
    const BY = byId();
    haystack = {};
    for (const k in IM) { const im = IM[k]; haystack[k] = norm([im.title, im.kind, im.author, im.date, im.holder, im.note, (M.imageItems[k] || []).map(id => BY[id] ? BY[id].n : '').join(' ')].join(' ')); }
    renderChips(); renderFoto();
  }
  function renderChips() {
    const count = t => Object.values(IM).filter(im => t === 'all' || im.theme === t).length;
    $('#ft-chips').innerHTML = [['all', 'Tutte']].concat(M.themes.map(t => [t.id, t.n])).map(([id, n]) => `<button class="chip" data-ft="${id}" aria-pressed="${ft.theme === id}">${esc(n)}<small>${count(id)}</small></button>`).join('');
  }
  function filtered() {
    const toks = norm(ft.q).split(/\s+/).filter(Boolean);
    const ks = Object.keys(IM).filter(k => (ft.theme === 'all' || IM[k].theme === ft.theme) && toks.every(t => haystack[k].includes(t)));
    const byYear = (a, b) => IM[a].year - IM[b].year || IM[a].title.localeCompare(IM[b].title, 'it');
    ks.sort(ft.sort === 'data' ? byYear : (a, b) => themeOrder[IM[a].theme] - themeOrder[IM[b].theme] || byYear(a, b));
    return ks;
  }
  const cell = (k, i) => { const im = IM[k]; return `<button class="ft" data-fti="${i}" title="${esc(im.title)}"><img src="${esc(thumbUrl(im))}" alt="${esc(im.title)}" width="${im.w}" height="${im.h}" loading="lazy" decoding="async"><span class="ft-t">${esc(im.title)}</span><small>${esc(im.kind)} · ${esc(im.date)}</small></button>`; };
  function renderFoto() {
    ft.keys = filtered();
    $('#ft-count').textContent = ft.keys.length === Object.keys(IM).length ? `${ft.keys.length} immagini, tutte di pubblico dominio o CC0` : `${ft.keys.length} ${ft.keys.length === 1 ? 'immagine' : 'immagini'}`;
    let h = '';
    if (!ft.keys.length) h = '<p class="ft-none">Nessuna immagine corrisponde al filtro.</p>';
    else if (ft.sort === 'tema' && ft.theme === 'all') {
      let cur = null, n = 0;
      ft.keys.forEach((k, i) => {
        if (IM[k].theme !== cur) { if (cur) h += '</div>'; cur = IM[k].theme; n = ft.keys.filter(x => IM[x].theme === cur).length; h += `<h3 class="ft-h">${esc(M.themes.find(t => t.id === cur).n)} <small>${n}</small></h3><div class="ft-grid">`; }
        h += cell(k, i);
      });
      h += '</div>';
    } else h = `<div class="ft-grid">${ft.keys.map(cell).join('')}</div>`;
    $('#ft-grid').innerHTML = h;
  }
  function openFoto() {
    buildFoto();
    $('#sheet-foto').hidden = false;
    $('#sheet-foto .sheet-in').scrollTop = 0;
  }
  function bindFoto() {
    const sheet = $('#sheet-foto'); if (!sheet) return;
    sheet.addEventListener('click', e => {
      const c = e.target.closest('[data-ft]'); if (c) { ft.theme = c.dataset.ft; renderChips(); renderFoto(); return; }
      const s = e.target.closest('[data-sort]'); if (s) { ft.sort = s.dataset.sort; $$('#ft-sort button').forEach(b => b.setAttribute('aria-pressed', b === s)); renderFoto(); return; }
      const f = e.target.closest('[data-fti]'); if (f) open(ft.keys, +f.dataset.fti);
    });
    let t = 0;
    $('#ft-q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { ft.q = e.target.value; renderFoto(); }, 120); });
  }

  /* ——— eventi comuni ——— */
  document.addEventListener('click', e => {
    const hero = e.target.closest('[data-lb]');
    if (hero) { const g = hero.closest('.cgal'), keys = g ? (M.itemImages[g.dataset.item] || []) : [hero.dataset.lb]; open(keys, Math.max(0, keys.indexOf(hero.dataset.lb))); return; }
    const p = e.target.closest('[data-pick]'); if (p) { pick(p); return; }
    if (!isOpen() || !el.contains(e.target)) return;
    if (e.target.closest('[data-lbx]')) { close(); return; }
    const n = e.target.closest('[data-lbn]'); if (n) { step(+n.dataset.lbn); return; }
    const a = e.target.closest('[data-lbscene],[data-lbepoch],[data-lbitem],[data-lbcredit]'); if (!a) return;
    close();
    if (a.dataset.lbscene) cb.onScene && cb.onScene(a.dataset.lbscene);
    else if (a.dataset.lbepoch) cb.onEpoch && cb.onEpoch(a.dataset.lbepoch);
    else if (a.dataset.lbitem) cb.onItem && cb.onItem(a.dataset.lbitem);
    else if (a.dataset.lbcredit) cb.onCredit && cb.onCredit(a.dataset.lbcredit);
  });
  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
    else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && vw.k <= 1.15) { e.preventDefault(); e.stopImmediatePropagation(); step(e.key === 'ArrowRight' ? 1 : -1); }
    else if (['+', '=', '-', '0'].includes(e.key) && !e.target.closest('.vw-frame')) { // zoom da tastiera anche col fuoco sui pulsanti
      const b = $(`[data-z="${e.key === '0' ? 0 : e.key === '-' ? -1 : 1}"]`, el); if (b) { e.preventDefault(); b.click(); }
    }
    else if (e.key === 'Tab') { // il fuoco resta nella finestra
      const f = $$('button:not([hidden]),a[href],[tabindex="0"]', el).filter(x => x.offsetParent !== null); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    } else if (e.key === ' ') e.stopImmediatePropagation();
  }, true);

  V.Gallery = {
    init(o) { cb = o || {}; bindFoto(); },
    open, close, isOpen, openFoto
  };
})();
