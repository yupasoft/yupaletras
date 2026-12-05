/* =====================================================================
   YUPALETRAS · Fondos incluidos (Yupasoft)
   Escenas dibujadas por código en SVG (1280×720): no son fotos, no pesan y no tienen derechos de terceros.
   Cada una tiene versión quieta (miniaturas, PowerPoint, PDF) y con movimiento (pantalla de proyección):
   el movimiento son animaciones CSS dentro del propio SVG, solo de opacidad y posición.

     YLFondos.lista            [{ id, nombre }]
     YLFondos.tiene(id)        ¿existe esa escena?
     YLFondos.uri(id, mover)   la imagen como data:image/svg+xml (lista para url("…") o para <img>)
   ===================================================================== */
(function () {
  'use strict';
  // Números al azar repetibles: la misma escena sale siempre igual
  function azar(semilla) { let s = semilla >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const n = v => Math.round(v * 10) / 10;
  const grad = (id, paradas, vertical) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical === false ? 1 : 0}" y2="${vertical === false ? 0 : 1}">${paradas.map(p => `<stop offset="${p[0]}" stop-color="${p[1]}"${p[2] != null ? ` stop-opacity="${p[2]}"` : ''}/>`).join('')}</linearGradient>`;
  const halo = (id, color, op) => `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${op == null ? 1 : op}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  // Rayos que salen de un punto
  function rayos(cx, cy, cuantos, ancho, largo, op) {
    let r = '';
    for (let i = 0; i < cuantos; i++) {
      const a = i * 2 * Math.PI / cuantos, b = a + ancho * Math.PI / 180;
      r += `<polygon points="${cx},${cy} ${n(cx + Math.cos(a) * largo)},${n(cy + Math.sin(a) * largo)} ${n(cx + Math.cos(b) * largo)},${n(cy + Math.sin(b) * largo)}"/>`;
    }
    return `<g fill="#fff" opacity="${op}">${r}</g>`;
  }
  // Silueta de cerros: una línea quebrada suave cerrada hasta abajo
  function cerros(semilla, base, alto, paso, color) {
    const r = azar(semilla); let d = `M-20,720 L-20,${n(base)}`;
    for (let x = -20 + paso; x <= 1300 + paso; x += paso) d += ` Q${n(x - paso / 2)},${n(base - alto * (0.25 + 0.75 * r()))} ${n(x)},${n(base - alto * 0.35 * r())}`;
    return `<path d="${d} L1320,720 Z" fill="${color}"/>`;
  }
  function picos(semilla, base, alto, paso, color) {
    const r = azar(semilla); let d = `M-20,720 L-20,${n(base)}`;
    for (let x = -20; x <= 1320; x += paso) d += ` L${n(x + paso * (0.35 + 0.3 * r()))},${n(base - alto * (0.45 + 0.55 * r()))} L${n(x + paso)},${n(base - alto * 0.2 * r())}`;
    return `<path d="${d} L1320,720 Z" fill="${color}"/>`;
  }
  function estrellas(semilla, cuantas, hastaY) {
    const r = azar(semilla); let s = '';
    for (let i = 0; i < cuantas; i++) s += `<circle class="t${i % 5}" cx="${n(r() * 1280)}" cy="${n(r() * hastaY)}" r="${n(0.6 + r() * r() * 2)}"/>`;
    return `<g fill="#fff">${s}</g>`;
  }
  const TITILAR = '.t0,.t1,.t2,.t3,.t4{animation:tw 1.8s ease-in-out infinite alternate}.t1{animation-delay:-.7s;animation-duration:2.4s}.t2{animation-delay:-1.6s;animation-duration:1.5s}.t3{animation-delay:-2.3s;animation-duration:3s}.t4{animation-delay:-3s;animation-duration:2.1s}@keyframes tw{from{opacity:.08}to{opacity:1}}';
  // Estrellas fugaces: cruzan el cielo cada pocos segundos (sin movimiento no se ven)
  const FUGAZ = '.fu{animation:fu 7s linear infinite}.fu2{animation-delay:-3.5s;animation-duration:9s}@keyframes fu{0%,62%{opacity:0;transform:translate(0,0)}66%{opacity:1}82%,100%{opacity:0;transform:translate(-460px,200px)}}';
  const fugaces = l => l.map(([x, y], i) => `<g class="fu${i % 2 ? ' fu2' : ''}" opacity="0"><line x1="${x}" y1="${y}" x2="${x + 90}" y2="${y - 39}" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3.2" fill="#fff"/></g>`).join('');

  const ESCENAS = {
    cruzluz: {
      nombre: 'Cruz de luz',
      css: '.an{transform-origin:640px 330px;animation:ex 6s ease-out infinite}.an2{animation-delay:-2s}.an3{animation-delay:-4s}@keyframes ex{from{transform:scale(.3);opacity:.9}to{transform:scale(2.8);opacity:0}}.g{transform-origin:640px 330px;animation:pu 3.5s ease-in-out infinite alternate}@keyframes pu{from{opacity:.5;transform:scale(.9)}to{opacity:1;transform:scale(1.1)}}.p{animation:su 8s linear infinite}.p:nth-child(2n){animation-duration:11s;animation-delay:-5s}.p:nth-child(3n){animation-duration:6s;animation-delay:-3s}.p:nth-child(5n){animation-delay:-7s}@keyframes su{from{transform:translateY(100px);opacity:0}20%{opacity:1}to{transform:translateY(-420px);opacity:0}}',
      d: () => '<radialGradient id="c" cx="0.5" cy="0.46" r="0.75"><stop offset="0" stop-color="#2a3f7a"/><stop offset="0.55" stop-color="#121a3a"/><stop offset="1" stop-color="#05070f"/></radialGradient>' + halo('s', '#ffe8b0', 0.85) + halo('w', '#ffffff', 0.9),
      c: () => {
        const r = azar(211); let p = '';
        for (let i = 0; i < 44; i++) p += `<circle class="p" cx="${n(220 + r() * 840)}" cy="${n(320 + r() * 400)}" r="${n(1.4 + r() * 2.8)}"/>`;
        return '<rect width="1280" height="720" fill="url(#c)"/><circle class="g" cx="640" cy="330" r="340" fill="url(#s)"/>'
          + '<g fill="none" stroke="#ffe3a0" stroke-width="3"><circle class="an" cx="640" cy="330" r="150"/><circle class="an an2" cx="640" cy="330" r="150"/><circle class="an an3" cx="640" cy="330" r="150"/></g>'
          + '<g fill="#ffe9b8">' + p + '</g><circle cx="640" cy="330" r="130" fill="url(#w)" opacity="0.55"/>'
          + '<g fill="#fff8e6"><rect x="626" y="165" width="28" height="335" rx="3"/><rect x="550" y="245" width="180" height="28" rx="3"/></g>';
      }
    },
    paloma: {
      nombre: 'Paloma de paz',
      css: '.vu{animation:vu 24s linear infinite}@keyframes vu{from{transform:translate(-260px,330px)}to{transform:translate(1520px,170px)}}.bo{animation:bo 2.2s ease-in-out infinite alternate}@keyframes bo{from{transform:translateY(-12px)}to{transform:translateY(14px)}}.ala{transform-box:fill-box;transform-origin:50% 100%;animation:al .75s ease-in-out infinite alternate}@keyframes al{to{transform:scaleY(.3)}}.nu{animation:nu 50s linear infinite}.nu2{animation-duration:75s;animation-delay:-35s}@keyframes nu{from{transform:translateX(-450px)}to{transform:translateX(1500px)}}.r{transform-origin:640px -60px;animation:ba 12s ease-in-out infinite alternate}@keyframes ba{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}',
      d: () => grad('c', [[0, '#1d4a80'], [0.55, '#5f97c8'], [1, '#e3d4b2']]) + halo('s', '#fff6dc', 0.9),
      c: () => {
        const nube = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="120" ry="34"/><ellipse cx="55" cy="-24" rx="74" ry="42"/><ellipse cx="-55" cy="-14" rx="62" ry="32"/></g>`;
        return '<rect width="1280" height="720" fill="url(#c)"/>'
          + `<g class="r">${rayos(640, -60, 18, 4, 1100, 0.09)}</g><ellipse cx="640" cy="20" rx="560" ry="260" fill="url(#s)"/>`
          + '<g fill="#fff" opacity="0.5"><g class="nu" transform="translate(260 0)">' + nube(0, 160, 1) + '</g><g class="nu nu2" transform="translate(880 0)">' + nube(0, 95, 0.8) + '</g></g>'
          + cerros(221, 640, 60, 240, '#9fbf96') + cerros(233, 685, 50, 200, '#6f9a6c')
          + '<g class="vu" transform="translate(760 250)"><g class="bo"><g transform="scale(1.3)">'
          + '<path class="ala" d="M-14,-6 C-30,-60 -4,-108 50,-124 C34,-84 36,-44 22,-6Z" fill="#dfe8f2"/>'
          + '<path d="M-104,-2 L-52,-14 L-46,10 L-100,22 L-86,8Z" fill="#fff"/><ellipse cx="0" cy="0" rx="60" ry="22" fill="#fff"/><circle cx="54" cy="-16" r="17" fill="#fff"/>'
          + '<path d="M69,-18 L86,-12 L69,-8Z" fill="#F2A93B"/><circle cx="58" cy="-20" r="2.6" fill="#1b2a3c"/>'
          + '<path d="M82,-11 q22,6 40,2" stroke="#5f8a3a" stroke-width="3" fill="none"/><ellipse cx="96" cy="-6" rx="8" ry="3.6" fill="#6f9e45" transform="rotate(25 96 -6)"/><ellipse cx="112" cy="-9" rx="8" ry="3.6" fill="#6f9e45" transform="rotate(-20 112 -9)"/>'
          + '<path class="ala" d="M-24,-4 C-50,-70 -20,-130 46,-150 C26,-100 30,-50 16,-4Z" fill="#fff"/>'
          + '</g></g></g>';
      }
    },
    tumba: {
      nombre: 'La tumba vacía',
      css: '.r{transform-origin:900px 470px;animation:gi 40s linear infinite}@keyframes gi{to{transform:rotate(360deg)}}.g{animation:pu 4s ease-in-out infinite alternate}@keyframes pu{from{opacity:.55}to{opacity:1}}.lz{animation:lz 2.6s ease-in-out infinite alternate}@keyframes lz{from{opacity:.65}to{opacity:1}}.nu{animation:nu 45s linear infinite}@keyframes nu{from{transform:translateX(-600px)}to{transform:translateX(1500px)}}',
      d: () => grad('c', [[0, '#1b2350'], [0.45, '#6b4a7e'], [0.75, '#e08a5a'], [1, '#ffd28a']]) + halo('s', '#fff0c0', 0.95) + halo('t', '#fff4cc', 1),
      c: () => {
        const cruz = x => `<rect x="${x - 2}" y="440" width="4" height="42"/><rect x="${x - 11}" y="450" width="22" height="4"/>`;
        return '<rect width="1280" height="720" fill="url(#c)"/>'
          + `<g class="r">${rayos(900, 470, 20, 5, 1400, 0.1)}</g><circle class="g" cx="900" cy="470" r="430" fill="url(#s)"/><circle cx="900" cy="490" r="72" fill="#fff4d0"/>`
          + '<g class="nu" fill="#f6c3a0" opacity="0.35"><ellipse cx="300" cy="150" rx="220" ry="18"/><ellipse cx="420" cy="185" rx="160" ry="12"/></g>'
          + cerros(301, 520, 50, 260, '#5a3a5e') + '<g fill="#3a2442">' + cruz(1080) + cruz(1125) + cruz(1170) + '</g>'
          + '<path d="M-20,720 L-20,470 Q140,400 330,430 Q520,470 640,560 Q760,640 1300,650 L1300,720 Z" fill="#24182c"/>'
          + '<path d="M110,610 Q130,470 255,450 Q385,460 420,610 Z" fill="#4a3852"/><path d="M110,610 Q130,470 255,450 Q385,460 420,610" fill="none" stroke="#6a5472" stroke-width="3"/>'
          + '<circle class="lz" cx="258" cy="570" r="120" fill="url(#t)" opacity="0.5"/><path class="lz" d="M212,610 L212,552 A46,46 0 0 1 304,552 L304,610 Z" fill="#fff1c4"/>'
          + '<circle cx="392" cy="580" r="50" fill="#5a4662" stroke="#7a6482" stroke-width="5"/>'
          + '<path d="M-20,720 L-20,605 Q640,570 1300,625 L1300,720 Z" fill="#160f1c"/>';
      }
    },
    velas: {
      nombre: 'Velas',
      css: '.fl{transform-box:fill-box;transform-origin:50% 100%;animation:fl 1.4s ease-in-out infinite alternate}@keyframes fl{0%{transform:scale(1,1) skewX(0)}50%{transform:scale(.88,1.14) skewX(5deg)}100%{transform:scale(1.06,.9) skewX(-5deg)}}.hl{animation:hl 1.8s ease-in-out infinite alternate}@keyframes hl{from{opacity:.5}to{opacity:1}}.b{animation:fb 9s ease-in-out infinite alternate}.b:nth-child(2n){animation-duration:13s;animation-delay:-5s}.b:nth-child(3n){animation-duration:7s;animation-delay:-2s}@keyframes fb{from{transform:translate(-10px,40px)}to{transform:translate(30px,-80px)}}',
      d: () => grad('c', [[0, '#0d0a14'], [0.6, '#24140f'], [1, '#3d2412']]) + halo('h', '#ffb347', 0.55)
        + '<radialGradient id="f" cx="0.5" cy="0.7" r="0.6"><stop offset="0" stop-color="#fffbe6"/><stop offset="0.45" stop-color="#ffd36b"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0.15"/></radialGradient>'
        + grad('v', [[0, '#f3e6cf'], [0.6, '#e2d2b4'], [1, '#bfa886']], false),
      c: () => {
        const r = azar(241); let b = '', v = '';
        for (let i = 0; i < 20; i++) b += `<circle class="b" cx="${n(r() * 1280)}" cy="${n(r() * 560)}" r="${n(20 + r() * 70)}" fill="url(#h)" opacity="${n(0.12 + r() * 0.25)}"/>`;
        [[380, 480, 54], [505, 405, 62], [640, 350, 70], [775, 425, 60], [900, 495, 52]].forEach(([x, t, w], i) => {
          const st = `style="animation-delay:${-i * 0.37}s;animation-duration:${(1.1 + (i % 3) * 0.35).toFixed(2)}s"`;
          v += `<circle class="hl" ${st} cx="${x}" cy="${t - 40}" r="170" fill="url(#h)"/>`
            + `<rect x="${x - w / 2}" y="${t}" width="${w}" height="${720 - t}" rx="7" fill="url(#v)"/><ellipse cx="${x}" cy="${t}" rx="${w / 2}" ry="6" fill="#f8eedb"/>`
            + `<rect x="${x - 1.5}" y="${t - 14}" width="3" height="16" fill="#2b1d12"/>`
            + `<path class="fl" ${st} d="M${x},${t - 86} C${x + 17},${t - 54} ${x + 21},${t - 28} ${x},${t - 12} C${x - 21},${t - 28} ${x - 17},${t - 54} ${x},${t - 86}Z" fill="url(#f)"/>`
            + `<path class="fl" ${st} d="M${x},${t - 52} C${x + 8},${t - 38} ${x + 9},${t - 24} ${x},${t - 16} C${x - 9},${t - 24} ${x - 8},${t - 38} ${x},${t - 52}Z" fill="#fff7da" opacity="0.9"/>`;
        });
        return '<rect width="1280" height="720" fill="url(#c)"/><g>' + b + '</g>' + v + '<rect y="700" width="1280" height="20" fill="#120c08"/>';
      }
    },
    belen: {
      nombre: 'Estrella de Belén',
      css: TITILAR + FUGAZ + '.es{transform-origin:900px 150px;animation:es 3s ease-in-out infinite alternate}@keyframes es{from{transform:scale(.8);opacity:.6}to{transform:scale(1.2);opacity:1}}.ch{transform-origin:900px 150px;animation:gi 24s linear infinite}@keyframes gi{to{transform:rotate(360deg)}}.ra{animation:ra 3.5s ease-in-out infinite alternate}@keyframes ra{from{opacity:.35}to{opacity:1}}',
      d: () => grad('c', [[0, '#02040e'], [0.6, '#0b1838'], [1, '#2a2850']]) + halo('s', '#fff6d8', 0.9) + grad('z', [[0, '#fff6d8', 0.5], [1, '#fff6d8', 0]]),
      c: () => {
        const palma = (x, y) => `<path d="M${x},${y} Q${x + 8},${y - 50} ${x - 4},${y - 100}" stroke="#07060f" stroke-width="9" fill="none"/>`
          + [[-70, 18], [-50, -26], [0, -36], [50, -24], [70, 20]].map(([dx, dy]) => `<path d="M${x - 4},${y - 100} q${dx / 2},${dy - 22} ${dx},${dy}" stroke="#07060f" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
        return '<rect width="1280" height="720" fill="url(#c)"/>' + estrellas(401, 140, 520) + fugaces([[520, 120], [300, 240]])
          + '<polygon class="ra" points="888,165 912,165 840,650 690,650" fill="url(#z)"/>'
          + '<circle class="es" cx="900" cy="150" r="130" fill="url(#s)"/>'
          + `<g class="ch">${rayos(900, 150, 8, 2, 115, 0.3)}</g>`
          + '<path d="M900,92 L913,137 L958,150 L913,163 L900,208 L887,163 L842,150 L887,137Z" fill="#fffaf0"/>'
          + cerros(411, 610, 60, 300, '#151228')
          + '<path d="M670,650 L670,565 L760,505 L850,565 L850,650Z" fill="#0b0918"/><path class="ra" d="M735,650 L735,598 A25,25 0 0 1 785,598 L785,650Z" fill="#ffcf7a"/>'
          + palma(570, 650) + palma(1010, 655)
          + '<path d="M-20,720 L-20,645 Q640,615 1300,655 L1300,720 Z" fill="#06050d"/>';
      }
    },
    biblia: {
      nombre: 'La Palabra',
      css: '.h{transform-origin:640px 560px;animation:ba 9s ease-in-out infinite alternate}@keyframes ba{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}.h polygon{animation:pu 3.5s ease-in-out infinite alternate}.h polygon:nth-child(2n){animation-duration:5s;animation-delay:-2s}@keyframes pu{from{opacity:.25}to{opacity:1}}.p{animation:su 7s linear infinite}.p:nth-child(2n){animation-duration:10s;animation-delay:-4s}.p:nth-child(3n){animation-duration:5.5s;animation-delay:-2s}@keyframes su{from{transform:translateY(30px);opacity:0}15%{opacity:1}to{transform:translateY(-470px);opacity:0}}.g{animation:gl 4s ease-in-out infinite alternate}@keyframes gl{from{opacity:.55}to{opacity:1}}',
      d: () => '<radialGradient id="c" cx="0.5" cy="0.85" r="0.9"><stop offset="0" stop-color="#3a4f86"/><stop offset="0.5" stop-color="#14203f"/><stop offset="1" stop-color="#060912"/></radialGradient>'
        + grad('z', [[0, '#fff3cf', 0], [1, '#fff3cf', 0.42]]) + halo('s', '#ffe9b0', 0.8) + grad('pg', [[0, '#fdf6e6'], [1, '#e2d1ae']]),
      c: () => {
        const r = azar(251); let h = '', p = '', ln = '';
        for (let a = -60; a <= 60; a += 15) { const t = Math.tan(a * Math.PI / 180) * 600; h += `<polygon points="632,560 648,560 ${n(640 + t + 50)},-40 ${n(640 + t - 50)},-40" fill="url(#z)"/>`; }
        for (let i = 0; i < 40; i++) p += `<circle class="p" cx="${n(420 + r() * 440)}" cy="${n(420 + r() * 170)}" r="${n(1.4 + r() * 2.4)}"/>`;
        for (let i = 0; i < 5; i++) { const y = 568 + i * 13; ln += `<rect x="${430 + i * 2}" y="${y}" width="${170 - i * 6}" height="2.4" rx="1"/><rect x="${680}" y="${y}" width="${170 - i * 6}" height="2.4" rx="1"/>`; }
        return '<rect width="1280" height="720" fill="url(#c)"/><g class="h">' + h + '</g>'
          + '<ellipse class="g" cx="640" cy="560" rx="380" ry="150" fill="url(#s)"/><g fill="#fff1c8">' + p + '</g>'
          + '<rect y="660" width="1280" height="60" fill="#0a0d18"/>'
          + '<path d="M388,546 L388,654 Q520,632 640,664 Q760,632 892,654 L892,546 L880,546 L880,642 C800,624 700,630 640,654 C580,630 480,624 400,642 L400,546Z" fill="#5a2a1e"/>'
          + '<path d="M640,560 C580,535 480,530 400,548 L400,642 C480,624 580,630 640,654Z" fill="url(#pg)"/>'
          + '<path d="M640,560 C700,535 800,530 880,548 L880,642 C800,624 700,630 640,654Z" fill="url(#pg)"/>'
          + '<path d="M640,560 L640,654" stroke="#b89f74" stroke-width="2"/><g fill="#8a7a5a" opacity="0.35">' + ln + '</g>';
      }
    },
    amanecer: {
      nombre: 'Amanecer',
      css: '.g{animation:pu 7s ease-in-out infinite alternate}@keyframes pu{from{opacity:.7}to{opacity:1}}.r{transform-origin:640px 600px;animation:gi 120s linear infinite}@keyframes gi{to{transform:rotate(360deg)}}',
      d: () => grad('c', [[0, '#081a3a'], [0.42, '#2f3a7c'], [0.68, '#b65a4e'], [0.86, '#f0a257'], [1, '#ffd78a']]) + halo('s', '#fff1c0', 0.95),
      c: () => '<rect width="1280" height="720" fill="url(#c)"/>'
        + `<g class="r">${rayos(640, 600, 14, 7, 1200, 0.07)}</g>`
        + '<circle class="g" cx="640" cy="600" r="460" fill="url(#s)"/>'
        + cerros(11, 560, 110, 210, '#4a3566') + cerros(23, 610, 90, 170, '#2b2350') + cerros(37, 665, 70, 140, '#131231')
    },
    cruz: {
      nombre: 'Cruz al atardecer',
      css: '.g{animation:pu 6s ease-in-out infinite alternate}@keyframes pu{from{opacity:.65}to{opacity:1}}.r{transform-origin:640px 320px;animation:gi 100s linear infinite}@keyframes gi{to{transform:rotate(360deg)}}',
      d: () => grad('c', [[0, '#150d30'], [0.4, '#54286a'], [0.72, '#d2603f'], [1, '#f6b469']]) + halo('s', '#ffe6a8', 0.9),
      c: () => '<rect width="1280" height="720" fill="url(#c)"/>'
        + `<g class="r">${rayos(640, 320, 16, 6, 1100, 0.08)}</g>`
        + '<circle class="g" cx="640" cy="320" r="380" fill="url(#s)"/>'
        + cerros(51, 600, 60, 260, '#2a1838')
        + '<path d="M-20,720 L-20,640 Q320,560 640,470 Q960,560 1300,640 L1300,720 Z" fill="#0c0917"/>'
        + '<rect x="627" y="205" width="26" height="275" fill="#0c0917"/><rect x="566" y="268" width="148" height="24" fill="#0c0917"/>'
    },
    noche: {
      nombre: 'Noche estrellada',
      css: TITILAR + FUGAZ + '.g{animation:pu 3.5s ease-in-out infinite alternate}@keyframes pu{from{opacity:.35}to{opacity:1}}',
      d: () => grad('c', [[0, '#02040f'], [0.55, '#0a1a3c'], [1, '#1c3d69']]) + halo('s', '#dfe9ff', 0.55),
      c: () => '<rect width="1280" height="720" fill="url(#c)"/>' + estrellas(7, 130, 560)
        + '<circle class="g" cx="1010" cy="165" r="150" fill="url(#s)"/><circle cx="1010" cy="165" r="44" fill="#f3f0dc"/>' + fugaces([[620, 90], [380, 210]])
        + picos(61, 600, 150, 190, '#0b1730') + picos(73, 660, 110, 150, '#050a17')
    },
    montanas: {
      nombre: 'Montañas',
      css: '.m1{animation:n1 11s ease-in-out infinite alternate}.m2{animation:n2 14s ease-in-out infinite alternate}@keyframes n1{from{transform:translateX(-220px);opacity:.55}to{transform:translateX(220px);opacity:1}}@keyframes n2{from{transform:translateX(240px);opacity:1}to{transform:translateX(-240px);opacity:.5}}.nu{animation:nu 28s linear infinite}.nu2{animation-duration:40s;animation-delay:-22s}@keyframes nu{from{transform:translateX(-200px)}to{transform:translateX(1500px)}}',
      d: () => grad('c', [[0, '#0c2444'], [0.5, '#2c5a88'], [1, '#86b0d2']]) + halo('s', '#ffffff', 0.85),
      c: () => '<rect width="1280" height="720" fill="url(#c)"/>'
        + '<g fill="#fff" opacity="0.45"><g class="nu"><ellipse cx="0" cy="130" rx="150" ry="30"/><ellipse cx="60" cy="110" rx="90" ry="34"/></g><g class="nu nu2"><ellipse cx="0" cy="220" rx="120" ry="24"/><ellipse cx="-40" cy="204" rx="70" ry="26"/></g></g>'
        + picos(81, 470, 230, 260, '#5c86ae') + '<ellipse class="m1" cx="420" cy="470" rx="620" ry="70" fill="url(#s)"/>'
        + picos(93, 540, 200, 210, '#3a648d') + '<ellipse class="m2" cx="900" cy="550" rx="700" ry="60" fill="url(#s)"/>'
        + picos(105, 620, 170, 170, '#1d3f63') + picos(117, 690, 120, 130, '#0b2038')
    },
    rayos: {
      nombre: 'Rayos de luz',
      css: '.h{transform-origin:640px -80px;animation:ba 18s ease-in-out infinite alternate}@keyframes ba{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}.h polygon{animation:pu 5s ease-in-out infinite alternate}.h polygon:nth-child(2n){animation-duration:7.5s;animation-delay:-2s}.h polygon:nth-child(3n){animation-duration:9s;animation-delay:-4s}@keyframes pu{from{opacity:.35}to{opacity:1}}',
      d: () => '<radialGradient id="c" cx="0.5" cy="0" r="1"><stop offset="0" stop-color="#3c78b8"/><stop offset="0.5" stop-color="#0d2547"/><stop offset="1" stop-color="#040915"/></radialGradient>'
        + grad('z', [[0, '#ffffff', 0.34], [1, '#ffffff', 0]]),
      c: () => {
        let p = ''; const x = [[-520, -330], [-250, -120], [-60, 70], [150, 300], [380, 470], [560, 760]];
        for (const [a, b] of x) p += `<polygon points="${620 + a * 0.06},-80 ${660 + b * 0.06},-80 ${640 + b * 1.25},760 ${640 + a * 1.25},760" fill="url(#z)"/>`;
        return '<rect width="1280" height="720" fill="url(#c)"/><g class="h">' + p + '</g>';
      }
    },
    luces: {
      nombre: 'Luces',
      css: '.b{animation:fl 7s ease-in-out infinite alternate}.b:nth-child(2n){animation-duration:10s;animation-delay:-4s}.b:nth-child(3n){animation-duration:5.5s;animation-delay:-2s}.b:nth-child(5n){animation-duration:12s;animation-delay:-3s}@keyframes fl{from{transform:translate(-20px,70px)}to{transform:translate(40px,-110px)}}',
      d: () => grad('c', [[0, '#160d2b'], [0.55, '#3b1d4c'], [1, '#7b3d3f']]) + halo('a', '#ffd9a0') + halo('b', '#ffffff') + halo('e', '#ff9fb1'),
      c: () => {
        const r = azar(131); let s = '';
        for (let i = 0; i < 30; i++) s += `<circle class="b" cx="${n(r() * 1280)}" cy="${n(r() * 720)}" r="${n(22 + r() * 80)}" fill="url(#${'abe'[i % 3]})" opacity="${n(0.12 + r() * 0.3)}"/>`;
        return '<rect width="1280" height="720" fill="url(#c)"/><g>' + s + '</g>';
      }
    },
    aurora: {
      nombre: 'Aurora',
      css: TITILAR + '.u1{animation:a1 8s ease-in-out infinite alternate}.u2{animation:a2 11s ease-in-out infinite alternate}.u3{animation:a3 9.5s ease-in-out infinite alternate}@keyframes a1{from{transform:translate(-200px,30px);opacity:.3}to{transform:translate(200px,-40px);opacity:1}}@keyframes a2{from{transform:translate(220px,-30px);opacity:1}to{transform:translate(-200px,45px);opacity:.25}}@keyframes a3{from{transform:translate(-160px,40px);opacity:.3}to{transform:translate(180px,-30px);opacity:1}}',
      d: () => grad('c', [[0, '#01060f'], [0.6, '#06182b'], [1, '#0c2c3c']]) + halo('a', '#2ED3B7', 0.75) + halo('b', '#5b7cfa', 0.6) + halo('e', '#b45cff', 0.5),
      c: () => '<rect width="1280" height="720" fill="url(#c)"/>' + estrellas(151, 70, 420)
        + '<g transform="rotate(-10 640 300)"><ellipse class="u1" cx="520" cy="250" rx="760" ry="120" fill="url(#a)"/><ellipse class="u2" cx="820" cy="330" rx="680" ry="95" fill="url(#b)"/><ellipse class="u3" cx="420" cy="390" rx="560" ry="80" fill="url(#e)"/></g>'
        + picos(163, 640, 120, 170, '#040b14') + picos(171, 690, 80, 120, '#02060c')
    },
    aguas: {
      nombre: 'Aguas',
      css: '.o{animation:ol 26s linear infinite}.o:nth-child(2n){animation-duration:38s}.o:nth-child(3n){animation-duration:19s;animation-direction:reverse}@keyframes ol{to{transform:translateX(-320px)}}.g{animation:pu 9s ease-in-out infinite alternate}@keyframes pu{from{opacity:.55}to{opacity:1}}',
      d: () => grad('c', [[0, '#051b29'], [0.5, '#0a3f50'], [1, '#106672']]) + halo('s', '#bff3ee', 0.45),
      c: () => {
        let s = '';
        const ola = (y, alto, op) => { let d = `M-20,${y}`; for (let x = -20; x <= 1620; x += 320) d += ` q80,${-alto} 160,0 t160,0`; return `<path class="o" d="${d} L1640,720 L-20,720 Z" fill="#fff" opacity="${op}"/>`; };
        [[300, 26, 0.05], [390, 30, 0.06], [470, 24, 0.07], [550, 34, 0.08], [630, 28, 0.1]].forEach(o => { s += ola(o[0], o[1], o[2]); });
        return '<rect width="1280" height="720" fill="url(#c)"/><ellipse class="g" cx="640" cy="120" rx="620" ry="260" fill="url(#s)"/><g>' + s + '</g>';
      }
    }
  };

  const memo = {};
  function uri(id, mover) {
    const e = ESCENAS[id]; if (!e) return '';
    const k = id + (mover ? '+' : '');
    if (!memo[k]) memo[k] = 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" preserveAspectRatio="xMidYMid slice">'
      + (mover ? '<style>' + e.css + '</style>' : '') + '<defs>' + e.d() + '</defs>' + e.c() + '</svg>');
    return memo[k];
  }
  window.YLFondos = {
    lista: Object.keys(ESCENAS).map(id => ({ id, nombre: ESCENAS[id].nombre })),
    tiene: id => Object.prototype.hasOwnProperty.call(ESCENAS, id || ''),
    uri
  };
})();
