/* Venezia · pianta
   Disegno SVG "a modo retained": gli elementi si costruiscono una volta sola e ad ogni
   cambio d'anno se ne aggiornano soltanto gli attributi. Così la barra del tempo scorre
   in modo continuo: i muri si disegnano, i mosaici cambiano colore, le cappelle sbocciano.
   Coordinate in metri (schema ricostruttivo): X da nord (sinistra) a sud, Y da est (alto) a ovest. */
(function () {
  'use strict';
  const V = window.Venezia, S = () => V.data;

  const CROSS = [[21, 23.5], [21, 43], [40.5, 23.5], [40.5, 43]];
  const OUTP = [[25.1, 62.5, 2.4, 3], [21, 62.5, 2, 3], [40.5, 62.5, 2.4, 3], [45, 62.5, 2, 3], [25.1, 8, 2.4, 3.5], [40.5, 8, 2.4, 3.5], [9.5, 27.6, 2.5, 2.4], [9.5, 43, 2.5, 2.4], [56, 27.6, 2.5, 2.4], [56, 43, 2.5, 2.4]];
  const PORCH = [[9.5, 12.25], [18.25, 20], [27, 28.7], [39.3, 41], [48, 49.75], [55.75, 58.5]];
  const COLS = []; for (const x of [27.5, 40.5]) for (const y of [52.5, 56, 59.5, 13.5, 17, 20.5]) COLS.push([x, y]);
  for (const y of [30, 43]) for (const x of [13.6, 16.4, 19.2, 48.8, 51.6, 54.4]) COLS.push([x, y]);

  /* etichette: [x, y, rotazione, corpo, testo] */
  const LBL = {
    v: { pentecoste: [34, 56, 0, 1.9, 'Pentecoste'], ascensione: [34, 36.5, 0, 1.9, 'Ascensione'], emmanuele: [34, 17.5, 0, 1.8, 'Emmanuele'], sgiovanni: [15.25, 36.5, 0, 1.5, 'S. Giovanni'], sleonardo: [52.75, 36.5, 0, 1.5, 'S. Leonardo'], 'arco-est': [34, 26.75, 0, 1.4, 'Infanzia'], 'arco-ovest': [34, 46.25, 0, 1.4, 'Passione'], 'arco-nord': [24.25, 36.5, -90, 1.4, 'Volta nord'], 'arco-sud': [43.75, 36.5, 90, 1.4, 'Volta sud'], 'volta-ingresso': [34, 64, 0, 1.25, 'Apocalisse · Giudizio'], 'abside-pant': [34, 5.3, 0, 1.25, 'Pantocratore'], sanpietro: [24.25, 15.5, -90, 1.4, 'Cappella di S. Pietro'], sanclemente: [43.75, 15.5, 90, 1.4, 'Cappella di S. Clemente'], mascoli: [17, 19.1, 0, 1.25, 'Mascoli'], isidoro: [11.25, 16.3, -90, 1.3, 'S. Isidoro'], sacrestia: [17, 9.5, 0, 1.25, 'Sacrestia'], 'navata-nord': [24.25, 57.5, -90, 1.4, 'Navata sinistra'], 'navata-sud': [43.75, 57.5, 90, 1.4, 'Navata destra'], inventio: [52.75, 47, 0, 1.2, 'Inventio'], 'albero-jesse': [10.1, 36.5, -90, 1.05, 'Albero di Jesse'], 'atrio-genesi': [44.5, 70.25, 0, 1.3, 'Genesi'], 'atrio-noe1': [39.8, 70.25, -90, 1.05, 'Diluvio'], 'atrio-portale': [34, 70.25, 0, 1.25, 'Portale'], 'atrio-noe2': [28.25, 70.25, -90, 1.05, 'Babele'], 'atrio-abramo': [23.5, 70.25, 0, 1.3, 'Abramo'], 'atrio-giuseppe1': [15.25, 70.25, 0, 1.15, 'Giuseppe I'], 'atrio-giuseppe2': [15.25, 64.3, 0, 1.15, 'Giuseppe II'], 'atrio-giuseppe3': [15.25, 59, 0, 1.15, 'Giuseppe III'], 'atrio-mose': [15.25, 53.7, 0, 1.2, 'Mosè'], zen: [52.75, 71.2, 0, 1.4, 'Cappella Zen'], 'batt-anti': [52.75, 64, 0, 1.2, 'Antibattistero'], 'batt-fonte': [52.75, 58.5, 0, 1.2, 'Fonte'], 'batt-altare': [52.75, 53.5, 0, 1.2, 'Altare'] },
    t: { 'sp-navata': [34, 57.3, 0, 1.8, 'Navata'], 'sp-crocera': [34, 36.5, 0, 1.8, 'Crociera'], 'sp-presb': [34, 18.6, 0, 1.6, 'Presbiterio'], 'sp-trans-n': [15.25, 36.5, -90, 1.7, 'Transetto nord'], 'sp-trans-s': [52.75, 36.5, 90, 1.7, 'Transetto sud'], 'sp-atrio': [23.5, 72.5, 0, 1.5, 'Atrio'], sanpietro: [24.25, 15.5, -90, 1.3, 'S. Pietro'], sanclemente: [43.75, 15.5, 90, 1.3, 'S. Clemente'], mascoli: [17, 19.1, 0, 1.2, 'Mascoli'], isidoro: [11.25, 16.3, -90, 1.25, 'S. Isidoro'], sacrestia: [17, 9.5, 0, 1.2, 'Sacrestia'], zen: [52.75, 70.4, 0, 1.35, 'Cappella Zen'], 'batt-anti': [52.75, 64.2, 0, 1.2, 'Battistero'], tesoro: [62.75, 44, 90, 1.35, 'Tesoro'], santeodoro: [7.75, 0.25, 0, 1.1, 'S. Teodoro'], cripta: [34, 10.3, 0, 1.05, 'cripta (sotto)'] }
  };

  function shapeEls(g, parent, cls) {
    const out = [];
    const mk = (tag, a) => { a.class = cls || 'hs'; const e = V.svg(tag, a, parent); out.push(e); return e; };
    if (g.c) mk('circle', { cx: g.c[0], cy: g.c[1], r: g.c[2] });
    if (g.r) for (const r of (Array.isArray(g.r[0]) ? g.r : [g.r])) mk('rect', { x: r[0], y: r[1], width: r[2], height: r[3] });
    if (g.p) mk('path', { d: g.p });
    return out;
  }
  const area = g => g.r ? (Array.isArray(g.r[0]) ? g.r.reduce((a, r) => a + r[2] * r[3], 0) : g.r[2] * g.r[3]) : g.c ? 3.14 * g.c[2] * g.c[2] : 0;

  V.Plan = function (svg, opts) {
    const D = S(), IT = D.it, BY = V.byId;
    const st = { layer: 'v', year: 2026, ghost: true, labels: true, color: true, sel: null };
    const reg = [];            // elementi dipendenti dal tempo: { el, fn(year, el) }
    const layers = {};         // gruppi per livello
    const onYear = (el, fn) => reg.push({ el, fn });
    svg.setAttribute('viewBox', '-3 -4 86 107');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    /* —— sfondo comune (contesto urbano, scala, nord) —— */
    const base = V.svg('g', { class: 'p-base' }, svg);
    const ctxR = V.svg('rect', { class: 'ctx', x: 67.6, y: 25, width: 15.4, height: 78 }, base);
    const pd = V.svg('text', { class: 'cl', transform: 'translate(75.3 64) rotate(90)' }, base);
    onYear(pd, y => { pd.textContent = y >= 1340 ? 'Palazzo Ducale' : 'Castrum ducale'; });
    V.svg('text', { class: 'cl', x: 34, y: 85.8 }, base).textContent = 'Piazza San Marco';
    V.svg('text', { class: 'cl', transform: 'translate(63.8 70) rotate(90)' }, base).textContent = 'Piazzetta';
    V.svg('text', { class: 'cl', transform: 'translate(1.7 66) rotate(-90)' }, base).textContent = 'Piazzetta dei Leoncini';
    const camp = BY.campanile;
    const cg = V.svg('g', { class: 'p-camp' }, base);
    V.svg('rect', { class: 'ctx', x: 56, y: 88, width: 12, height: 12, style: 'stroke:var(--mute);stroke-width:.2' }, cg);
    V.svg('text', { class: 'cl', x: 62, y: 94.7, style: 'font-size:1.6px' }, cg).textContent = 'campanile';
    onYear(cg, y => { cg.style.opacity = V.present(camp, y) ? 1 : 0; cg.style.display = st.layer === 'x' ? 'none' : ''; });
    const nrt = V.svg('g', { transform: 'translate(76 -1)' }, base);
    V.svg('path', { d: 'M3 0 H-3 M-3 0 l1.4 -.9 M-3 0 l1.4 .9', style: 'stroke:var(--ink);stroke-width:.3;fill:none' }, nrt);
    const nt = V.svg('text', { class: 'cl', x: -4.3, y: .7, style: 'font-style:normal;font-weight:700;fill:var(--ink)' }, nrt); nt.textContent = 'N';
    const scl = V.svg('g', { transform: 'translate(-1 99.6)' }, base);
    V.svg('path', { d: 'M0 0 H10 M0 -.6 V.6 M5 -.4 V.4 M10 -.6 V.6', style: 'stroke:var(--ink);stroke-width:.25;fill:none' }, scl);
    V.svg('text', { class: 'cl', x: 5, y: 2.4, style: 'font-size:1.7px' }, scl).textContent = '10 m';

    /* —— messaggi prima della fondazione —— */
    const msgs = [
      [800, 829, ['Qui non c’è ancora nessuna chiesa di San Marco.', 'La storia comincia nell’828.']],
      [829, 832, ['Il corpo di san Marco è custodito nel castrum ducale:', 'la chiesa sorgerà tra il castrum e San Teodoro, a nord.']]
    ];
    for (const [a, b, t] of msgs) {
      const g = V.svg('g', { class: 'p-msg' }, base);
      V.svg('text', { class: 'msg', x: 34, y: 40 }, g).textContent = t[0];
      V.svg('text', { class: 'msg', x: 34, y: 43 }, g).textContent = t[1];
      onYear(g, y => { g.style.opacity = y >= a && y < b ? 1 : 0; });
    }
    /* chiesa del IX secolo (ipotesi) */
    {
      const w = D.walls[0], g = V.svg('g', { class: 'p-9' }, base);
      V.svg('path', { class: 'g9', d: w.d }, g);
      V.svg('text', { class: 'lb', x: 34, y: 36.5 }, g).textContent = 'Chiesa del IX secolo';
      V.svg('text', { class: 'lb s', x: 34, y: 39 }, g).textContent = 'pianta a croce, cupole in legno (ricostruzione ipotetica)';
      onYear(g, y => { g.style.opacity = y >= 832 && y < 1063 ? 1 : 0; });
    }

    /* —— muri: si "disegnano" negli anni che seguono l'avvio del cantiere (1063 → 1094, consacrazione) —— */
    const wallG = V.svg('g', { class: 'p-walls' }, base);
    const futG = V.svg('g', { class: 'p-fut' }, base);
    const floorG = V.svg('g', { class: 'p-floor' }, base);
    base.insertBefore(floorG, wallG); base.insertBefore(futG, wallG);
    for (const w of D.walls) {
      if (w.k === 'ghost9') continue;
      const cls = w.k === 't' ? 'wt' : w.k === 'd' ? 'wd' : 'w';
      const grow = w.y === 1063 ? 31 : 14;
      let fl = null;
      if (w.fill) fl = V.svg('path', { class: 'fl', d: w.d }, floorG);
      const wp = V.svg('path', { class: cls, d: w.d, pathLength: 100 }, wallG);
      const fu = V.svg('path', { class: 'fut', d: w.d }, futG);
      onYear(wp, y => {
        const on = y >= w.y && (!w.e || y < w.e);
        const p = V.clamp((y - w.y) / grow, 0, 1);
        wp.style.display = on ? '' : 'none';
        if (cls === 'w') {
          wp.style.strokeDasharray = p < 1 ? `${(Math.max(p, .03) * 100).toFixed(1)} 100` : 'none';
          wp.classList.toggle('nwall', y < 2026 && y >= w.y && y < w.y + 25);
        }
        if (fl) fl.style.opacity = on ? Math.min(1, .15 + p) : 0;
        fu.style.opacity = st.ghost && y >= 829 && y < w.y ? 0.55 : 0;
      });
    }
    /* pilastri e colonne */
    const pil = V.svg('g', { class: 'pi' }, base);
    for (const [x, yy] of CROSS) for (const [dx, dy] of [[0, 0], [3.9, 0], [0, 3.9], [3.9, 3.9]]) V.svg('rect', { x: x + dx, y: yy + dy, width: 2.6, height: 2.6 }, pil);
    for (const r of OUTP) V.svg('rect', { x: r[0], y: r[1], width: r[2], height: r[3] }, pil);
    for (const [x, yy] of COLS) V.svg('circle', { cx: x, cy: yy, r: .38 }, pil);
    onYear(pil, y => { pil.style.opacity = y >= 1063 ? 1 : 0; });
    const por = V.svg('g', { class: 'pi' }, base);
    for (const [a, b] of PORCH) { V.svg('rect', { x: a, y: 74.25, width: b - a, height: 4.25 }, por); V.svg('circle', { cx: a + .45, cy: 78.9, r: .4 }, por); V.svg('circle', { cx: b - .45, cy: 78.9, r: .4 }, por); }
    onYear(por, y => { por.style.opacity = y >= 1231 ? 1 : 0; });
    /* aperture */
    for (const g of D.gaps) {
      const to = g[5] || 9999, from = Math.max(g[3], 1063);
      const r = g[4] === 'v'
        ? V.svg('rect', { class: 'gp', x: g[0] - 1, y: g[1] - g[2] / 2, width: 2, height: g[2] }, base)
        : V.svg('rect', { class: 'gp', x: g[0] - g[2] / 2, y: g[1] - 1, width: g[2], height: 2 }, base);
      onYear(r, y => { r.style.opacity = y >= from && y < to ? 1 : 0; });
    }

    /* —— livello volte (v) e livello a terra (t) e esterno (x) —— */
    function group(name) { const g = V.svg('g', { class: 'layer layer-' + name }, svg); layers[name] = g; return g; }

    // v: mosaici e volte
    {
      const gv = group('v'), lab = V.svg('g', { class: 'labels' }, gv);
      for (const it of IT) {
        const g = it.g && it.g.v; if (!g) continue;
        const grp = V.svg('g', { class: 'hot', 'data-id': it.id }, gv);
        const ghost = V.svg('g', { class: 'ghost' }, grp); shapeEls(g, ghost);
        const solid = V.svg('g', { class: 'solid' }, grp); const els = shapeEls(g, solid);
        onYear(grp, y => {
          const pres = V.present(it, y), p = V.phase(it, y);
          solid.style.opacity = pres ? 1 : 0;
          ghost.style.opacity = !pres && st.ghost && y >= 829 ? 1 : 0;
          grp.style.pointerEvents = pres ? '' : 'none';
          const col = p ? D.per[p[1]].c : null;
          for (const e of els) { e.style.fill = st.color && col ? col : 'var(--acc)'; e.style.fillOpacity = col ? .8 : .3; }
          grp.classList.toggle('nw', V.isNew(it, y));
          grp.classList.toggle('sel', st.sel === it.id);
        });
        const L = LBL.v[it.id];
        if (L) {
          const t = V.svg('text', { class: 'lb' + (L[3] < 1.5 ? ' s' : ''), style: `font-size:${L[3]}px`, transform: `translate(${L[0]} ${L[1]})${L[2] ? ` rotate(${L[2]})` : ''}` }, lab);
          t.textContent = L[4];
          onYear(t, y => { t.style.opacity = st.labels && V.present(it, y) ? 1 : 0; if (it.id === 'zen') t.textContent = y < 1504 ? 'Porta da Mar' : L[4]; });
        }
        if (it.id === 'atrio-portale') V.svg('circle', { cx: 34, cy: 70.25, r: 2, style: 'fill:none;stroke:var(--paper);stroke-width:.25;pointer-events:none' }, gv);
      }
    }
    // t: pianta a terra
    {
      const gt = group('t'), lab = V.svg('g', { class: 'labels' }, gt);
      for (const it of IT) { const g = it.g && it.g.v; if (g && g.c) { const c = V.svg('circle', { class: 'dd', cx: g.c[0], cy: g.c[1], r: g.c[2] }, gt); onYear(c, y => { c.style.opacity = V.present(it, y) ? 1 : 0; }); } }
      V.svg('circle', { class: 'dd', cx: 34, cy: 70.25, r: 2 }, gt);
      const rooms = IT.filter(it => it.g && it.g.t && !it.g.t.m).sort((a, b) => area(b.g.t) - area(a.g.t));
      for (const it of rooms) {
        const g = it.g.t;
        const grp = V.svg('g', { class: 'hot room', 'data-id': it.id }, gt);
        if (it.id === 'iconostasi') V.svg('rect', { class: 'hs ico', x: 27.5, y: 29.4, width: 13, height: 1.2 }, grp);
        else { shapeEls(g, grp); if (g.dash) shapeEls(g, grp, 'wd'); }
        onYear(grp, y => { const pres = V.present(it, y); grp.style.opacity = pres ? 1 : 0; grp.style.pointerEvents = pres ? '' : 'none'; grp.classList.toggle('nw', V.isNew(it, y)); grp.classList.toggle('sel', st.sel === it.id); });
        const L = LBL.t[it.id];
        if (L && it.id !== 'iconostasi') {
          const t = V.svg('text', { class: 'lb' + (L[3] < 1.5 ? ' s' : ''), style: `font-size:${L[3]}px`, transform: `translate(${L[0]} ${L[1]})${L[2] ? ` rotate(${L[2]})` : ''}` }, lab);
          t.textContent = L[4]; onYear(t, y => { t.style.opacity = st.labels && V.present(it, y) ? 1 : 0; if (it.id === 'zen') t.textContent = y < 1504 ? 'Porta da Mar' : L[4]; });
        }
      }
      markers(gt, 't');
    }
    // x: esterno in pianta
    {
      const gx = group('x');
      const cg2 = V.svg('g', { class: 'hot room', 'data-id': 'campanile' }, gx);
      V.svg('rect', { class: 'hs', x: 56, y: 88, width: 12, height: 12, style: 'fill:var(--ctx);fill-opacity:1;stroke:var(--mute);stroke-width:.2' }, cg2);
      const ct = V.svg('text', { class: 'lb s', x: 62, y: 94 }, gx);
      const ghost = V.svg('rect', { class: 'fut', x: 56, y: 88, width: 12, height: 12 }, gx);
      onYear(cg2, y => { const p = V.present(camp, y); cg2.style.opacity = p ? 1 : 0; cg2.style.pointerEvents = p ? '' : 'none'; ct.textContent = p ? 'Campanile' : (y >= 1902 && y < 1912 ? 'crollato (1902)' : ''); ghost.style.opacity = !p && y >= 1902 && y < 1912 ? 1 : 0; });
      const bar = BY.barriere;
      const bg = V.svg('g', { class: 'hot', 'data-id': 'barriere' }, gx);
      V.svg('path', { class: 'hs', d: bar.g.x.p, style: 'fill:none;stroke:var(--lapis);stroke-width:.6;stroke-dasharray:1.2 .6' }, bg);
      onYear(bg, y => { const p = V.present(bar, y); bg.style.opacity = p ? 1 : 0; bg.style.pointerEvents = p ? '' : 'none'; });
      const fl = V.svg('g', { class: 'labels' }, gx);
      V.svg('text', { class: 'lb s', x: 34, y: 81.4 }, fl).textContent = 'facciata ovest';
      V.svg('text', { class: 'lb s', transform: 'translate(5.6 60) rotate(-90)' }, fl).textContent = 'fianco nord';
      V.svg('text', { class: 'lb s', transform: 'translate(61.3 62) rotate(90)' }, fl).textContent = 'fianco sud';
      onYear(fl, y => { fl.style.opacity = st.labels && y >= 1063 ? 1 : 0; });
      markers(gx, 'x');
    }
    function markers(parent, layer) {
      for (const it of IT.filter(i => i.g && i.g[layer] && i.g[layer].m)) {
        const n = V.numbers[it.id];
        const k = layer === 'x' ? 'ext' : /Altare/.test(it.k) ? 'alt' : /Porta|Accesso/.test(it.k) ? 'door' : '';
        for (const [x, yy] of it.g[layer].m) {
          const g = V.svg('g', { class: `hot mk ${k}`, 'data-id': it.id, transform: `translate(${x} ${yy})` }, parent);
          V.svg('circle', { r: 1.25 }, g); V.svg('text', { y: .05 }, g).textContent = n;
          const gh = V.svg('circle', { class: 'fut', cx: x, cy: yy, r: .9 }, parent);
          onYear(g, y => { const p = V.present(it, y); g.style.opacity = p ? 1 : 0; g.style.pointerEvents = p ? '' : 'none'; g.classList.toggle('nw', V.isNew(it, y)); g.classList.toggle('sel', st.sel === it.id); gh.style.opacity = !p && st.ghost && y >= 1063 ? .8 : 0; });
        }
      }
    }

    function refresh() { for (const r of reg) r.fn(st.year, r.el); }
    function showLayer() {
      for (const k in layers) layers[k].style.display = k === st.layer ? '' : 'none';
      refresh();
    }

    const api = {
      el: svg, state: st,
      setLayer(l) { st.layer = l; showLayer(); },
      setYear(y) { st.year = Math.round(y); refresh(); },
      setOpt(k, v) { st[k] = v; refresh(); },
      select(id) { st.sel = id; refresh(); },
      node(id) { return svg.querySelector(`.layer-${st.layer} [data-id="${CSS.escape(id)}"]`); },
      /* riquadro di un elemento nel sistema utente SVG */
      bbox(id) { const n = this.node(id); return n ? n.getBBox() : null; },
      flash(id, ok) { const n = this.node(id); if (!n) return; n.querySelectorAll('.hs,circle,rect,path').forEach(e => { e.style.stroke = ok ? '#4fb37a' : '#e0584c'; e.style.strokeWidth = '.9'; }); },
      clearFlash() { svg.querySelectorAll('.hot .hs,.hot circle,.hot rect,.hot path').forEach(e => { e.style.stroke = ''; e.style.strokeWidth = ''; }); }
    };
    showLayer();
    return api;
  };
})();
