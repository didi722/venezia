/* Venezia · atlante di San Marco: regia dell'applicazione
   Collega orologio storico, viewer fotografico, pianta di studio, schede e transizioni. */
(function () {
  'use strict';
  const V = window.Venezia, { $, $$, esc, clamp } = V;
  V.initData(window.SM);
  const D = V.data, IT = D.it, BY = V.byId, M = window.SM_MEDIA, Clock = V.Clock, Elev = V.Elev;
  const imgUrl = im => '../' + im.src;
  const wait = ms => new Promise(r => setTimeout(r, V.reducedMotion() ? 0 : ms));
  const isPlanLayer = l => l === 'v' || l === 't' || l === 'x';

  const st = {
    mode: 'esterno',      // esterno | interno | pianta
    view: 'exterior',     // exterior | scene | plan
    scene: null,          // chiave di M.scenes
    from: 'exterior',     // da dove si è entrati nella scena: exterior | hub
    epoch: null,          // id dell'epoca esterna mostrata
    sel: null, layer: 'v', hints: true, labels: true, ghost: true, color: true, busy: false, pin: null
  };

  /* ——— elementi ——— */
  const stage = $('#stage'), veil = $('#veil'), card = $('#card'), cardIn = $('#card-in');
  const vwHost = $('#vw'), pincap = $('#pincap'), navEl = $('#nav');
  const plan = V.Plan($('#plansvg')), mini = V.Plan($('#minisvg'));
  const elsvg = $('#elsvg'), tip = $('#tip');
  $('#minisvg').style.pointerEvents = 'none';

  /* ——— viewer ——— */
  const vw = V.Viewer(vwHost, {
    onHot(h) { onHot(h); },
    onBlank(e, t) {
      const g = t && t.closest && t.closest('[data-id]');
      if (g) { select(g.dataset.id, { fly: false }); return; }
      if (st.pin) clearPin();
    }
  });

  /* ——— utilità di scena ——— */
  function hotBoxCenter(h) { const b = h._box || [.4, .4, .6, .6]; return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; }
  function stagePoint(nx, ny) { const r = stage.getBoundingClientRect(), p = vw.toScreen(nx, ny); return [p[0] - r.left, p[1] - r.top]; }
  function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; stage.appendChild(t); setTimeout(() => t.remove(), 2600); }
  function setView(v) {
    st.view = v; document.body.dataset.view = v;
    $('#sc-photo').classList.toggle('on', v === 'exterior' || v === 'scene');
    $('#sc-plan').classList.toggle('on', v === 'plan');
    $('#minimap').hidden = v !== 'scene';
    $('#gtl').hidden = v === 'scene'; $('#etl').hidden = v !== 'scene';
    if (v !== 'scene') { hidePin(); navEl.innerHTML = ''; stage.classList.remove('has-nav'); }
    renderChrome();
  }
  function setMode(m) {
    st.mode = m; document.body.dataset.mode = m;
    $$('.modes button').forEach(b => b.setAttribute('aria-selected', b.dataset.mode === m));
  }

  /* ——— iride di transizione ——— */
  async function iris(x, y, swap) {
    st.busy = true;
    veil.style.setProperty('--vx', x + 'px'); veil.style.setProperty('--vy', y + 'px');
    veil.className = 'veil grow'; void veil.offsetWidth; veil.classList.add('cover');
    await wait(880);
    swap();
    veil.className = 'veil cover'; void veil.offsetWidth;
    veil.className = 'veil shrink';
    await wait(1000);
    veil.className = 'veil'; st.busy = false;
  }
  async function swapFade(fn) { vwHost.classList.add('swap'); await wait(280); fn(); void vwHost.offsetWidth; vwHost.classList.remove('swap'); }

  /* ——— ESTERNO: epoche dell'immagine ——— */
  function epochFor(y) { return M.exterior.find(e => y >= e.from && y <= e.to) || M.exterior[0]; }
  function reconHTML(layer, y) {
    let s = Elev.draw(layer, y);
    for (const it of [...IT.filter(i => i.bg), ...IT.filter(i => !i.bg)]) {
      const g = it.g && it.g[layer]; if (!g || !V.present(it, y)) continue;
      const p = V.phase(it, y), col = p ? D.per[p[1]].c : null;
      const style = it.bg ? '' : ` style="fill:${st.color && col ? col : 'var(--acc)'};fill-opacity:${st.color ? .55 : .18}"`;
      const shp = (g.c ? `<circle class="hs"${style} cx="${g.c[0]}" cy="${g.c[1]}" r="${g.c[2]}"/>` : '') +
        (g.r ? (Array.isArray(g.r[0]) ? g.r : [g.r]).map(r => `<rect class="hs"${style} x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/>`).join('') : '') +
        (g.p ? `<path class="hs"${style} d="${g.p}"/>` : '');
      s += `<g class="hot${it.bg ? ' room' : ''}${st.sel === it.id ? ' sel' : ''}${V.isNew(it, y) ? ' nw' : ''}" data-id="${it.id}">${shp}</g>`;
    }
    return s;
  }
  function applyEpoch(ep, y, force) {
    const same = st.epoch === ep.id && !force;
    if (same) return;
    st.epoch = ep.id;
    const build = () => {
      if (ep.kind === 'recon') {
        vw.setContent({ layers: [{ type: 'svg', viewBox: Elev.VB.fo, html: reconHTML('fo', y) }], W: 530, H: 470, fit: 'contain', pad: .1, kmax: 6, hot: [] });
      } else {
        const im = M.images[ep.image];
        vw.setContent({ layers: [{ type: 'img', src: imgUrl(im), alt: im.title }], W: im.w, H: im.h, fit: 'contain', pad: ep.pad || 0.02, kmax: 7, hot: ep.hot.map(h => Object.assign({}, h, { label: h.label || (h.item && BY[h.item].n) })) });
        vwHost.classList.toggle('hints', st.hints);
        if (ep.view) vw.look(ep.view[0], ep.view[1], ep.view[2], false);
      }
      refreshExteriorState(y);
      renderChrome();
    };
    if (force || !vwHost.querySelector('.vw-layer')) build(); else swapFade(build);
  }
  function refreshExteriorState(y) {
    const ep = epochFor(y);
    if (ep.kind === 'recon') { const l = vw.layer(0); if (l && l.classList.contains('vw-art')) l.innerHTML = reconHTML('fo', y); }
    else vw.setHotVisible(h => !h.item || V.present(BY[h.item], y));
    // evidenzia la selezione
    $$('.vw-h', vwHost).forEach(g => g.classList.toggle('sel', !!g._h.item && g._h.item === st.sel));
  }

  /* ——— SCENE FOTOGRAFICHE INTERNE ——— */
  function buildScene(key) {
    const sc = M.scenes[key], im = M.images[sc.image];
    vw.setContent({
      layers: [{ type: 'img', src: imgUrl(im), alt: sc.title }], W: im.w, H: im.h, fit: 'contain', pad: .02, kmax: sc.kmax || 6,
      hot: sc.hot.map((h, i) => Object.assign({}, h, { num: i + 1, cls: h.to ? 'go' : '', label: h.to ? h.label + ' →' : h.label }))
    });
    vwHost.classList.add('hints');
  }
  function refreshScene() {
    const sc = M.scenes[st.scene]; if (!sc) return;
    $('#stitle').innerHTML = sceneTitleHTML(sc);
    mini.setYear(2026);
    $('#minimap').hidden = !!sc.ext;   // niente mini-pianta per i dettagli esterni
    placeMiniMarker(sc);
    renderNav(sc); renderElemTime(sc);
    stage.classList.toggle('has-nav', !!(sc.nav && sc.nav.length));
  }
  function sceneTitleHTML(sc) {
    const im = M.images[sc.image];
    return `<h2>${esc(sc.title)}</h2><p>${esc(sc.sub || '')}</p><p><a href="#" data-credit="${esc(im.id)}">${esc(im.kind)} · ${esc(im.author)}, ${esc(im.date)} — crediti</a></p>`;
  }

  /* frecce per muoversi tra le viste (avanti, indietro, sinistra, destra, su, giù) */
  const ARROW = {
    fwd: 'M5 15 L12 8 L19 15', back: 'M5 9 L12 16 L19 9', left: 'M15 5 L8 12 L15 19', right: 'M9 5 L16 12 L9 19',
    up: 'M5 11 L12 4 L19 11 M5 19 L12 12 L19 19', down: 'M5 5 L12 12 L19 5 M5 13 L12 20 L19 13'
  };
  function renderNav(sc) {
    navEl.innerHTML = (sc.nav || []).map(n => `<button class="nav-b nav-${n.dir}" data-to="${esc(n.to)}" data-dir="${n.dir}" title="${esc(n.label)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ARROW[n.dir]}"/></svg><span>${esc(n.label)}</span></button>`).join('');
  }
  navEl.addEventListener('click', e => {
    const b = e.target.closest('[data-to]'); if (!b || st.busy) return;
    openScene(b.dataset.to, { keepFrom: true, fade: true, dir: b.dataset.dir });
  });

  /* barra del tempo dell'elemento: le date della sola opera mostrata (anche una sola) */
  const ET = { pts: [], i: 0, it: null };
  function elemPoints(it) {
    const pts = [];
    if (it.y && !(it.ph && it.ph[0][0] === it.y)) pts.push({ y: it.y, per: null, note: '' });
    for (const p of it.ph || []) pts.push({ y: p[0], per: p[1], note: p[2] || '' });
    if (!pts.length && V.y0(it) > 0) pts.push({ y: V.y0(it), per: null, note: '' });
    if (it.e) pts.push({ y: it.e, end: true, per: null, note: 'Oggi non esiste più' });
    return pts;
  }
  function renderElemTime(sc) {
    const it = sc.item && BY[sc.item]; ET.it = it; ET.pts = it ? elemPoints(it) : []; ET.i = 0;
    const span = Clock.MAX - Clock.MIN, pos = y => ((clamp(y, Clock.MIN, Clock.MAX) - Clock.MIN) / span * 100).toFixed(3);
    const first = ET.pts.length ? ET.pts[0].y : Clock.MAX;
    $('#etl-bands').innerHTML = ERAS.map(([a, b, n, c]) => `<div data-n="${n}" style="width:${((b - a) / span * 100).toFixed(3)}%;background:${c}"></div>`).join('') + `<div class="dim" style="width:${pos(first)}%;left:0;right:auto"></div>`;
    $('#etl-pts').innerHTML = ET.pts.map((p, i) => `<button class="etl-pt${p.end ? ' end' : ''}" data-i="${i}" style="left:${pos(p.y)}%;--c:${p.per ? D.per[p.per].c : 'var(--ink2)'}" aria-label="${esc(p.y + (p.note ? ': ' + p.note : ''))}"><i></i></button>`).join('');
    $('#etl-nav').hidden = ET.pts.length < 2;
    setElemPoint(0);
  }
  function setElemPoint(i) {
    const pts = ET.pts, it = ET.it; ET.i = clamp(i, 0, Math.max(0, pts.length - 1));
    const p = pts[ET.i];
    $('#etl-yr').textContent = p ? p.y : '';
    const perName = p && p.per && D.per[p.per] ? D.per[p.per].n : '';
    const text = !p ? '' : pts.length > 1 ? (p.note || perName || (it && it.d) || '') : ((it && it.d) || p.note || perName);
    $('#etl-txt').innerHTML = p ? `<b>${esc(it && it.n || '')}</b>${text ? ' — ' + esc(text) : ''}` : '';
    $$('#etl-pts .etl-pt').forEach(b => b.classList.toggle('cur', +b.dataset.i === ET.i));
    $('#etl-prev').disabled = ET.i <= 0; $('#etl-next').disabled = ET.i >= pts.length - 1;
  }
  $('#etl-pts').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) setElemPoint(+b.dataset.i); });
  $('#etl-prev').addEventListener('click', () => setElemPoint(ET.i - 1));
  $('#etl-next').addEventListener('click', () => setElemPoint(ET.i + 1));
  let miniMark = null;
  function placeMiniMarker(sc) {
    const svg = $('#minisvg');
    if (!miniMark) {
      miniMark = V.svg('g', { class: 'mm' }, svg);
      V.svg('circle', { r: 4.2, style: 'fill:none;stroke:var(--acc2);stroke-width:.7' }, miniMark).animate && 0;
      V.svg('circle', { r: 2.2, style: 'fill:var(--acc2);stroke:#0b0d12;stroke-width:.5' }, miniMark);
    }
    const p = sc.plan; miniMark.style.display = p ? '' : 'none'; if (p) miniMark.setAttribute('transform', `translate(${p[0]} ${p[1]})`);
  }
  async function openScene(key, opts) {
    opts = opts || {};
    const sc = M.scenes[key]; if (!sc) return;
    const run = () => {
      const cardOpen = card.classList.contains('on');
      st.scene = key; st.epoch = null; st.pin = null;
      if (!opts.keepFrom) st.from = sc.ext ? 'exterior' : (opts.from || (st.view === 'plan' ? 'hub' : 'exterior'));
      setView('scene'); setMode(sc.ext ? 'esterno' : 'interno');
      buildScene(key); refreshScene();
      mini.setLayer('v'); mini.select(sc.item || null);
      // la scheda aperta segue la vista: passa all'elemento della nuova scena (o si chiude se non ne ha)
      if (sc.item) select(sc.item, { fly: false, noCard: !(opts.card || cardOpen) }); else if (cardOpen) closeCard();
      renderChrome();
      if (opts.zoomIn) { vw.look(.5, .5, 1.9, false); requestAnimationFrame(() => vw.look(.5, .5, 1, true, 1900, 'cubic-bezier(.2,.7,.2,1)')); }
      else if (opts.dir === 'fwd') { vw.look(.5, .5, 1.35, false); requestAnimationFrame(() => vw.look(.5, .5, 1, true, 900, 'cubic-bezier(.2,.7,.2,1)')); }
    };
    if (opts.iris) await iris(opts.iris[0], opts.iris[1], run); else if (opts.fade) await swapFade(run); else run();
  }
  function clearPin() { st.pin = null; hidePin(); $$('.vw-h', vwHost).forEach(g => g.classList.remove('sel')); }
  function hidePin() { pincap.hidden = true; stage.classList.remove('pin-open'); }
  function showPin(h, sc) {
    st.pin = h.key;
    const list = sc.hot, i = list.findIndex(x => x.key === h.key);
    pincap.innerHTML = `<b>${esc(h.label)}</b><p>${esc(h.t || '')}</p><div class="pc-nav"><button class="btn sm ghost" data-pin="${i - 1}" ${i <= 0 ? 'disabled' : ''}>‹</button><small>${i + 1} / ${list.length}</small><button class="btn sm ghost" data-pin="${i + 1}" ${i >= list.length - 1 ? 'disabled' : ''}>›</button><span class="grow"></span><button class="btn sm" data-pinx>Chiudi</button></div>`;
    pincap.hidden = false; stage.classList.add('pin-open');
    $$('.vw-h', vwHost).forEach(g => g.classList.toggle('sel', g._h.key === h.key));
  }
  pincap.addEventListener('click', e => {
    const sc = M.scenes[st.scene]; if (!sc) return;
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.pinx !== undefined) { clearPin(); vw.reset(true, 700); return; }
    const h = sc.hot[+b.dataset.pin]; if (h) flyToPin(h, sc);
  });
  function flyToPin(h, sc) {
    const k = Math.min(vw.S.kmax, 2.8);
    vw.look(h.pin[0], h.pin[1], k, true, 1100); showPin(h, sc);
  }

  /* ——— clic sulle aree della vista fotografica ——— */
  function onHot(h) {
    if (st.busy) return;
    if (st.view === 'scene') {
      const sc = M.scenes[st.scene];
      if (h.to) { openScene(h.to, { keepFrom: true, fade: true }); return; }
      flyToPin(h, sc); return;
    }
    // esterno
    if (h.enter) { enterBasilica(h); return; }
    if (h.item) { select(h.item, { fly: true, hot: h }); }
  }
  function flyToHot(h) {
    const b = h._box; if (!b) return;
    vw.fitBox(b, .42, true, 1100);
  }

  /* ——— ingresso nella basilica ——— */
  async function enterBasilica(h) {
    if (st.busy) return;
    const target = (h && h.enter) || 'ingresso';
    closeCard();
    let b = h && h._box;
    if (!b) { const ep = epochFor(Clock.year); const eh = (ep.hot || []).find(x => x.enter); b = eh ? eh._box : null; }
    if (!b) b = [.4, .55, .6, .95];
    const c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
    st.busy = true;
    const w = (b[2] - b[0]) * vw.S.bw, hgt = (b[3] - b[1]) * vw.S.bh;
    const k = clamp(Math.min(vw.S.fw * .55 / w, vw.S.fh * .6 / hgt), 1.8, vw.S.kmax);
    vw.look(c[0], c[1], k, true, 1600, 'cubic-bezier(.55,.05,.9,.45)');
    await wait(950);
    st.busy = false;
    const sp = stagePoint(c[0], c[1]);
    const sr = stage.getBoundingClientRect();
    await openScene(target, { iris: [sr.width / 2, sr.height / 2], from: 'exterior', zoomIn: true });
  }

  /* ——— PIANTA (hub interno e studio) ——— */
  function showPlanView(layer) {
    st.layer = layer || st.layer;
    const isPlan = isPlanLayer(st.layer);
    $('#plansvg').toggleAttribute('hidden', !isPlan); elsvg.toggleAttribute('hidden', isPlan);
    if (isPlan) plan.setLayer(st.layer); else renderElev();
    $$('#layers button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === st.layer));
    $('#w-ghost').style.display = isPlan ? '' : 'none'; $('#c-lab').parentElement.style.display = isPlan ? '' : 'none';
    $('#w-col').style.display = st.layer === 't' || st.layer === 'x' ? 'none' : '';
    renderLegend();
  }
  function renderElev() {
    elsvg.setAttribute('viewBox', Elev.VB[st.layer]); elsvg.innerHTML = reconHTML(st.layer, Clock.year);
  }
  const ORIENT = { v: 'Pianta riflessa delle volte · est (abside) in alto, nord a sinistra', t: 'Pianta a terra · est in alto, nord a sinistra', x: 'Esterno in pianta · est in alto, nord a sinistra', fo: 'Facciata ovest, vista dalla Piazza · nord a sinistra', fs: 'Fianco sud, visto dalla Piazzetta · ovest a sinistra', fn: 'Fianco nord, visto dalla Piazzetta dei Leoncini · est a sinistra' };
  function renderLegend() {
    const l = st.layer; let h = '';
    if (l === 'v' || l.startsWith('f')) h = st.color ? `<span style="color:var(--ink);font-weight:700">Colore = secolo dell’opera visibile nell’anno scelto:</span>` + Object.values(D.per).map(p => `<span><i style="background:${p.c}"></i>${p.n}</span>`).join('') : '<span>Colorazione per secolo spenta.</span>';
    else if (l === 't') h = `<span><i style="background:var(--panel2);border:2px solid var(--porf);border-radius:50%"></i>altari</span><span><i style="background:var(--panel2);border:2px solid var(--lapis);border-radius:50%"></i>porte e accessi</span><span><i style="background:var(--panel2);border:2px solid var(--ink);border-radius:50%"></i>arredi e luoghi</span><span><i style="background:transparent;border:1px dashed var(--mute);border-radius:50%"></i>cupole sopra</span>`;
    else h = `<span><i style="background:var(--acc);border-radius:50%"></i>elementi esterni (numeri nell’indice)</span><span><i style="background:transparent;border:2px dashed var(--lapis)"></i>barriere di vetro</span>`;
    h += `<span><i style="background:transparent;border:2px solid var(--porf)"></i>nato negli ultimi 25 anni</span><span class="orient">${ORIENT[l]}</span>`;
    $('#legend').innerHTML = h;
  }
  function layersFor(mode) {
    return mode === 'interno' ? [['v', 'Mosaici e volte']] : [['v', 'Mosaici e volte'], ['t', 'Pianta a terra'], ['x', 'Esterno in pianta'], ['fo', 'Facciata ovest'], ['fs', 'Fianco sud'], ['fn', 'Fianco nord']];
  }
  function renderLayers() {
    $('#layers').innerHTML = layersFor(st.mode).map(([k, n]) => `<button data-l="${k}" aria-pressed="${k === st.layer}">${n}</button>`).join('');
  }
  /* distintivo «macchina fotografica» sugli elementi dell'interno che hanno una vista */
  function addCamBadges() {
    const g = plan.el.querySelector('.layer-v'); if (!g) return;
    const placed = [];
    for (const [id, sk] of Object.entries(M.itemScene)) {
      const it = BY[id], sc = M.scenes[sk]; if (!it || !sc || sc.ext) continue;
      const node = it.g && it.g.v && plan.el.querySelector(`.layer-v [data-id="${id}"]`);
      let x, y;
      if (node) { const b = node.getBBox(); x = b.x + b.width - 1.6; y = b.y + 1.6; }
      else if (sc.plan) { x = sc.plan[0]; y = sc.plan[1]; }
      else continue;
      // i distintivi vicini si scostano un poco, per non sovrapporsi
      for (let n = 0; n < 8 && placed.some(q => Math.hypot(q[0] - x, q[1] - y) < 3.1); n++) y += 3.1;
      placed.push([x, y]);
      const bg = V.svg('g', { class: 'cam-badge', transform: `translate(${x} ${y})` }, g);
      V.svg('circle', { r: 1.35 }, bg);
      V.svg('path', { d: 'M-.8 -.35 h.45 l.3 -.45 h.7 l.3 .45 h.45 v1.1 h-2.2 z' }, bg);
      bg.dataset.item = id;
    }
  }

  /* ——— selezione e scheda ——— */
  function openCard(html) { cardIn.innerHTML = html; cardIn.scrollTop = 0; card.classList.add('on'); stage.classList.add('card-open'); }
  function closeCard() { card.classList.remove('on'); stage.classList.remove('card-open'); }
  const mediaApi = {
    itemImages(id) { return (M.itemImages[id] || []).map(k => { const im = M.images[k]; return { id: k, src: imgUrl(im), alt: im.title, caption: `${im.kind} · ${im.author}, ${im.date}` }; }); },
    canView(id) { return !!M.itemScene[id]; },
    viewLabel(id) { return /Cupola|Atrio/.test(BY[id].k) ? 'Guarda il mosaico' : 'Guarda l’immagine'; }
  };
  function select(id, o) {
    o = o || {};
    const it = BY[id]; if (!it) return;
    st.sel = id; plan.select(id); mini.select(id);
    if (!o.noCard) openCard(V.cardItem(id, mediaApi));
    if (st.view === 'exterior') {
      refreshExteriorState(Clock.year);
      if (o.fly) { const ep = epochFor(Clock.year); const h = o.hot || (ep.hot || []).find(x => x.item === id); if (h) flyToHot(h); }
    }
    if (st.view === 'plan') { if (!isPlanLayer(st.layer)) renderElev(); }
    try { history.replaceState(null, '', '#' + id); } catch (e) { }
  }
  /* porta l'utente nel posto giusto per l'elemento (ricerca, indice, percorso, link nelle schede) */
  async function go(id, o) {
    o = o || {};
    const it = BY[id]; if (!it) return;
    closeSheets();
    if (o.onplan) return showOnPlan(it);
    const sk = M.itemScene[id];
    if (sk && (o.view || !M.scenes[sk].ext)) { await openScene(sk, { fade: st.view !== 'plan', from: st.view === 'plan' ? 'hub' : (st.from || 'exterior'), card: true }); select(id, { fly: false }); return; }
    const layers = Object.keys(it.g || {});
    // facciata: se un'epoca con immagini contiene un'area per questo elemento, vai lì
    if (layers.includes('fo') && !o.onplan) {
      const y = V.present(it, Clock.year) ? Clock.year : 2026;
      const cand = M.exterior.filter(e => e.kind === 'img' && e.hot.some(h => h.item === id));
      let ep = epochFor(y);
      if (!(ep.hot || []).some(h => h.item === id)) { ep = cand.find(e => V.present(it, e.from)) || cand[0]; if (ep) y2(Math.max(ep.from, V.y0(it))); }
      else if (!V.present(it, Clock.year)) y2(2026);
      await toExterior(); select(id, { fly: true });
      return;
    }
    // studio: scegli il livello che contiene l'elemento
    const l = layers.includes(st.layer) && st.mode === 'pianta' ? st.layer : ['v', 't', 'x', 'fo', 'fs', 'fn'].find(k => layers.includes(k));
    if (!V.present(it, Clock.year)) Clock.set(2026, { jump: true });
    toPlan(!['v'].includes(l) ? 'pianta' : (st.mode === 'interno' ? 'interno' : 'pianta'), l);
    select(id, {});
  }
  /* «Mostra sulla pianta»: porta sempre alla pianta, con l'elemento evidenziato e la scheda aperta */
  async function showOnPlan(it) {
    const layers = Object.keys(it.g || {}); if (!layers.length) return;
    const inScene = st.view === 'scene' && !(M.scenes[st.scene] || {}).ext;
    const hub = layers.includes('v') && (inScene || (st.view === 'plan' && st.mode === 'interno'));
    const mode = hub ? 'interno' : 'pianta';
    const l = hub ? 'v' : (st.view === 'plan' && st.mode === 'pianta' && layers.includes(st.layer) ? st.layer : ['v', 't', 'x', 'fo', 'fs', 'fn'].find(k => layers.includes(k)));
    if (!V.present(it, Clock.year)) Clock.set(V.present(it, 2026) ? 2026 : V.y0(it) + 1, { jump: true });
    const run = () => { toPlan(mode, l); select(it.id, {}); };
    if (st.view === 'scene') { const r = stage.getBoundingClientRect(); await iris(r.width / 2, r.height / 2, run); } else run();
  }
  const y2 = y => Clock.set(y, { jump: true });

  /* ——— navigazione tra modi ——— */
  async function toExterior() {
    if (st.view === 'exterior') { setMode('esterno'); return; }
    const was = st.view;
    const run = () => { setMode('esterno'); setView('exterior'); st.epoch = null; applyEpoch(epochFor(Clock.year), Clock.year, true); vw.reset(false); };
    if (was === 'scene') { const r = stage.getBoundingClientRect(); await iris(r.width / 2, r.height / 2, run); } else run();
  }
  function toPlan(mode, layer) {
    setMode(mode);
    if (mode === 'interno') layer = 'v';
    renderLayers();
    setView('plan');
    showPlanView(layer || (mode === 'interno' ? 'v' : st.layer));
  }

  /* ——— briciole e azioni ——— */
  function renderChrome() {
    const cr = $('#crumbs'), act = $('#actions'), title = $('#stitle');
    let crumbs = [], acts = '';
    if (st.view === 'exterior') {
      crumbs = [['Piazza e facciata', 'exterior']];
      const ep = epochFor(Clock.year);
      title.innerHTML = `<h2>Facciata ovest</h2><p>${esc(ep.caption || '')}</p>` + (ep.image ? `<p><a href="#" data-credit="${esc(ep.image)}">${esc(M.images[ep.image].kind)} · ${esc(M.images[ep.image].author)}, ${esc(M.images[ep.image].date)} — crediti</a></p>` : '');
      acts = `<button class="btn primary" data-act="enter">Entra nella basilica</button><button class="btn" data-act="hints" aria-pressed="${st.hints}">Mostra le aree</button>`;
    } else if (st.view === 'scene') {
      const sc = M.scenes[st.scene];
      crumbs = [st.from === 'exterior' ? ['Piazza e facciata', 'exterior'] : ['Interno', 'hub']];
      if (sc.parent) crumbs.push([M.scenes[sc.parent].title, 'scene:' + sc.parent]);
      crumbs.push([sc.title, 'cur']);
      acts = (!sc.nav && sc.prev ? `<button class="btn" data-act="scene" data-to="${sc.prev}">‹ ${esc(M.scenes[sc.prev].title)}</button>` : '') + (!sc.nav && sc.next ? `<button class="btn primary" data-act="scene" data-to="${sc.next}">${esc(M.scenes[sc.next].title)} ›</button>` : '') + (sc.parent ? `<button class="btn" data-act="scene" data-to="${sc.parent}">‹ ${esc(sc.parentLabel || 'Torna alla cupola')}</button>` : '') + (sc.item ? `<button class="btn" data-act="card" data-id="${sc.item}">Scheda</button>` : '') + `<button class="btn ghost" data-act="${st.from === 'exterior' ? 'out' : 'hub'}">${st.from === 'exterior' ? 'Esci in piazza' : 'Torna alla pianta'}</button>`;
    } else {
      crumbs = [[st.mode === 'interno' ? 'Interno' : 'Pianta di studio', 'cur']];
    }
    cr.innerHTML = crumbs.map(([t, k], i) => `${i ? '<span class="sep">›</span>' : ''}<button data-crumb="${k}" ${k === 'cur' ? 'aria-current="true"' : ''}>${esc(t)}</button>`).join('');
    act.innerHTML = acts;
    if (st.view !== 'scene') $('#minimap').hidden = true;
    if (st.view !== 'scene') { if (st.view === 'plan') title.innerHTML = ''; }
  }
  $('#crumbs').addEventListener('click', e => {
    const b = e.target.closest('[data-crumb]'); if (!b) return; const k = b.dataset.crumb;
    if (k === 'exterior') toExterior(); else if (k === 'hub') { const r = stage.getBoundingClientRect(); iris(r.width / 2, r.height / 2, () => toPlan('interno', 'v')); }
    else if (k.startsWith('scene:')) openScene(k.slice(6), { keepFrom: true, fade: true });
  });
  $('#actions').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
    if (a === 'enter') enterBasilica(null);
    else if (a === 'hints') { st.hints = !st.hints; vwHost.classList.toggle('hints', st.hints); b.setAttribute('aria-pressed', st.hints); }
    else if (a === 'scene') openScene(b.dataset.to, { keepFrom: true, fade: true });
    else if (a === 'card') select(b.dataset.id, {});
    else if (a === 'out') toExterior();
    else if (a === 'hub') { const r = stage.getBoundingClientRect(); iris(r.width / 2, r.height / 2, () => toPlan('interno', 'v')); }
  });
  $('#mm-open').addEventListener('click', () => { const r = stage.getBoundingClientRect(); iris(r.width - 80, 90, () => toPlan('interno', 'v')); });

  /* ——— plan: interazioni ——— */
  const planFig = $('#planfig');
  function planClick(e) {
    const h = e.target.closest('[data-id],.cam-badge'); if (!h) return;
    const id = h.dataset.id || h.dataset.item;
    if (quiz) { quizAnswer(id); return; }
    if (st.mode === 'interno' && M.itemScene[id]) {
      const r = stage.getBoundingClientRect();
      openScene(M.itemScene[id], { iris: [e.clientX - r.left, e.clientY - r.top], from: 'hub', zoomIn: true });
      return;
    }
    select(id, {});
  }
  function planHover(e) {
    const h = e.target.closest('[data-id],.cam-badge'); if (!h || quiz) { tip.style.opacity = 0; return; }
    const it = BY[h.dataset.id || h.dataset.item]; const r = planFig.getBoundingClientRect();
    tip.textContent = it.n; tip.style.opacity = 1;
    tip.style.left = clamp(e.clientX - r.left + 14, 4, r.width - 250) + 'px'; tip.style.top = (e.clientY - r.top + 16) + 'px';
  }
  for (const el of [$('#plansvg'), elsvg]) { el.addEventListener('click', planClick); el.addEventListener('pointermove', planHover); el.addEventListener('pointerleave', () => (tip.style.opacity = 0)); }
  $('#layers').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; showPlanView(b.dataset.l); if (quiz) { quiz.done = new Set(); quiz.cur = null; quiz.n = Math.max(0, quiz.n - 1); quizNext(); } });
  $('#c-lab').addEventListener('change', e => { st.labels = e.target.checked; plan.setOpt('labels', st.labels); });
  $('#c-ghost').addEventListener('change', e => { st.ghost = e.target.checked; plan.setOpt('ghost', st.ghost); mini.setOpt('ghost', st.ghost); });
  $('#c-col').addEventListener('change', e => { st.color = e.target.checked; plan.setOpt('color', st.color); if (!isPlanLayer(st.layer)) renderElev(); renderLegend(); });

  /* ——— quiz (pianta di studio) ——— */
  let quiz = null;
  const quizPool = () => IT.filter(it => it.g && it.g[st.layer] && V.present(it, 2026));
  function quizNext() {
    if (!quiz) return;
    if (quiz.n >= 10) { $('#qtxt').innerHTML = `<b>Fatto: ${quiz.ok} su 10.</b>`; $('#qskip').style.display = 'none'; return; }
    const pool = quizPool().filter(it => !quiz.done.has(it.id)); if (!pool.length) { quiz.n = 10; return quizNext(); }
    quiz.cur = pool[Math.floor(Math.random() * pool.length)]; quiz.done.add(quiz.cur.id); quiz.n++;
    $('#qtxt').innerHTML = `Domanda ${quiz.n}/10 · trova: <b>${esc(quiz.cur.n)}</b>`; $('#qsc').textContent = `${quiz.ok} giuste`;
  }
  function quizStart() {
    if (quiz) return quizEnd();
    quiz = { n: 0, ok: 0, done: new Set(), lab: st.labels, year: Clock.year };
    st.labels = false; $('#c-lab').checked = false; plan.setOpt('labels', false); closeCard(); st.sel = null; plan.select(null);
    Clock.set(2026, { jump: true }); $('#qbar').classList.add('on'); $('#sc-plan').classList.add('quizzing'); $('#qskip').style.display = '';
    $('#quiz').textContent = 'Quiz in corso'; quizNext();
  }
  function quizEnd() {
    if (!quiz) return; st.labels = quiz.lab; $('#c-lab').checked = st.labels; plan.setOpt('labels', st.labels);
    const y = quiz.year; quiz = null; $('#qbar').classList.remove('on'); $('#sc-plan').classList.remove('quizzing'); $('#quiz').textContent = 'Quiz'; plan.clearFlash(); Clock.set(y, { jump: true });
  }
  function flashNode(id, ok) {
    const root = isPlanLayer(st.layer) ? plan.el : elsvg;
    const n = root.querySelector(`[data-id="${CSS.escape(id)}"]`); if (!n) return;
    n.querySelectorAll('.hs,circle,rect,path').forEach(e => { e.style.stroke = ok ? '#4fb37a' : '#e0584c'; e.style.strokeWidth = '.9'; });
  }
  function quizAnswer(id) {
    if (!quiz || !quiz.cur) return; const ok = id === quiz.cur.id; if (ok) quiz.ok++; else flashNode(id, false); flashNode(quiz.cur.id, true);
    $('#qtxt').innerHTML = (ok ? '<b>Giusto!</b> ' : '<b>No:</b> era evidenziato in verde. ') + esc(quiz.cur.n);
    const c = quiz.cur; quiz.cur = null; openCard(V.cardItem(c.id, mediaApi));
    setTimeout(() => { plan.clearFlash(); if (!isPlanLayer(st.layer)) renderElev(); quizNext(); }, 1500);
  }
  $('#quiz').addEventListener('click', quizStart); $('#qend').addEventListener('click', quizEnd);
  $('#qskip').addEventListener('click', () => { if (quiz && quiz.cur) { const c = quiz.cur; quiz.cur = null; flashNode(c.id, true); setTimeout(() => { plan.clearFlash(); if (!isPlanLayer(st.layer)) renderElev(); quizNext(); }, 900); } });

  /* ——— scheda: azioni ——— */
  cardIn.addEventListener('click', e => {
    const s2 = e.target.closest('[data-sel]'); if (s2) { go(s2.dataset.sel); return; }
    const y = e.target.closest('[data-year]'); if (y) { Clock.pause(); Clock.set(+y.dataset.year, { jump: true }); return; }
    const v = e.target.closest('button[data-view]'); if (v) { go(v.dataset.view, { view: true }); return; }
    const p = e.target.closest('[data-onplan]'); if (p) { const id = p.dataset.onplan; go(id, { onplan: true }); return; }
    const c = e.target.closest('[data-credit]'); if (c) { e.preventDefault(); openHelp('crediti', c.dataset.credit); }
  });
  $('#card-x').addEventListener('click', closeCard);
  document.addEventListener('click', e => { const c = e.target.closest('[data-credit]'); if (c && !cardIn.contains(c)) { e.preventDefault(); openHelp('crediti', c.dataset.credit); } });

  /* ——— barra del tempo ——— */
  const ERAS = [[800, 829, 'Prima', '#3a404c'], [829, 1063, 'Primi edifici', '#8a5a43'], [1063, 1204, 'Basilica bizantina', '#b07a1f'], [1204, 1400, 'Dal bottino al gotico', '#c2502b'], [1400, 1617, 'Rinascimento', '#2c5aa6'], [1617, 1797, 'Repubblica', '#7b4fa3'], [1797, 2026, 'Età moderna', '#6f6a60']];
  function buildTime() {
    const span = Clock.MAX - Clock.MIN;
    $('#bands').innerHTML = ERAS.map(([a, b, n, c]) => `<div data-n="${n}" style="width:${((b - a) / span * 100).toFixed(3)}%;background:${c}"></div>`).join('') + '<div class="dim" id="dim"></div><div class="fill" id="fill"></div>';
    $('#ticks').innerHTML = Clock.events.map(e => `<i data-y="${e[0]}" style="left:${((e[0] - Clock.MIN) / span * 100).toFixed(2)}%"></i>`).join('');
    $('#evl') || 0;
  }
  const PLAY = '<svg viewBox="0 0 10 10" width="13" height="13" aria-hidden="true"><path d="M2 1 L9 5 L2 9 Z" fill="currentColor"/></svg><span class="bl">Riproduci</span>';
  const PAUSE = '<svg viewBox="0 0 10 10" width="13" height="13" aria-hidden="true"><path d="M2 1 H4 V9 H2 Z M6 1 H8 V9 H6 Z" fill="currentColor"/></svg><span class="bl">Pausa</span>';
  V.on('play', on => { $('#play').innerHTML = on ? PAUSE : PLAY; $('#play').setAttribute('aria-label', on ? 'Pausa' : 'Riproduci'); });
  let raf = 0, pendingOpts = null;
  V.on('year', (y, o) => { pendingOpts = Object.assign(pendingOpts || {}, o); if (!raf) raf = requestAnimationFrame(() => { raf = 0; const op = pendingOpts; pendingOpts = null; onYear(Clock.year, op); }); });
  function onYear(y, o) {
    o = o || {};
    $('#rng').value = y; $('#yr').textContent = y;
    const pct = ((y - Clock.MIN) / (Clock.MAX - Clock.MIN)) * 100;
    $('#fill').style.width = pct + '%'; $('#dim').style.width = (100 - pct) + '%';
    const e = Clock.eventAt(y);
    const evt = $('#evt');
    evt.innerHTML = e ? `<b>${y}</b>${e[0] === y ? '' : `<span class="since">dal ${e[0]}</span>`}— ${esc(e[1])}` : '<b>Prima dell’828</b> — nessuna chiesa di San Marco.';
    if (o.event) { evt.classList.remove('flash'); void evt.offsetWidth; evt.classList.add('flash'); }
    $$('#ticks i').forEach(t => t.classList.toggle('cur', !!e && +t.dataset.y === e[0]));
    // pianta (grande e mini)
    plan.setYear(y); mini.setYear(y);
    if (st.view === 'plan' && !isPlanLayer(st.layer)) renderElev();
    if (st.view === 'exterior') { applyEpoch(epochFor(y), y); refreshExteriorState(y); if (st.epochTitleFor !== epochFor(y).id) { st.epochTitleFor = epochFor(y).id; renderChrome(); } }
  }
  $('#rng').addEventListener('input', e => { Clock.pause(); Clock.set(+e.target.value, { jump: true }); });
  $('#play').addEventListener('click', () => Clock.toggle());
  $('#prev').addEventListener('click', () => { Clock.pause(); Clock.step(-1); });
  $('#next').addEventListener('click', () => { Clock.pause(); Clock.step(1); });
  $('#now').addEventListener('click', () => { Clock.pause(); Clock.set(2026, { jump: true }); });
  $('#speed').addEventListener('click', e => { const sp = [1, 2, 4, 8], i = (sp.indexOf(Clock.speed) + 1) % sp.length; Clock.speed = sp[i]; e.target.textContent = '×' + sp[i]; });
  $('#ticks').parentElement.addEventListener('dblclick', () => { });
  /* clic sui tick: vai all'evento */
  $('#trackw').addEventListener('click', e => { const t = e.target.closest('#ticks i'); if (t) { Clock.pause(); Clock.set(+t.dataset.y, { jump: true }); } });

  /* ——— vedute da vicino: elenco di tutte le scene ——— */
  function visit(key) {
    closeSheets(); closeCard();
    openScene(key, { fade: st.view !== 'plan', from: st.view === 'plan' ? 'hub' : (st.from || 'exterior'), card: false });
  }
  function scenesHTML() {
    return M.sceneGroups.map(g => `<h3 class="ft-h">${esc(g.n)} <small>${g.ids.length}</small></h3><div class="ft-grid">` + g.ids.map(k => {
      const sc = M.scenes[k], im = M.images[sc.image];
      return `<button class="ft" data-sc="${esc(k)}" title="${esc(sc.title)}"><img src="${esc(imgUrl({ src: im.thumb }))}" alt="" width="${im.w}" height="${im.h}" loading="lazy" decoding="async"><span class="ft-t">${esc(sc.title)}</span><small>${esc(sc.sub || '')}</small></button>`;
    }).join('') + '</div>').join('');
  }
  function openScenes() {
    const l = $('#sc-list'); if (!l.firstChild) l.innerHTML = scenesHTML();
    $('#sheet-scene').hidden = false; $('#sheet-scene .sheet-in').scrollTop = 0;
  }
  $('#sc-list').addEventListener('click', e => { const b = e.target.closest('[data-sc]'); if (b) visit(b.dataset.sc); });
  $('#b-vedute').addEventListener('click', openScenes);

  /* ——— pannelli ——— */
  function closeSheets() { $$('.sheet').forEach(s => (s.hidden = true)); }
  function openIndex() { $('#sheet-index').hidden = false; }
  function creditsHTML() {
    const t = im => `${im.kind} · ${im.author} · ${im.date}`;
    return `<p class="lead">Tutte le ${Object.keys(M.images).length} immagini usate sono di pubblico dominio o CC0, scaricate da Wikimedia Commons e dall’Internet Archive, più due fotografie originali dell’autore del sito (CC0). La licenza indicata è quella riportata dalla pagina d’origine di ogni immagine. Le tavole dell’Ongania non hanno didascalia: i soggetti li abbiamo identificati noi.</p>` + Object.values(M.images).map(im => `<div class="cred" id="cr-${im.id}"><img src="${imgUrl({ src: im.thumb })}" alt="" loading="lazy" decoding="async"><div><b>${esc(im.title)}</b><small>${esc(t(im))}</small><small>${esc(im.lic)}</small>${im.note ? `<small>${esc(im.note)}</small>` : ''}<a href="${esc(im.source)}" target="_blank" rel="noopener">${im.via === 'Internet Archive' ? 'Tavola sull’Internet Archive' : im.via === 'Foto originale' ? 'File nel repository' : 'Pagina del file su Wikimedia Commons'}</a></div></div>`).join('');
  }
  function openHelp(tab, focusId) {
    $('#sheet-help').hidden = false; helpTab(tab || 'howto');
    if (focusId) { const el = $('#cr-' + focusId); if (el) { el.scrollIntoView({ block: 'center' }); el.style.background = 'color-mix(in srgb, var(--acc) 14%, transparent)'; } }
  }
  function helpTab(t) { $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t)); $$('.tabp').forEach(p => (p.hidden = p.id !== 'tab-' + t)); }
  $('#sheet-help').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) helpTab(b.dataset.tab); });
  document.addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target.classList.contains('sheet')) closeSheets(); });
  $('#b-index').addEventListener('click', openIndex); $('#b-help').addEventListener('click', () => openHelp('howto'));
  $('#b-foto').addEventListener('click', () => V.Gallery.openFoto());

  /* ——— modi in alto ——— */
  $$('.modes button').forEach(b => b.addEventListener('click', () => {
    if (st.busy) return; const m = b.dataset.mode; if (m === st.mode && !(m === 'esterno' && st.view !== 'exterior') && !(m !== 'esterno' && st.view !== 'plan')) return;
    closeCard();
    if (m === 'esterno') { setMode('esterno'); toExterior(); }
    else { const r = stage.getBoundingClientRect(); const run = () => { toPlan(m, m === 'interno' ? 'v' : (isPlanLayer(st.layer) || st.layer.startsWith('f') ? st.layer : 'v')); }; if (st.view === 'scene') iris(r.width / 2, r.height / 2, run); else run(); }
  }));

  /* ——— tastiera ——— */
  document.addEventListener('keydown', e => {
    if (e.target.matches('input,textarea,select')) return;
    if (e.key === 'Escape') { if ($$('.sheet').some(x => !x.hidden)) closeSheets(); else if (card.classList.contains('on')) closeCard(); else if (st.view === 'scene' && !st.busy) { if (st.pin) { clearPin(); vw.reset(true, 600); } else if (st.from === 'exterior') toExterior(); else { const r = stage.getBoundingClientRect(); iris(r.width / 2, r.height / 2, () => toPlan('interno', 'v')); } } }
    else if (st.view === 'scene') return;
    else if (e.key === ' ' && !e.target.closest('button,[role=button],a')) { e.preventDefault(); Clock.toggle(); }
    else if (e.key === '[') { Clock.pause(); Clock.step(-1); } else if (e.key === ']') { Clock.pause(); Clock.step(1); }
  });

  /* ——— avvio ——— */
  V.buildIndex($('#idx'), id => go(id));
  V.buildSearch($('#q'), $('#qlist'), id => go(id));
  V.buildSources && 0;
  $('#tab-howto').innerHTML = V.cardIntro().replace(/data-sel/g, 'data-sel') + '';
  { const f = $('#tab-fonti'); V.buildSources(f, ''); f.querySelector('h2').remove(); }
  $('#tab-crediti').innerHTML = creditsHTML();
  $('#tab-cron').innerHTML = `<ol class="ev">${Clock.events.map(e => `<li><button data-y="${e[0]}"><b>${e[0]}</b><span>${esc(e[1])}</span></button></li>`).join('')}</ol>`;
  $('#tab-cron').addEventListener('click', e => { const b = e.target.closest('[data-y]'); if (b) { closeSheets(); Clock.pause(); Clock.set(+b.dataset.y, { jump: true }); } });
  $('#tab-howto').addEventListener('click', e => { const b = e.target.closest('[data-sel]'); if (b) go(b.dataset.sel); });
  buildTime(); renderLayers(); addCamBadges();
  mini.setLayer('v'); $('#c-ghost').checked = true;
  V.emit('play', false);
  setMode('esterno'); setView('exterior');
  Clock.set(2026, { force: true });
  applyEpoch(epochFor(2026), 2026, true);
  renderChrome();
  const h0 = location.hash.slice(1); if (BY[h0]) go(h0);
  V.Gallery.init({
    onItem(id) { closeSheets(); go(id); },
    onScene: visit,
    onEpoch(epId) {
      closeSheets(); closeCard();
      const ep = M.exterior.find(e => e.id === epId); if (!ep) return;
      Clock.pause(); Clock.set(ep.from, { jump: true });
      if (st.view === 'exterior') { st.epoch = null; applyEpoch(ep, ep.from, true); } else toExterior();
    },
    onCredit(id) { closeSheets(); openHelp('crediti', id); }
  });
  window.Atlas = { st, go, select, openScene, Clock, vw, plan, toExterior, closeSheets, openHelp };
})();
