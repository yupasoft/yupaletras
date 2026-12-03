/* Yupaletras · Biblia: lectura, búsqueda de citas y de palabras. Solo datos (no pinta nada).
   Texto: Reina Valera 1909, de dominio público (eBible.org, spaRV1909), en biblia/rv1909.json. La Reina Valera 1960, la NVI y
   otras tienen derechos: para agregarlas hace falta el permiso escrito de su dueño.
   El archivo se carga la primera vez que se abre la pestaña. */
(function () {
  'use strict';
  const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim();
  let B = null, pide = null, indice = null;
  // Otras formas de escribir cada libro (además de su nombre y del comienzo del nombre)
  const ALIAS = { 'gn': 0, 'ex': 1, 'lv': 2, 'nm': 3, 'dt': 4, 'jos': 5, 'jue': 6, 'rt': 7, '1 s': 8, '2 s': 9, '1 r': 10, '2 r': 11, '1 cr': 12, '2 cr': 13, 'esd': 14, 'neh': 15, 'jb': 17, 'sal': 18, 'salmo': 18, 'pr': 19, 'ec': 20, 'cnt': 21, 'cantar': 21, 'cantar de los cantares': 21, 'is': 22, 'jr': 23, 'lm': 24, 'ez': 25, 'dn': 26, 'os': 27, 'jl': 28, 'am': 29, 'mt': 39, 'mr': 40, 'mc': 40, 'lc': 41, 'jn': 42, 'hch': 43, 'hechos de los apostoles': 43, 'ro': 44, 'rm': 44, '1 co': 45, '2 co': 46, 'ga': 47, 'ef': 48, 'fil': 49, 'flp': 49, 'col': 50, '1 ts': 51, '2 ts': 52, '1 ti': 53, '2 ti': 54, 'tit': 55, 'flm': 56, 'he': 57, 'heb': 57, 'stg': 58, 'sant': 58, '1 p': 59, '2 p': 60, '1 jn': 61, '2 jn': 62, '3 jn': 63, 'jud': 64, 'ap': 65, 'apoc': 65 };
  function cargar() {
    if (B) return Promise.resolve(B);
    if (!pide) pide = fetch('biblia/rv1909.json').then(r => { if (!r.ok) throw new Error('No se pudo cargar la Biblia. Revisa tu internet e inténtalo otra vez.'); return r.json(); })
      .then(d => { B = d; return B; }, e => { pide = null; throw e instanceof TypeError ? new Error('Sin conexión. Revisa tu internet e inténtalo otra vez.') : e; });
    return pide;
  }
  function libro(t) {      // «juan», «1 corintios», «1co», «sal»… → número de libro, o -1
    const q = norm(t).replace(/^([123])(?=[a-zñ])/, '$1 ').replace(/^(iii|ii|i) /, m => m.trim().length + ' ');
    if (!q || !B) return -1;
    if (q in ALIAS) return ALIAS[q];
    const n = B.libros.map(l => norm(l.n)); let i = n.indexOf(q);
    if (i < 0 && q.length > 1) i = n.findIndex(x => x.startsWith(q));
    return i;
  }
  function cita(t) {      // «Juan 3:16-18» → { l, c, v, h }; capítulo, versículo y final son opcionales; null si no es una cita
    const m = /^\s*([123]?\s*[^\d:.,-]+?)\s*(?:(\d{1,3})(?:\s*[:.,\s]\s*(\d{1,3})(?:\s*(?:-|–|a(?:l)?)\s*(\d{1,3}))?)?)?\s*$/i.exec(t || '');
    if (!m) return null;
    const l = libro(m[1]); if (l < 0) return null;
    const caps = B.libros[l].c; let c = m[2] ? +m[2] : 0, v = m[3] ? +m[3] : 0, h = m[4] ? +m[4] : 0;
    if (c && caps.length === 1 && !v && c > 1) { v = c; c = 1; }      // «Judas 3» = versículo 3
    if (c > caps.length) return null;
    const tope = c ? caps[c - 1].length : 0;
    if (v > tope) return null;
    return { l, c: c || 1, v, h: h > v ? Math.min(h, tope) : 0, dicho: !!m[2] };
  }
  function buscar(t, max) {
    const pals = norm(t).split(' ').filter(Boolean); if (!pals.length || pals.join('').length < 3) return { r: [], hay: 0 };
    if (!indice) { indice = []; B.libros.forEach((L, l) => L.c.forEach((C, c) => C.forEach((x, v) => indice.push([l, c + 1, v + 1, ' ' + norm(x) + ' '])))); }
    const r = []; let hay = 0;
    for (const x of indice) if (pals.every(p => x[3].includes(' ' + p))) { hay++; if (r.length < max) r.push({ l: x[0], c: x[1], v: x[2] }); }
    return { r, hay };
  }
  window.YLBiblia = { cargar, cita, buscar, datos: () => B, texto: (l, c, v) => B.libros[l].c[c - 1][v - 1], ref: (l, c, v, h) => B.libros[l].n + ' ' + c + (v ? ':' + v + (h ? '-' + h : '') : '') };
})();
