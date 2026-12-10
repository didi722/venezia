/* Venezia · core
   Spazio dei nomi comune, helper DOM e orologio storico condiviso da tutte le scene.
   Nessuna dipendenza esterna, nessun modulo ES: la pagina funziona anche aperta da file. */
(function () {
  'use strict';
  const V = (window.Venezia = window.Venezia || {});

  V.$ = (q, r) => (r || document).querySelector(q);
  V.$$ = (q, r) => Array.from((r || document).querySelectorAll(q));
  V.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  V.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  V.lerp = (a, b, t) => a + (b - a) * t;
  V.ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  V.NS = 'http://www.w3.org/2000/svg';
  V.svg = (tag, attrs, parent) => {
    const el = document.createElementNS(V.NS, tag);
    if (attrs) for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  };
  V.reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ——— piccolo bus di eventi ——— */
  const handlers = {};
  V.on = (ev, fn) => ((handlers[ev] = handlers[ev] || []).push(fn), fn);
  V.emit = (ev, ...a) => (handlers[ev] || []).forEach(f => f(...a));

  /* ——— orologio storico ——— */
  const MIN = 800, MAX = 2026;
  const Clock = (V.Clock = {
    MIN, MAX,
    year: MAX,          // anno corrente, intero
    yf: MAX,            // anno con parte frazionaria (per riproduzione fluida)
    playing: false,
    speed: 1,           // moltiplicatore
    dwell: true,        // fermarsi agli eventi
    base: 12,           // anni al secondo a velocità 1
    events: [],
    _raf: 0, _last: 0, _hold: 0,

    set(y, opts) {
      y = V.clamp(y, MIN, MAX);
      this.yf = y;
      const yi = Math.round(y);
      if (yi === this.year && !(opts && opts.force)) return;
      this.year = yi;
      V.emit('year', yi, opts || {});
    },
    eventAt(y) { let a = null; for (const e of this.events) if (e[0] <= y) a = e; return a; },
    nextEvent(y) { return this.events.find(e => e[0] > y) || null; },
    prevEvent(y) { const r = this.events.filter(e => e[0] < y); return r.length ? r[r.length - 1] : null; },
    step(d) {
      const t = d > 0 ? this.nextEvent(this.year) : this.prevEvent(this.year);
      this.set(t ? t[0] : d > 0 ? MAX : MIN, { jump: true });
    },
    play() {
      if (this.playing) return;
      if (this.year >= MAX - 1) this.set(MIN + 20);
      this.playing = true; this._last = 0; this._hold = 0;
      V.emit('play', true);
      const tick = ts => {
        if (!this.playing) return;
        if (!this._last) this._last = ts;
        const dt = Math.min(0.1, (ts - this._last) / 1000); this._last = ts;
        if (this._hold > 0) { this._hold -= dt; }
        else {
          const before = this.yf;
          const rate = this.base * this.speed;
          // rallenta un poco in prossimità degli eventi per far "respirare" la crescita
          const nxt = this.nextEvent(before);
          let k = 1;
          if (nxt && nxt[0] - before < 12) k = 0.45 + 0.55 * ((nxt[0] - before) / 12);
          const after = before + rate * k * dt;
          if (this.dwell && nxt && nxt[0] > before && nxt[0] <= after) {
            this.yf = nxt[0]; this._hold = 2.2 / Math.max(1, Math.sqrt(this.speed));
            this.set(nxt[0], { event: nxt });
          } else this.set(after);
          if (after >= MAX) { this.set(MAX); this.pause(); return; }
        }
        this._raf = requestAnimationFrame(tick);
      };
      this._raf = requestAnimationFrame(tick);
    },
    pause() { if (!this.playing) return; this.playing = false; cancelAnimationFrame(this._raf); V.emit('play', false); },
    toggle() { this.playing ? this.pause() : this.play(); },
  });

  /* ——— helper sui dati ——— */
  V.y0 = it => it.y ?? (it.ph ? it.ph[0][0] : 0);
  V.present = (it, y) => !(y < V.y0(it) || (it.e && y >= it.e) || (it.gap && y >= it.gap[0] && y < it.gap[1]));
  V.phase = (it, y) => { let a = null; for (const p of it.ph || []) if (p[0] <= y) a = p; return a; };
  V.isNew = (it, y) => y < MAX && V.y0(it) <= y && V.y0(it) > y - 25;
})();
