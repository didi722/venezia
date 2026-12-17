/* Venezia · i dogi: pannello con l'elenco, gli anni e gli eventi di ogni dogado; il doge in carica sotto l'anno.
   Dati: window.DOGI = { title, lead, note, list: [{ n, name, from, to, ev: [[anno, testo]], end, it: [id], kind }] }.
   Non conosce l'atlante: gli spostamenti (anno, scheda) passano dai callback di init({ min, onYear, onItem }). */
(function () {
  'use strict';
  const V = window.Venezia, { $, $$, esc } = V;
  const D = window.DOGI;
  if (!D || !D.list) return;
  const L = D.list;
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  let cb = {}, MIN = 0, built = false, cur = null;
  const state = { p: 'all', q: '' };

  /* periodi dell'elenco, per data di inizio: [da, a (escluso), titolo] */
  const PERIODS = D.periods || [
    [0, 1000, 'Dalle origini al Mille'], [1000, 1200, 'Dal Mille al 1200'], [1200, 1400, 'Duecento e Trecento'],
    [1400, 1600, 'Quattrocento e Cinquecento'], [1600, 1800, 'Seicento e Settecento']];

  /* famiglia e posizione nella famiglia: l'ultima parola del nome, se compare più volte */
  const famOf = d => d.n ? d.name.split(' ').pop() : '';
  const famCount = {}, famPos = {};
  L.forEach((d, i) => { d.i = i; const f = famOf(d); if (f) { famCount[f] = (famCount[f] || 0) + 1; famPos[i] = famCount[f]; } });
  const famLine = d => { const f = famOf(d); return f && famCount[f] > 1 ? `famiglia ${f} · ${famPos[d.i]}º doge` : ''; };

  /* il doge in carica in un anno: se due si danno il cambio nello stesso anno, vale l'ultimo */
  function at(y) {
    let r = null;
    for (const d of L) if (d.from <= y && y <= d.to) r = d;
    return r;
  }
  const span = d => d.from === d.to ? String(d.from) : `${d.from}–${d.to}`;
  const okIt = id => !!(V.byId && V.byId[id]);
  const yBtn = y => y >= MIN ? `<button class="dg-yr" data-y="${y}" title="Vai al ${y}">${y}</button>` : `<b>${y}</b>`;

  function rowHTML(d) {
    const ev = (d.ev || []).slice().sort((a, b) => a[0] - b[0]).map(([y, t]) => `<li>${yBtn(y)} <span>${esc(t)}</span></li>`).join('');
    const go = d.to >= MIN ? Math.max(d.from, MIN) : 0;
    const acts = (go ? `<button class="btn sm" data-y="${go}">Vai al ${go}</button>` : '')
      + (d.it || []).filter(okIt).map(id => `<button class="btn sm ghost" data-sel="${esc(id)}">${esc(V.byId[id].n)}</button>`).join('');
    const fam = famLine(d);
    return `<article class="dg${d.kind ? ' x' : ''}" id="dg-${d.i}" data-i="${d.i}">
      <div class="dg-y"><b>${esc(span(d))}</b><small>${d.n ? d.n + 'º doge' : esc(d.kind || '')}</small></div>
      <div class="dg-b"><h4>${esc(d.name)}</h4>${fam ? `<p class="dg-f">${esc(fam)}</p>` : ''}
        ${ev ? `<ul class="dg-ev">${ev}</ul>` : ''}
        ${d.end ? `<p class="dg-end"><b>Fine del dogado</b> ${esc(d.end)}</p>` : ''}
        ${acts ? `<div class="dg-a">${acts}</div>` : ''}</div></article>`;
  }

  const hay = [];
  function build() {
    if (built) return; built = true;
    const nDoges = L.filter(d => d.n).length;
    $('#dg-root').innerHTML = `<h2>${esc(D.title || 'I dogi di Venezia')}</h2><p class="lead">${esc(D.lead || '')}</p>
      <div class="ft-bar"><input id="dg-q" type="search" placeholder="Nome, famiglia, evento o anno" autocomplete="off" aria-label="Cerca tra i dogi"></div>
      <div class="ft-chips" id="dg-chips" role="group" aria-label="Periodo"></div>
      <p class="ft-count" id="dg-count" aria-live="polite"></p><div id="dg-list"></div>${D.note ? `<p class="fine dg-note">${esc(D.note)}</p>` : ''}`;
    const chips = [['all', 'Tutti', nDoges]].concat(PERIODS.map(([a, b, n], i) => [i, n, L.filter(d => d.n && d.from >= a && d.from < b).length])).filter(c => c[2]);
    $('#dg-chips').innerHTML = chips.map(([k, n, c]) => `<button class="chip" data-p="${k}" aria-pressed="${k === 'all'}">${esc(n)} <small>${c}</small></button>`).join('');
    $('#dg-list').innerHTML = PERIODS.map(([a, b, n], i) => {
      const ds = L.filter(d => d.from >= a && d.from < b); if (!ds.length) return '';
      return `<section class="dg-p" data-p="${i}"><h3 class="ft-h">${esc(n)}</h3>${ds.map(rowHTML).join('')}</section>`;
    }).join('');
    L.forEach(d => { hay[d.i] = norm([d.name, d.kind, famOf(d), d.end, span(d), (d.ev || []).map(e => e.join(' ')).join(' ')].join(' ')); });
    $('#dg-chips').addEventListener('click', e => {
      const b = e.target.closest('[data-p]'); if (!b) return;
      state.p = b.dataset.p; $$('#dg-chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); filter();
    });
    $('#dg-q').addEventListener('input', e => { state.q = e.target.value; filter(); });
    $('#dg-list').addEventListener('click', e => {
      const y = e.target.closest('[data-y]'); if (y) { cb.onYear && cb.onYear(+y.dataset.y); return; }
      const s = e.target.closest('[data-sel]'); if (s) cb.onItem && cb.onItem(s.dataset.sel);
    });
    filter(); mark();
  }

  function filter() {
    const toks = norm(state.q).split(/\s+/).filter(Boolean);
    let n = 0;
    $$('#dg-list .dg').forEach(r => {
      const i = +r.dataset.i;
      const show = (state.p === 'all' || r.closest('.dg-p').dataset.p === String(state.p)) && toks.every(t => hay[i].includes(t));
      r.hidden = !show; if (show && L[i].n) n++;
    });
    $$('#dg-list .dg-p').forEach(s => (s.hidden = !$$('.dg:not([hidden])', s).length));
    const all = L.filter(d => d.n).length;
    $('#dg-count').textContent = n === all && !state.q && state.p === 'all' ? `${all} dogi, dal ${L[0].from} al ${L[L.length - 1].to}` : n ? `${n} ${n === 1 ? 'doge' : 'dogi'}` : 'Nessun doge corrisponde alla ricerca';
  }
  const mark = () => $$('#dg-list .dg').forEach(r => r.classList.toggle('cur', !!cur && +r.dataset.i === cur.i));

  /* il doge in carica sotto l'anno */
  function setYear(y) {
    cur = at(y);
    const b = $('#dg-now');
    if (b) {
      b.hidden = !cur;
      if (cur) {
        b.innerHTML = `<span>${cur.kind ? esc(cur.kind) : 'Doge'}</span> ${esc(cur.name)}`;
        b.title = `${cur.name}, ${span(cur)}`;
      }
    }
    if (built) mark();
  }

  function open() {
    build();
    const sh = $('#sheet-dogi'); sh.hidden = false;
    const t = $('#dg-list .dg.cur'), sc = $('.sheet-in', sh);
    sc.scrollTop = 0;
    if (t && !t.hidden) sc.scrollTop = Math.max(0, t.getBoundingClientRect().top - sc.getBoundingClientRect().top - 90);
  }

  V.Dogi = {
    init(o) {
      cb = o || {}; MIN = cb.min || 0;
      const b = $('#dg-now'); if (b) b.addEventListener('click', open);
      const bt = $('#b-dogi'); if (bt) bt.addEventListener('click', open);
    },
    at, setYear, open, list: L
  };
})();
