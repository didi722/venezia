/* Venezia · pianta del Palazzo Ducale
   Stessa interfaccia di plan.js (V.Plan), ma per un edificio a più piani: ogni piano è una tavola di Francesco Zanotto
   (1841) ridisegnata in vettoriale, usata come fondo e ritagliata per fasi costruttive; sopra stanno le sale cliccabili.
   Coordinate in metri sul piano della tavola: X da nord (sinistra) a sud (destra), Y da est (alto, rio di Palazzo) a ovest (basso, Piazzetta).
   La geometria (dove stanno le tavole, le fasi, i viewBox) viene da PLACE.plan.geo. */
(function () {
  'use strict';
  const V = window.Venezia, S = () => V.data;
  let uidN = 0;

  const rectsOf = g => g.r ? (Array.isArray(g.r[0]) ? g.r : [g.r]) : [];
  const areaOf = r => r[2] * r[3];
  const bigRect = g => rectsOf(g).slice().sort((a, b) => areaOf(b) - areaOf(a))[0];

  V.Plan = function (svg) {
    const D = S(), IT = D.it, BY = V.byId, G = window.PLACE.plan.geo, uid = 'pp' + (++uidN);
    const st = { layer: window.PLACE.plan.hub, year: 2026, ghost: true, labels: true, color: true, sel: null };
    const reg = [];                 // elementi dipendenti dal tempo: { el, fn(year, el) }
    const layers = {};              // gruppi per livello
    const onYear = (el, fn) => reg.push({ el, fn });
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    const defs = V.svg('defs', {}, svg);

    function group(name) { const g = V.svg('g', { class: 'layer layer-' + name }, svg); layers[name] = g; return g; }
    const lerp = (a, b, t) => a + (b - a) * t;
    const clamp01 = V.clamp;

    /* ——— fasi costruttive: ogni regione è un ritaglio della stessa tavola ——— */
    const full = [-20, -20, 170, 130];
    const holes = G.phases.map(p => `M${p.rect[0]} ${p.rect[1]}h${p.rect[2]}v${p.rect[3]}h${-p.rect[2]}Z`).join('');
    const clipPhase = G.phases.map((p, i) => {
      const c = V.svg('clipPath', { id: `${uid}-c${i}` }, defs);
      V.svg('rect', { x: p.rect[0], y: p.rect[1], width: p.rect[2], height: p.rect[3] }, c);
    });
    const clipRest = V.svg('clipPath', { id: `${uid}-cr` }, defs);
    V.svg('path', { 'clip-rule': 'evenodd', d: `M${full[0]} ${full[1]}h${full[2]}v${full[3]}h${-full[2]}Z${holes}` }, clipRest);
    const phaseOp = (p, y) => y < p.from ? (st.ghost && y >= G.known ? .09 : 0) : y >= p.full ? 1 : .22 + .78 * (y - p.from) / (p.full - p.from);
    const restOp = y => y < G.known ? 0 : y < G.rest.t0 ? G.rest.base : G.rest.base + (1 - G.rest.base) * clamp01((y - G.rest.t0) / (G.rest.full - G.rest.t0), 0, 1);

    /* ——— contesto comune ai piani ——— */
    function context(g, floor) {
      const c = V.svg('g', { class: 'p-ctx' }, g);
      for (const r of G.context.areas) {
        V.svg('rect', { class: 'ctx', x: r.rect[0], y: r.rect[1], width: r.rect[2], height: r.rect[3], rx: r.rx || 0 }, c);
        const t = V.svg('text', { class: 'cl', transform: `translate(${r.at[0]} ${r.at[1]})${r.rot ? ` rotate(${r.rot})` : ''}` }, c);
        t.textContent = r.t;
      }
      return c;
    }
    function scaleAndNorth(g) {
      const nrt = V.svg('g', { transform: `translate(${G.compass[0]} ${G.compass[1]})` }, g);
      V.svg('path', { d: 'M3.4 0 H-3.4 M-3.4 0 l1.6 -1 M-3.4 0 l1.6 1', style: 'stroke:var(--ink);stroke-width:.32;fill:none' }, nrt);
      const nt = V.svg('text', { class: 'cl', x: -5, y: .75, style: 'font-style:normal;font-weight:700;fill:var(--ink);font-size:2.3px' }, nrt); nt.textContent = 'N';
      const scl = V.svg('g', { transform: `translate(${G.scalebar[0]} ${G.scalebar[1]})` }, g);
      V.svg('path', { d: 'M0 0 H10 M0 -.6 V.6 M5 -.4 V.4 M10 -.6 V.6', style: 'stroke:var(--ink);stroke-width:.25;fill:none' }, scl);
      V.svg('text', { class: 'cl', x: 5, y: 2.5, style: 'font-size:1.8px' }, scl).textContent = '10 m';
    }

    /* ——— etichetta di una sala: al centro del rettangolo più grande, ruotata se alta e stretta ——— */
    function labelFor(it, g, parent) {
      const r = bigRect(g); if (!r) return null;
      const text = it.lb || it.n, n = text.length;
      const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2;
      const rot = r[3] > r[2] * 1.35;
      const along = (rot ? r[3] : r[2]) * .92, across = (rot ? r[2] : r[3]) * .9;
      const fs = Math.min(2.5, along / (n * .56), across / 1.25);
      if (fs < .95) return null;
      const t = V.svg('text', { class: 'lb' + (fs < 1.5 ? ' s' : ''), style: `font-size:${fs.toFixed(2)}px`, transform: `translate(${cx.toFixed(2)} ${cy.toFixed(2)})${rot ? ' rotate(-90)' : ''}` }, parent);
      t.textContent = text;
      return t;
    }

    /* ——— un piano ——— */
    function floor(key) {
      const F = G.floors[key], g = group(key);
      const base = V.svg('g', { class: 'p-base' }, g);
      context(base, key);
      // tavola di Zanotto: una copia per regione, ritagliata
      const imgs = V.svg('g', { class: 'p-img', style: 'pointer-events:none' }, base);
      const mk = (clip, fn) => {
        const im = V.svg('image', { href: G.dir + F.img, x: F.box[0], y: F.box[1], width: F.box[2], height: F.box[3], preserveAspectRatio: 'none', 'clip-path': `url(#${clip})`, style: 'transition:opacity .4s' }, imgs);
        onYear(im, y => { im.style.opacity = fn(y); });
      };
      G.phases.forEach((p, i) => mk(`${uid}-c${i}`, y => phaseOp(p, y)));
      mk(`${uid}-cr`, restOp);
      scaleAndNorth(base);
      // messaggi
      const msg = V.svg('g', { class: 'p-msg' }, base);
      G.msg.forEach((t, i) => V.svg('text', { class: 'msg', x: G.msgAt[0], y: G.msgAt[1] + i * 3.4 }, msg).textContent = t);
      onYear(msg, y => { msg.style.opacity = y < G.known ? 1 : 0; });
      // etichetta dell'ala orientale prima degli incendi
      const old = V.svg('text', { class: 'lb s', transform: `translate(${G.rest.label[0]} ${G.rest.label[1]})`, style: 'font-style:italic' }, base);
      old.textContent = G.rest.text;
      onYear(old, y => { old.style.opacity = st.labels && y >= G.known && y < G.rest.t0 ? .85 : 0; });

      // sale
      const lab = V.svg('g', { class: 'labels' }, g);
      const rooms = IT.filter(it => it.g && it.g[key]).sort((a, b) => areaOf(bigRect(b.g[key])) - areaOf(bigRect(a.g[key])));
      for (const it of rooms) {
        const gm = it.g[key];
        const grp = V.svg('g', { class: 'hot room', 'data-id': it.id }, g);
        const ghost = V.svg('g', { class: 'ghost' }, grp), solid = V.svg('g', { class: 'solid' }, grp);
        const els = [];
        for (const r of rectsOf(gm)) {
          V.svg('rect', { class: 'hs', x: r[0], y: r[1], width: r[2], height: r[3] }, ghost);
          els.push(V.svg('rect', { class: 'hs', x: r[0], y: r[1], width: r[2], height: r[3] }, solid));
        }
        onYear(grp, y => {
          const pres = V.present(it, y), p = V.phase(it, y);
          solid.style.opacity = pres ? 1 : 0;
          ghost.style.opacity = !pres && st.ghost && y >= G.known && !(it.e && y >= it.e) ? 1 : 0;
          grp.style.pointerEvents = pres ? '' : 'none';
          const col = p && D.per[p[1]] ? D.per[p[1]].c : null;
          for (const e of els) { e.style.fill = st.color && col ? col : 'var(--acc)'; e.style.fillOpacity = st.color && col ? .5 : .16; }
          grp.classList.toggle('nw', V.isNew(it, y));
          grp.classList.toggle('sel', st.sel === it.id);
        });
        const t = labelFor(it, gm, lab);
        if (t) onYear(t, y => { t.style.opacity = st.labels && V.present(it, y) ? 1 : 0; });
      }
      return g;
    }

    /* ——— prigioni e Ponte dei Sospiri (livello a parte) ——— */
    function prisons() {
      const g = group('pr'), P = G.pr;
      V.svg('rect', { class: 'ctx', x: P.water[0], y: P.water[1], width: P.water[2], height: P.water[3], style: 'fill:#142133' }, g);
      V.svg('text', { class: 'cl', transform: `translate(${P.water[0] + P.water[2] / 2} ${P.water[1] + P.water[3] / 2 + .7})`, style: 'fill:#6f8fb4' }, g).textContent = 'Rio di Palazzo';
      for (const a of P.areas) {
        V.svg('rect', { class: 'ctx', x: a.rect[0], y: a.rect[1], width: a.rect[2], height: a.rect[3] }, g);
        V.svg('text', { class: 'cl', transform: `translate(${a.at[0]} ${a.at[1]})`, style: 'font-size:2px' }, g).textContent = a.t;
      }
      scaleAndNorth(g);
      const lab = V.svg('g', { class: 'labels' }, g);
      for (const it of IT.filter(i => i.g && i.g.pr)) {
        const gm = it.g.pr, grp = V.svg('g', { class: 'hot room', 'data-id': it.id }, g);
        const ghost = V.svg('g', { class: 'ghost' }, grp), solid = V.svg('g', { class: 'solid' }, grp), els = [];
        for (const r of rectsOf(gm)) { V.svg('rect', { class: 'hs', x: r[0], y: r[1], width: r[2], height: r[3] }, ghost); els.push(V.svg('rect', { class: 'hs', x: r[0], y: r[1], width: r[2], height: r[3] }, solid)); }
        onYear(grp, y => {
          const pres = V.present(it, y), p = V.phase(it, y);
          solid.style.opacity = pres ? 1 : 0; ghost.style.opacity = !pres && st.ghost && y >= G.known && !(it.e && y >= it.e) ? 1 : 0;
          grp.style.pointerEvents = pres ? '' : 'none';
          const col = p && D.per[p[1]] ? D.per[p[1]].c : null;
          for (const e of els) { e.style.fill = st.color && col ? col : 'var(--acc)'; e.style.fillOpacity = st.color && col ? .5 : .16; }
          grp.classList.toggle('nw', V.isNew(it, y)); grp.classList.toggle('sel', st.sel === it.id);
        });
        const r = bigRect(gm);
        const t = V.svg('text', { class: 'lb', style: `font-size:${(it.id === 'ponte-sospiri' ? 1.5 : 2.2)}px`, transform: `translate(${(r[0] + r[2] / 2).toFixed(2)} ${(r[1] + r[3] / 2).toFixed(2)})${it.id === 'ponte-sospiri' ? ' rotate(-90)' : ''}` }, lab);
        t.textContent = it.lb || it.n;
        onYear(t, y => { t.style.opacity = st.labels && V.present(it, y) ? 1 : 0; });
      }
      return g;
    }

    for (const k of G.order) if (k === 'pr') prisons(); else floor(k);

    function refresh() { for (const r of reg) r.fn(st.year, r.el); }
    function showLayer() {
      for (const k in layers) layers[k].style.display = k === st.layer ? '' : 'none';
      svg.setAttribute('viewBox', st.layer === 'pr' ? G.vbPr : G.vb);
      refresh();
    }
    const api = {
      el: svg, state: st,
      setLayer(l) { st.layer = l; showLayer(); },
      setYear(y) { st.year = Math.round(y); refresh(); },
      setOpt(k, v) { st[k] = v; refresh(); },
      select(id) { st.sel = id; refresh(); },
      node(id) { return svg.querySelector(`.layer-${st.layer} [data-id="${CSS.escape(id)}"]`); },
      bbox(id) { const n = this.node(id); return n ? n.getBBox() : null; },
      flash(id, ok) { const n = this.node(id); if (!n) return; n.querySelectorAll('.hs,rect').forEach(e => { e.style.stroke = ok ? '#4fb37a' : '#e0584c'; e.style.strokeWidth = '.9'; }); },
      clearFlash() { svg.querySelectorAll('.hot .hs,.hot rect').forEach(e => { e.style.stroke = ''; e.style.strokeWidth = ''; }); }
    };
    showLayer();
    return api;
  };
})();
