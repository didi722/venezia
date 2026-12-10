/* Venezia · viewer
   Un solo componente per tutte le scene fotografiche: facciata, interni, cupole e mosaici.
   – immagine (o disegno SVG) con camera: panoramica, zoom con rotella/pizzico, volo animato
   – aree cliccabili (poligoni) e puntatori (pin) normalizzati sull'immagine
   – ogni area può portare a una scheda, ad un'altra scena o all'«entrata»                     */
(function () {
  'use strict';
  const V = window.Venezia, { $, esc, svg: mk, clamp } = V;

  V.Viewer = function (host, cb) {
    cb = cb || {};
    host.classList.add('vw');
    host.innerHTML = `<div class="vw-frame" tabindex="0" aria-label="Vista esplorabile: trascina per spostarti, rotella o pizzico per ingrandire">
      <div class="vw-cam"><div class="vw-box">
        <div class="vw-layers"></div>
        <svg class="vw-hs" xmlns="http://www.w3.org/2000/svg"></svg>
      </div></div>
      <div class="vw-tip" role="tooltip"></div>
      <div class="vw-ctl">
        <button class="vw-b" data-z="1" aria-label="Ingrandisci">+</button>
        <button class="vw-b" data-z="-1" aria-label="Riduci">−</button>
        <button class="vw-b" data-z="0" aria-label="Vista intera dell’immagine" title="Vista intera"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M13.2 8A5.2 5.2 0 1 1 11.6 4.3M13.4 2v3.2h-3.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button class="vw-b vw-fs" data-fs aria-label="Schermo intero" title="Schermo intero" aria-pressed="false"><svg viewBox="0 0 16 16" width="15" height="15"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
      </div>
    </div>`;
    const frame = $('.vw-frame', host), cam = $('.vw-cam', host), box = $('.vw-box', host);
    const layers = $('.vw-layers', host), hs = $('.vw-hs', host), tip = $('.vw-tip', host);
    const PIN_R0 = 10; // raggio nominale (unità SVG) del pin prima della scala
    const S = { W: 1600, H: 1000, fit: 'contain', k: 1, tx: 0, ty: 0, bx: 0, by: 0, bw: 100, bh: 100, fw: 100, fh: 100, kmax: 6, hot: [], free: true, hint: true };

    function layout() {
      // conserva il punto al centro dello schermo (utile quando la scheda si apre e restringe la vista)
      const hadBox = S.bw > 0 && S.fw > 0;
      const ncx = hadBox ? ((S.fw / 2 - S.tx) / S.k - S.bx) / S.bw : .5, ncy = hadBox ? ((S.fh / 2 - S.ty) / S.k - S.by) / S.bh : .5;
      const r = frame.getBoundingClientRect(); S.fw = r.width; S.fh = r.height;
      const a = S.W / S.H;
      const pad = S.pad == null ? 0 : S.pad;
      const aw = S.fw * (1 - pad), ah = S.fh * (1 - pad);
      let bw, bh;
      if (S.fit === 'cover') { bw = Math.max(aw, ah * a); bh = bw / a; } else { bw = Math.min(aw, ah * a); bh = bw / a; }
      S.bw = bw; S.bh = bh; S.bx = (S.fw - bw) / 2; S.by = (S.fh - bh) / 2;
      Object.assign(box.style, { left: S.bx + 'px', top: S.by + 'px', width: bw + 'px', height: bh + 'px' });
      cam.style.width = S.fw + 'px'; cam.style.height = S.fh + 'px';
      if (hadBox && isFinite(ncx) && isFinite(ncy)) look(ncx, ncy, S.k, false); else apply(false);
    }
    function clampPan() {
      // il bordo dell'immagine non deve mai allontanarsi troppo dal centro dello schermo
      const k = S.k, w = S.bw * k, h = S.bh * k;
      const left = S.bx * k + S.tx, top = S.by * k + S.ty;
      const mx = Math.max(60, S.fw * .15), my = Math.max(60, S.fh * .15);
      if (w <= S.fw) S.tx = (S.fw - w) / 2 - S.bx * k; else S.tx = clamp(left, S.fw - w - mx, mx) - S.bx * k;
      if (h <= S.fh) S.ty = (S.fh - h) / 2 - S.by * k; else S.ty = clamp(top, S.fh - h - my, my) - S.by * k;
    }
    function apply(anim, ms, ease) {
      clampPan();
      cam.style.transition = anim ? `transform ${ms || 900}ms ${ease || 'cubic-bezier(.65,0,.2,1)'}` : 'none';
      cam.style.transform = `translate3d(${S.tx}px,${S.ty}px,0) scale(${S.k})`;
      host.style.setProperty('--k', S.k);
      placePins();
      host.classList.toggle('zoomed', S.k > 1.15);
      if (cb.onCamera) cb.onCamera(S.k);
    }
    /* porta il punto normalizzato (nx,ny) al centro dello schermo con scala k */
    function look(nx, ny, k, anim, ms, ease) {
      S.k = clamp(k, 1, S.kmax);
      const px = S.bx + nx * S.bw, py = S.by + ny * S.bh;
      S.tx = S.fw / 2 - px * S.k; S.ty = S.fh / 2 - py * S.k;
      apply(anim, ms, ease);
    }
    function fitBox(b, margin, anim, ms) {
      const w = (b[2] - b[0]) * S.bw, h = (b[3] - b[1]) * S.bh;
      const k = Math.min(S.fw * (margin || .62) / Math.max(w, 1), S.fh * (margin || .62) / Math.max(h, 1));
      look((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, k, anim !== false, ms);
    }

    /* —— contenuto —— */
    function setContent(o) {
      // o: { layers:[{type:'img',src,alt}|{type:'svg',viewBox,html}], W,H, fit, pad, hot:[], kmax }
      S.W = o.W; S.H = o.H; S.fit = o.fit || 'contain'; S.pad = o.pad; S.kmax = o.kmax || 6;
      layers.innerHTML = '';
      S.imgs = (o.layers || []).map(l => {
        let el;
        if (l.type === 'svg') { el = document.createElementNS(V.NS, 'svg'); el.setAttribute('viewBox', l.viewBox); el.setAttribute('preserveAspectRatio', 'xMidYMid meet'); el.classList.add('vw-art'); if (l.html) el.innerHTML = l.html; }
        else { el = new Image(); el.alt = l.alt || ''; el.draggable = false; el.decoding = 'async'; el.src = l.src; }
        el.classList.add('vw-layer'); el.style.opacity = l.hidden ? 0 : 1; layers.appendChild(el); return el;
      });
      hs.setAttribute('viewBox', `0 0 ${S.W} ${S.H}`);
      layout();
      setHot(o.hot || []);
      look(.5, .5, 1, false);
    }
    function setHot(list) {
      S.hot = list; hs.innerHTML = '';
      for (const h of list) {
        const g = mk('g', { class: 'vw-h' + (h.cls ? ' ' + h.cls : '') + (h.to ? ' go' : '') + (h.enter ? ' enter' : ''), 'data-key': h.key, tabindex: 0, role: 'button', 'aria-label': h.label || h.key }, hs);
        if (h.poly) {
          const pts = h.poly.map(p => `${(p[0] * S.W).toFixed(1)},${(p[1] * S.H).toFixed(1)}`).join(' ');
          mk('polygon', { points: pts, class: 'vw-poly' }, g);
          h._box = [Math.min(...h.poly.map(p => p[0])), Math.min(...h.poly.map(p => p[1])), Math.max(...h.poly.map(p => p[0])), Math.max(...h.poly.map(p => p[1]))];
        } else if (h.pin) {
          // il pin ha dimensione costante a schermo: il gruppo è centrato in (0,0) e scalato da placePins()
          const r = PIN_R0; g._pin = [h.pin[0] * S.W, h.pin[1] * S.H]; g.classList.add('pin');
          mk('circle', { class: 'vw-hit', r: r * 1.9 }, g);
          mk('circle', { class: 'vw-ring', r: r * 2 }, g);
          mk('circle', { class: 'vw-dot', r }, g);
          if (h.num) { const t = mk('text', { class: 'vw-num', y: r * .36, 'font-size': r * 1.2 }, g); t.textContent = h.num; }
          const rr = h.r || .03;
          h._box = [h.pin[0] - rr, h.pin[1] - rr * S.W / S.H, h.pin[0] + rr, h.pin[1] + rr * S.W / S.H];
        }
        if (h.box) h._box = h.box;
        g._h = h;
      }
      placePins();
    }
    /* raggio dei pin a schermo (px): più grande su schermi a tocco */
    function placePins() {
      const px = window.matchMedia && matchMedia('(pointer: coarse)').matches ? 17 : 15;
      const s = (px * S.W / Math.max(S.bw, 1) / S.k) / PIN_R0;
      for (const g of hs.children) if (g._pin) g.setAttribute('transform', `translate(${g._pin[0].toFixed(1)} ${g._pin[1].toFixed(1)}) scale(${s.toFixed(4)})`);
    }
    function setHotVisible(fn) {
      for (const g of hs.children) { const h = g._h, on = fn ? fn(h) : true; g.style.display = on ? '' : 'none'; g.classList.toggle('past', false); }
    }

    /* —— interazione —— */
    let drag = null; const ptrs = new Map(); let pinch = null, moved = 0;
    frame.addEventListener('pointerdown', e => {
      if (e.target.closest('.vw-ctl')) return;
      frame.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = 0;
      if (ptrs.size === 1) drag = { x: e.clientX, y: e.clientY, tx: S.tx, ty: S.ty };
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: S.k }; drag = null; }
    });
    frame.addEventListener('pointermove', e => {
      if (!ptrs.has(e.pointerId)) { hover(e); return; }
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && ptrs.size === 2) {
        const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
        const r = frame.getBoundingClientRect(), cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top;
        zoomAt(cx, cy, clamp(pinch.k * d / pinch.d, 1, S.kmax)); moved = 99; return;
      }
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved = Math.max(moved, Math.hypot(dx, dy));
        if (moved > 4) { S.tx = drag.tx + dx; S.ty = drag.ty + dy; apply(false); host.classList.add('dragging'); hideTip(); }
      }
    });
    const end = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) { drag = null; host.classList.remove('dragging'); } };
    frame.addEventListener('pointerup', e => { const wasClick = moved <= 4 && ptrs.size === 1; end(e); if (wasClick) click(e); });
    frame.addEventListener('pointercancel', end);
    frame.addEventListener('pointerleave', hideTip);
    function zoomAt(cx, cy, nk) {
      const k0 = S.k; S.tx = cx - (cx - S.tx) * nk / k0; S.ty = cy - (cy - S.ty) * nk / k0; S.k = nk; apply(false);
    }
    frame.addEventListener('wheel', e => {
      e.preventDefault(); const r = frame.getBoundingClientRect();
      zoomAt(e.clientX - r.left, e.clientY - r.top, clamp(S.k * Math.exp(-e.deltaY * .0016), 1, S.kmax));
    }, { passive: false });
    frame.addEventListener('dblclick', e => { const r = frame.getBoundingClientRect(); cam.style.transition = 'transform .35s'; zoomAt(e.clientX - r.left, e.clientY - r.top, S.k > 1.5 ? 1 : Math.min(S.kmax, 2.6)); });
    /* schermo intero: l'intero documento, così restano visibili anche la barra del tempo e la scheda */
    const fsBtn = $('.vw-fs', host);
    const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;
    const fsOk = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
    if (!fsOk) fsBtn.hidden = true;
    function fsSync() { const on = !!fsEl(); fsBtn.setAttribute('aria-pressed', on); fsBtn.title = fsBtn.ariaLabel = on ? 'Esci da schermo intero' : 'Schermo intero'; fsBtn.setAttribute('aria-label', fsBtn.title); }
    function toggleFs() {
      if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
      const de = document.documentElement, r = (de.requestFullscreen || de.webkitRequestFullscreen).call(de);
      if (r && r.catch) r.catch(() => { });
    }
    document.addEventListener('fullscreenchange', fsSync); document.addEventListener('webkitfullscreenchange', fsSync);
    $('.vw-ctl', host).addEventListener('click', e => {
      if (e.target.closest('[data-fs]')) { toggleFs(); return; }
      const b = e.target.closest('[data-z]'); if (!b) return; const z = +b.dataset.z;
      if (z === 0) look(.5, .5, 1, true, 600); else { cam.style.transition = 'transform .3s'; zoomAt(S.fw / 2, S.fh / 2, clamp(S.k * (z > 0 ? 1.5 : 1 / 1.5), 1, S.kmax)); }
    });
    frame.addEventListener('keydown', e => {
      const st = 60;
      if (e.key === '+' || e.key === '=') { cam.style.transition = 'transform .3s'; zoomAt(S.fw / 2, S.fh / 2, clamp(S.k * 1.4, 1, S.kmax)); }
      else if (e.key === '-') { cam.style.transition = 'transform .3s'; zoomAt(S.fw / 2, S.fh / 2, clamp(S.k / 1.4, 1, S.kmax)); }
      else if (e.key === '0') look(.5, .5, 1, true, 600);
      else if ((e.key === 'f' || e.key === 'F') && fsOk && !e.ctrlKey && !e.metaKey && !e.altKey) toggleFs();
      else if (e.key.startsWith('Arrow')) { S.tx += e.key === 'ArrowLeft' ? st : e.key === 'ArrowRight' ? -st : 0; S.ty += e.key === 'ArrowUp' ? st : e.key === 'ArrowDown' ? -st : 0; apply(true, 200, 'ease-out'); e.preventDefault(); }
      else if (e.key === 'Enter' && document.activeElement && document.activeElement.closest('.vw-h')) fire(document.activeElement.closest('.vw-h')._h);
    });
    function hotAt(e) { const t = e.target.closest && e.target.closest('.vw-h'); return t ? t._h : null; }
    function hover(e) {
      const h = hotAt(e);
      if (!h) { hideTip(); return; }
      const r = frame.getBoundingClientRect();
      tip.textContent = h.label || ''; tip.style.opacity = h.label ? 1 : 0;
      tip.style.left = clamp(e.clientX - r.left + 14, 6, r.width - 230) + 'px'; tip.style.top = clamp(e.clientY - r.top + 18, 6, r.height - 40) + 'px';
      if (cb.onHover) cb.onHover(h);
    }
    function hideTip() { tip.style.opacity = 0; if (cb.onHover) cb.onHover(null); }
    function click(e) {
      const t = document.elementFromPoint(e.clientX, e.clientY);
      const g = t && t.closest ? t.closest('.vw-h') : null;
      if (g && g._h) fire(g._h); else if (cb.onBlank) cb.onBlank(e, t);
    }
    function fire(h) { if (cb.onHot) cb.onHot(h); }
    hs.addEventListener('focusin', e => { // suggerimento solo per il fuoco da tastiera, vicino all'elemento (non con tocco o clic)
      const el = e.target.closest && e.target.closest('.vw-h'), h = el && el._h; if (!h) return;
      let kb = true; try { kb = el.matches(':focus-visible'); } catch (x) { }
      if (!kb) return;
      const r = frame.getBoundingClientRect(), b = el.getBoundingClientRect();
      tip.textContent = h.label || ''; tip.style.opacity = h.label ? 1 : 0;
      tip.style.left = clamp(b.left - r.left + b.width / 2 + 14, 6, r.width - 230) + 'px'; tip.style.top = clamp(b.top - r.top + b.height / 2 + 18, 6, r.height - 40) + 'px';
    });
    hs.addEventListener('focusout', hideTip);
    new ResizeObserver(() => { if (host.offsetParent !== null) layout(); }).observe(frame);

    return {
      el: host, frame, box, layers, hs, S,
      setContent, setHot, setHotVisible, layout,
      look, fitBox,
      layer(i) { return S.imgs && S.imgs[i]; },
      reset(anim, ms) { look(.5, .5, 1, anim, ms); },
      get k() { return S.k; },
      /* coordinate normalizzate di un punto dello schermo, e viceversa */
      toScreen(nx, ny) { const r = frame.getBoundingClientRect(); return [r.left + (S.bx + nx * S.bw) * S.k + S.tx, r.top + (S.by + ny * S.bh) * S.k + S.ty]; },
      setTransition(on) { cam.style.transition = on ? '' : 'none'; },
      rawTransform(tx, ty, k, anim, ms, ease) { S.tx = tx; S.ty = ty; S.k = k; apply(anim, ms, ease); }
    };
  };
})();
