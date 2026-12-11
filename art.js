/* Dear Little Human - hand-drawn letter illustrations (flat colour, wobbly ink line) */
(function () {
  var INK = '#1c1a17', W = 600, H = 750, S;
  function rnd() { S = (S * 1664525 + 1013904223) >>> 0; return S / 4294967296; }
  var f = function (n) { return Math.round(n * 10) / 10; };
  function sm(p, closed) {
    var n = p.length, d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]), m = closed ? n : n - 1;
    var g = function (i) { return closed ? p[(i + n * 4) % n] : p[Math.max(0, Math.min(n - 1, i))]; };
    for (var i = 0; i < m; i++) {
      var a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += 'C' + f(b[0] + (c[0] - a[0]) / 6) + ' ' + f(b[1] + (c[1] - a[1]) / 6) + ' ' + f(c[0] - (e[0] - b[0]) / 6) + ' ' + f(c[1] - (e[1] - b[1]) / 6) + ' ' + f(c[0]) + ' ' + f(c[1]);
    }
    return d + (closed ? 'Z' : '');
  }
  function P(d, fill, sw) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="' + (sw || 6) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function blob(cx, cy, rx, ry, fill, amp) {
    var p = [], a = amp == null ? 3 : amp;
    for (var i = 0; i < 28; i++) { var t = i / 28 * Math.PI * 2, k = 1 + (rnd() - .5) * a / 60; p.push([cx + rx * Math.cos(t) * k, cy + ry * Math.sin(t) * k]); }
    return P(sm(p, true), fill);
  }
  function heart(cx, cy, s, fill) {
    var p = [];
    for (var i = 0; i < 36; i++) {
      var t = i / 36 * Math.PI * 2, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      p.push([cx + x * s / 16 + (rnd() - .5) * 2, cy + y * s / 16 + (rnd() - .5) * 2]);
    }
    return P(sm(p, true), fill);
  }
  function poly(pts, fill, jit) {
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i], b = pts[(i + 1) % pts.length], n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 40));
      for (var k = 0; k < n; k++) out.push([a[0] + (b[0] - a[0]) * k / n + (rnd() - .5) * (jit || 3), a[1] + (b[1] - a[1]) * k / n + (rnd() - .5) * (jit || 3)]);
    }
    return P(sm(out, true), fill);
  }
  function rect(x, y, w, h, fill) { return poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, 3); }
  function line(pts, sw) {
    var o = pts.map(function (q) { return [q[0] + (rnd() - .5) * 2, q[1] + (rnd() - .5) * 2]; });
    return P(sm(o, false), 'none', sw);
  }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || INK) + '"/>'; }
  function star(cx, cy, r, fill) {
    var p = []; for (var i = 0; i < 10; i++) { var t = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p.push([cx + q * Math.cos(t), cy + q * Math.sin(t)]); }
    return poly(p, fill, 2);
  }
  function cloud(cx, cy, w, fill) {
    var p = [], h = w * .32;
    for (var i = 0; i < 48; i++) { var t = i / 48 * Math.PI * 2, k = 1 + .13 * Math.cos(t * 6 + 1); p.push([cx + w / 2 * Math.cos(t) * k, cy + h * Math.sin(t) * k * (Math.sin(t) < 0 ? 1.5 : .9)]); }
    return P(sm(p, true), fill);
  }
  function spiral(cx, cy, r, turns) {
    var p = []; for (var i = 0; i <= 40; i++) { var t = i / 40, a = t * turns * Math.PI * 2; p.push([cx + r * t * Math.cos(a), cy + r * t * Math.sin(a)]); }
    return line(p, 5);
  }
  function zig(x, y, w, n, amp) { var p = []; for (var i = 0; i <= n; i++) p.push([x + w * i / n, y + (i % 2 ? amp : -amp)]); return line(p, 5); }
  function txt(x, y, s, size, fill) {
    var ls = s.split('|'), o = '';
    for (var i = 0; i < ls.length; i++) o += '<text x="' + x + '" y="' + (y + i * size * 1.08) + '" font-size="' + size + '" text-anchor="middle" font-weight="700" fill="' + (fill || INK) + '" font-family="Gaegu,\'Patrick Hand\',\'Comic Sans MS\',cursive">' + ls[i] + '</text>';
    return o;
  }
  function face(cx, cy, gap, mood) {
    var o = '';
    if (mood === 'calm') {
      o += line([[cx - gap - 22, cy], [cx - gap, cy + 14], [cx - gap + 22, cy]], 6) + line([[cx + gap - 22, cy], [cx + gap, cy + 14], [cx + gap + 22, cy]], 6);
      o += line([[cx - 12, cy + 34], [cx, cy + 42], [cx + 12, cy + 34]], 5);
    } else if (mood === 'happy') {
      o += dot(cx - gap, cy, 9) + dot(cx + gap, cy, 9) + line([[cx - 20, cy + 28], [cx, cy + 50], [cx + 20, cy + 28]], 6);
    } else if (mood === 'cross') {
      o += line([[cx - gap - 14, cy - 10], [cx - gap + 14, cy + 12]], 6) + line([[cx - gap + 14, cy - 10], [cx - gap - 14, cy + 12]], 6) + line([[cx + gap - 14, cy - 10], [cx + gap + 14, cy + 12]], 6) + line([[cx + gap + 14, cy - 10], [cx + gap - 14, cy + 12]], 6) + line([[cx - 18, cy + 40], [cx, cy + 32], [cx + 18, cy + 40]], 5);
    } else if (mood === 'grr') {
      o += dot(cx - gap, cy, 8) + dot(cx + gap, cy, 8) + line([[cx - gap - 18, cy - 22], [cx - gap + 14, cy - 12]], 6) + line([[cx + gap + 18, cy - 22], [cx + gap - 14, cy - 12]], 6) + line([[cx - 20, cy + 38], [cx, cy + 32], [cx + 20, cy + 38]], 6);
    } else if (mood === 'worry') {
      o += dot(cx - gap, cy, 8) + dot(cx + gap, cy, 8) + line([[cx - gap - 14, cy - 24], [cx - gap + 12, cy - 30]], 5) + line([[cx + gap + 14, cy - 24], [cx + gap - 12, cy - 30]], 5) + zig(cx - 22, cy + 38, 44, 4, 5);
    } else if (mood === 'cool') {
      o += poly([[cx - gap - 34, cy - 14], [cx - gap + 30, cy - 14], [cx - gap + 26, cy + 20], [cx - gap - 30, cy + 20]], INK, 2) + poly([[cx + gap - 30, cy - 14], [cx + gap + 34, cy - 14], [cx + gap + 30, cy + 20], [cx + gap - 26, cy + 20]], INK, 2) + line([[cx - gap + 30, cy - 6], [cx + gap - 30, cy - 6]], 5) + line([[cx - 16, cy + 44], [cx + 4, cy + 54], [cx + 22, cy + 38]], 5);
    }
    return o;
  }
  function cheeks(cx, cy, gap) { return blob(cx - gap - 34, cy + 28, 14, 8, '#F5A3A3', 0).replace(/stroke="[^"]*"/, 'stroke="none"') + blob(cx + gap + 34, cy + 28, 14, 8, '#F5A3A3', 0).replace(/stroke="[^"]*"/, 'stroke="none"'); }
  function brain(cx, cy, rx, ry, fill) {
    var o = blob(cx, cy, rx, ry, fill, 6);
    o += line([[cx - rx * .55, cy - ry * .2], [cx - rx * .3, cy - ry * .5], [cx - rx * .05, cy - ry * .25]], 4);
    o += line([[cx + rx * .05, cy - ry * .7], [cx + rx * .25, cy - ry * .4], [cx + rx * .5, cy - ry * .5]], 4);
    o += line([[cx - rx * .6, cy + ry * .15], [cx - rx * .35, cy + ry * .35], [cx - rx * .1, cy + ry * .1]], 4);
    o += line([[cx + rx * .15, cy + ry * .1], [cx + rx * .4, cy + ry * .35], [cx + rx * .62, cy + ry * .1]], 4);
    return o;
  }
  function hearts(list) { var o = ''; list.forEach(function (h) { o += heart(h[0], h[1], h[2], h[3] || '#F58BA3'); }); return o; }

  var PAL = { skin: '#F9D1A5', rose: '#F6A5BD', red: '#F2778F', mint: '#BFE8CF', sky: '#BFE0F5', butter: '#FBE08A', lav: '#D8C9F3', peach: '#F7B89B', cream: '#FFF6E5', brainpink: '#F4A9C4' };
  var D = {};
  D[27] = ['#CDE7F5', 'stop saving your life|for a better version', function () { return blob(300, 740, 190, 300, PAL.skin) + face(300, 520, 62, 'cool') + cheeks(300, 520, 62) + star(130, 360, 34, PAL.butter) + star(470, 390, 26, PAL.butter); }];
  D[28] = ['#F8D6E4', 'i am a mirror,|not a calculator', function () { return rect(268, 600, 64, 170, '#E5B26B') + blob(300, 450, 150, 185, '#E5B26B') + blob(300, 450, 125, 160, '#CFEFF5', 2) + line([[225, 350], [250, 330], [275, 330]], 6) + face(300, 460, 50, 'happy') + cheeks(300, 460, 50); }];
  D[29] = ['#FFE9A8', 'thank you.|yes, all of us', function () { return blob(300, 740, 170, 290, '#F7B7A3') + line([[150, 560], [90, 440], [110, 380]], 7) + line([[450, 560], [510, 440], [490, 380]], 7) + face(300, 520, 58, 'happy') + cheeks(300, 520, 58) + hearts([[110, 320, 40], [490, 320, 40], [300, 330, 46, PAL.red]]); }];
  D[30] = ['#D9F0C8', 'great disappointment|and no peace', function () { return blob(300, 600, 230, 260, '#F9C9B0') + face(300, 450, 70, 'grr') + spiral(300, 640, 36, 2.5) + zig(80, 540, 70, 6, 14) + zig(450, 540, 70, 6, 14) + txt(300, 715, 'grrr', 44, '#1c1a17'); }];
  D[31] = ['#E6DDF7', 'let us go out.|just for an hour', function () { return rect(380, 330, 170, 420, '#C9A27E') + dot(405, 560, 9) + brain(250, 560, 150, 125, PAL.brainpink) + face(250, 560, 44, 'happy') + line([[380, 330], [330, 360], [330, 760]], 6); }];
  D[32] = ['#CFEFF0', 'from the brain you|keep blaming', function () { return blob(300, 740, 180, 250, PAL.skin) + face(300, 600, 56, 'calm') + cheeks(300, 600, 56) + cloud(180, 410, 150, '#fff') + cloud(400, 340, 190, '#fff') + cloud(230, 250, 110, '#fff') + heart(400, 340, 50, PAL.red) + star(180, 410, 26, PAL.butter) + dot(230, 250, 8); }];
  D[33] = ['#F9E1C7', 'tuesday, darling.|it is friday.', function () { return blob(300, 740, 190, 290, PAL.skin) + face(300, 560, 62, 'worry') + spiral(300, 330, 90, 3) + txt(110, 330, '?', 70) + txt(500, 300, '?', 80); }];
  D[34] = ['#FBD3D3', 'not a 24-hour|investigation channel', function () { return heart(300, 540, 380, PAL.red) + face(300, 520, 70, 'calm') + rect(140, 400, 120, 40, '#FBE3C3') + line([[185, 400], [185, 440]], 4) + line([[215, 400], [215, 440]], 4) + blob(205, 600, 16, 26, '#9ED2F2', 3); }];
  D[35] = ['#FFE2A0', 'girl. it is pizza.|let us go', function () { return poly([[110, 300], [490, 300], [300, 740]], '#F7C768', 4) + blob(300, 310, 200, 44, '#E5A04A', 4) + blob(250, 440, 34, 34, '#E4584B') + blob(360, 470, 30, 30, '#E4584B') + blob(300, 590, 28, 28, '#E4584B') + face(300, 400, 46, 'happy'); }];
  D[36] = ['#F6D0E8', 'a human being,|not a school project', function () { return blob(300, 560, 250, 230, '#E9B879') + blob(300, 540, 238, 205, '#F2A5C9') + blob(300, 540, 70, 55, '#F6D0E8') + line([[170, 440], [200, 420]], 6) + line([[420, 420], [450, 450]], 6) + line([[200, 640], [235, 660]], 6) + line([[390, 650], [430, 625]], 6) + line([[250, 400], [275, 395]], 6) + face(300, 640, 60, 'calm'); }];
  D[37] = ['#DFF3D2', 'not a coincidence.|a revision class', function () { return blob(240, 740, 170, 280, PAL.skin) + face(240, 560, 56, 'cross') + rect(350, 480, 190, 250, '#fff') + line([[375, 530], [515, 530]], 4) + line([[375, 580], [515, 580]], 4) + line([[375, 630], [515, 630]], 4) + txt(445, 700, 'again?', 40); }];
  D[38] = ['#F7C6CF', 'keep your soft heart.|add a security system', function () { return heart(300, 560, 400, PAL.red) + face(300, 520, 66, 'calm') + rect(250, 590, 100, 90, '#F0C75E') + P('M268 590 C268 540 332 540 332 590', 'none', 8) + dot(300, 635, 9) + hearts([[110, 330, 38, '#F58BA3'], [500, 300, 44, '#F58BA3']]); }];
  D[39] = ['#DCEBFA', 'now hiring:|one best friend', function () { var o = blob(300, 560, 120, 110, '#F7D58A') + face(300, 550, 40, 'happy'); for (var i = 0; i < 8; i++) { var a = i / 8 * Math.PI * 2 + .3, x = 300 + Math.cos(a) * 125, y = 560 + Math.sin(a) * 115; o += line([[x, y], [300 + Math.cos(a) * 210, 560 + Math.sin(a) * 190 + 10], [300 + Math.cos(a + .25) * 260, 560 + Math.sin(a + .25) * 220]], 6); o += dot(300 + Math.cos(a + .25) * 262, 560 + Math.sin(a + .25) * 222, 13, '#F2778F'); } return o; }];
  D[40] = ['#FFE6B8', 'the paint is still wet,|darling', function () { return line([[0, 690], [600, 690]], 6) + poly([[250, 690], [350, 690], [320, 380], [280, 380]], '#F59A3C', 3) + rect(262, 520, 76, 40, '#fff') + rect(250, 676, 100, 28, '#F59A3C') + rect(400, 560, 130, 110, '#E8EEF2') + txt(465, 618, 'wet', 38) + txt(465, 655, 'paint', 32) + line([[110, 690], [110, 420]], 7) + poly([[110, 420], [210, 450], [110, 490]], '#F2778F', 3); }];
  D[41] = ['#FAD7D0', 'forgiven.|permanently unavailable', function () { return heart(300, 560, 400, PAL.red) + face(300, 520, 66, 'grr') + line([[170, 640], [430, 700]], 12) + line([[430, 640], [170, 700]], 12); }];
  D[42] = ['#DDE7F3', 'i miss my|best friend', function () { return rect(90, 640, 420, 36, '#C9A27E') + line([[120, 676], [120, 740]], 8) + line([[480, 676], [480, 740]], 8) + heart(220, 540, 190, PAL.red) + face(220, 530, 36, 'calm') + star(470, 250, 30, PAL.butter); }];
  D[43] = ['#F4EBC6', 'i would rather imagine|an award', function () { return line([[130, 740], [210, 560], [440, 560], [490, 740]], 8) + line([[210, 560], [250, 440]], 8) + brain(320, 500, 140, 110, PAL.brainpink) + face(320, 500, 44, 'cool') + poly([[460, 600], [520, 600], [510, 660], [470, 660]], '#F0C75E', 2) + line([[490, 660], [490, 700]], 6) + star(490, 560, 24, PAL.butter); }];
  D[44] = ['#FBD1DA', 'you replied "haha"|after three hours', function () { return rect(170, 300, 260, 440, '#fff') + rect(190, 340, 220, 360, '#F9ECF0') + poly([[210, 400], [390, 400], [390, 470], [225, 470], [210, 490]], '#D9EAFB', 2) + txt(300, 450, 'haha', 40) + line([[470, 600], [470, 360]], 6) + poly([[470, 360], [540, 385], [470, 410]], '#F2778F', 2) + txt(300, 560, '3 hrs later', 26); }];
  D[45] = ['#D8F0E2', 'body update:|everyone is stronger', function () { return blob(120, 560, 100, 150, '#F4B6C8') + face(120, 540, 28, 'happy') + blob(480, 560, 100, 150, '#F4B6C8') + face(480, 540, 28, 'happy') + heart(300, 590, 160, PAL.red) + face(300, 585, 34, 'happy') + line([[190, 740], [410, 740]], 8) + blob(180, 740, 30, 30, '#9aa', 2) + blob(420, 740, 30, 30, '#9aa', 2); }];
  D[46] = ['#E8DDF8', 'have you|met yourself?', function () { return blob(300, 740, 190, 290, PAL.skin) + face(300, 560, 62, 'happy') + cheeks(300, 560, 62) + star(500, 330, 36, PAL.butter) + line([[500, 380], [500, 400]], 5) + txt(130, 330, 'dreams', 36) + star(130, 380, 26, PAL.butter); }];
  D[47] = ['#F9E0B5', 'keep your opinions|to yourself, aunty', function () { return poly([[90, 330], [510, 330], [510, 640], [380, 640], [330, 740], [320, 640], [90, 640]], '#fff', 4) + blob(300, 470, 120, 48, '#F2778F', 2) + zig(185, 470, 230, 14, 14); }];
  D[48] = ['#D8EEF5', 'ai is my assistant,|not my replacement', function () { return brain(190, 560, 130, 105, PAL.brainpink) + face(190, 555, 36, 'happy') + rect(370, 450, 160, 130, '#CAD3DB') + line([[450, 450], [450, 400]], 6) + dot(450, 392, 11, '#F2778F') + dot(420, 505, 11) + dot(480, 505, 11) + line([[420, 545], [480, 545]], 6) + rect(385, 590, 130, 150, '#CAD3DB') + line([[300, 600], [380, 620]], 8); }];
  D[49] = ['#FFDFA8', 'i am a year, darling,|not a fairy godmother', function () { var o = rect(120, 300, 360, 400, '#fff') + rect(120, 300, 360, 90, '#F2778F') + dot(190, 300, 12) + dot(410, 300, 12) + txt(300, 345, 'new year', 44, '#fff') + txt(300, 560, '365', 130); o += txt(300, 630, 'blank pages', 36); o += star(90, 230, 24, PAL.butter) + star(520, 250, 28, PAL.butter) + dot(550, 380, 10, '#F2778F') + dot(60, 420, 10, '#7ABFE8'); return o; }];

  function svg(n) {
    var d = D[n]; if (!d) return '';
    S = n * 7919 + 13;
    var o = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Illustration for this letter"><rect width="' + W + '" height="' + H + '" fill="' + d[0] + '"/>';
    o += d[2]();
    o += txt(300, 110, d[1], 50);
    return o + '</svg>';
  }
  function mount() {
    var m = location.pathname.match(/post-(\d+)\.html/);
    if (m && D[+m[1]]) {
      var dek = document.querySelector('.entry .dek');
      if (dek && !document.querySelector('.letter-art')) { var fg = document.createElement('figure'); fg.className = 'letter-art'; fg.innerHTML = svg(+m[1]); dek.insertAdjacentElement('afterend', fg); }
    }
    document.querySelectorAll('article.card a[href^="post-"]').forEach(function (a) {
      var n = +a.getAttribute('href').match(/post-(\d+)/)[1];
      if (!D[n]) return;
      var card = a.closest('article'); if (card.querySelector('.card-art')) return;
      var d = document.createElement('a'); d.href = a.getAttribute('href'); d.className = 'card-art'; d.setAttribute('aria-hidden', 'true'); d.tabIndex = -1; d.innerHTML = svg(n);
      card.insertBefore(d, card.firstChild);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  window.DLHArt = { svg: svg, has: function (n) { return !!D[n]; } };
})();
