// ---- BTY 9.4.3: birden çok sahnenin kullandığı çizimler ----

// 3B simge (Blender görseli, assets/<ad>). w genişliktir; yükseklik görselin oranından gelir.
W.ikon = function (kit, cls, ad, x, y, w) {
  return '<img class="ico ' + cls + '" src="' + kit.assets.url(ad) + '" alt="" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px">';
};

// Koyu "Program Çıktısı" penceresi; satırlar soldan sağa harf harf açılır.
// lines: [{text, c (renk), b (kalın), alt (aynı yere sonradan gelen yazı), altc}]
W.win = function (cls, x, y, w, lines, fs = 40, minH = 0) {
  const head = '<div style="display:flex;align-items:center;gap:12px;padding:20px 34px 16px;border-bottom:3px solid color-mix(in srgb, var(--ground) 14%, transparent)"><i style="width:18px;height:18px;border-radius:50%;background:var(--accent)"></i><i style="width:18px;height:18px;border-radius:50%;background:var(--warn)"></i><i style="width:18px;height:18px;border-radius:50%;background:var(--ok)"></i><span style="margin-left:14px;font-size:30px;font-weight:600;color:var(--mist)">Program Çıktısı</span></div>';
  const ln = (l, i) => '<div class="' + cls + '-ln" style="position:relative;font-size:' + fs + 'px;line-height:1.35;font-weight:' + (l.b ? 700 : 500) + ';color:' + (l.c || 'var(--ground)') + '"><span class="' + cls + '-tx num" style="display:inline-block;white-space:pre-wrap">' + l.text + '</span>' +
    (l.alt ? '<span class="' + cls + '-alt num" data-i="' + i + '" style="position:absolute;left:0;top:0;white-space:pre-wrap;font-weight:700;color:' + (l.altc || 'var(--warn)') + ';opacity:0">' + l.alt + '</span>' : '') + '</div>';
  const o = {
    markup: '<div class="paper navy ' + cls + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;' + (minH ? 'min-height:' + minH + 'px;' : '') + 'padding:0 0 28px">' + head +
      '<div style="padding:18px 36px 0;display:flex;flex-direction:column;gap:8px">' + lines.map(ln).join('') + '</div><div class="' + cls + '-sic" style="position:absolute;inset:0;border-radius:6px;box-shadow:inset 0 0 0 0 transparent;pointer-events:none"></div></div>',
    bind(root) {
      o.el = root.querySelector('.' + cls); o.sic = root.querySelector('.' + cls + '-sic');
      o.tx = [...root.querySelectorAll('.' + cls + '-tx')]; o.ln = [...root.querySelectorAll('.' + cls + '-ln')];
      o.alt = {}; root.querySelectorAll('.' + cls + '-alt').forEach((e) => { o.alt[e.dataset.i] = e; });
    },
    type(i, p) {
      const n = o.tx[i].textContent.length, f = p >= 1 ? 1 : Math.floor(p * n) / n;
      o.tx[i].style.clipPath = 'inset(-12px ' + ((1 - f) * 100).toFixed(2) + '% -12px 0)';
      o.ln[i].style.opacity = p > 0 ? 1 : 0;
    },
    // i. satırın yazısı alt yazıya döner: eski yazı tamamen silinir, sonra yenisi harf harf gelir (ikisi aynı anda görünmez).
    degis(i, t, t0, d = 0.8) {
      const a = o.alt[i], n = a.textContent.length, p = W.sg(t, t0 + 0.3, t0 + 0.3 + d), f = p >= 1 ? 1 : Math.floor(p * n) / n;
      o.tx[i].style.opacity = (1 - W.sg(t, t0, t0 + 0.25)).toFixed(3);
      a.style.opacity = p > 0 ? 1 : 0;
      a.style.clipPath = 'inset(-12px ' + ((1 - f) * 100).toFixed(2) + '% -12px 0)';
    },
    // Pencere kenarlarından kiremit renge ısınır (0–1).
    isin(a) { o.sic.style.boxShadow = 'inset 0 0 ' + Math.round(40 * a) + 'px ' + Math.round(10 * a) + 'px color-mix(in srgb, var(--accent) ' + Math.round(85 * a) + '%, transparent)'; },
  };
  return o;
};

// Algoritma kâğıdı: adımlar sabit satır kutularındadır. rows: [{text, h}] (h: satır yüksekliği, iki satırlık adımda ~100).
// vurgu: mavi çerçeve (adım adım izleme), hata: kiremit çerçeve.
W.algo = function (cls, x, y, w, rows, fs = 31) {
  let top = 26; const T = [], H = rows.map((r) => r.h || 62);
  H.forEach((h) => { T.push(top); top += h; });
  const fr = (i, c, bw, bg) => '<div class="' + cls + '-' + c + '" style="position:absolute;left:14px;top:' + (T[i] + 3) + 'px;width:' + (w - 28) + 'px;height:' + (H[i] - 6) + 'px;border:' + bw + 'px solid ' + (c === 'f' ? 'var(--main)' : 'var(--accent)') + ';border-radius:12px;background:' + bg + ';opacity:0"></div>';
  const o = {
    alt: y + top + 26,
    markup: '<div class="paper ' + cls + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + (top + 26) + 'px;padding:0">' +
      rows.map((r, i) => fr(i, 'f', 4, 'var(--glow)') + fr(i, 'e', 5, 'var(--redwash)') +
        '<div class="' + cls + '-l" style="position:absolute;left:34px;top:' + T[i] + 'px;width:' + (w - 68) + 'px;height:' + H[i] + 'px;display:flex;align-items:center;font-size:' + fs + 'px;font-weight:600;line-height:1.3"><span class="' + cls + '-tx">' + r.text + '</span></div>').join('') + '</div>',
    bind(root) { const qa = (q) => [...root.querySelectorAll('.' + cls + q)]; Object.assign(o, { el: root.querySelector('.' + cls), l: qa('-l'), tx: qa('-tx'), f: qa('-f'), e: qa('-e') }); },
    yaz(i, p) { o.tx[i].style.clipPath = 'inset(-10px ' + ((1 - W.eo(p)) * 100).toFixed(2) + '% -10px 0)'; o.l[i].style.opacity = p > 0 ? 1 : 0; },
    vurgu(i, a) { o.f[i].style.opacity = a.toFixed(3); },
    hata(i, a) { o.e[i].style.opacity = a.toFixed(3); },
  };
  return o;
};

// Kiremit damga: büyükten küçülerek eğik basılır, hafifçe sarsılıp oturur.
W.damga = function (cls, x, y, text, rot = -7, fs = 40) {
  const o = {
    markup: '<div class="' + cls + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;padding:10px 28px 12px;border:6px solid var(--accent);border-radius:14px;color:var(--accent);background:color-mix(in srgb, var(--ground) 90%, transparent);font-size:' + fs + 'px;font-weight:700;white-space:nowrap;opacity:0">' + text + '</div>',
    bind(root) { o.el = root.querySelector('.' + cls); },
    bas(t, t0) {
      const p = W.sg(t, t0, t0 + 0.28), s = W.lp(1.7, 1, W.eo(p)) * (1 + 0.035 * Math.sin(Math.PI * W.sg(t, t0 + 0.28, t0 + 0.55)));
      o.el.style.opacity = W.eo(W.sg(t, t0, t0 + 0.14)).toFixed(3);
      o.el.style.transform = 'rotate(' + rot + 'deg) scale(' + s.toFixed(4) + ')';
    },
  };
  return o;
};

// Deneme hakkı kâğıdı: oynatıcının hak göstergesi ilk yanlıştan sonra tam bu yere, aynı boyda biner.
W.hak = function (cls, x, y) {
  const n = '<i style="width:22px;height:22px;border-radius:50%;background:var(--main)"></i>';
  return '<div class="paper ' + cls + '" style="left:' + x + 'px;top:' + y + 'px;display:flex;align-items:center;gap:20px;font-size:38px"><span>Deneme hakkı: 3</span><span style="display:flex;gap:10px">' + n + n + n + '</span></div>';
};

// Akış diyagramı, film koordinatlarında. Şekil türleri: pill (Başla/Bitir), para (veri girişi), rect (işlem), dia (karar),
// doc (ekrana yazdır: dalgalı alt kenarlı belge şekli; içine "yazdır" yazılmaz, oklar dalganın ortasından çıkar).
// N: [tür, cx, cy, w, h, yazı, yazı boyu]; L: [{d, ah:[x, y, yön]}] (yön: d aşağı, u yukarı, r sağa, l sola);
// E: [{x, y, text, c}] Evet/Hayır etiketleri; R: hardal topun yolları {'a-b': [[x, y], ...]}.
W.dalga = (h) => Math.round(h * 0.1);   // doc: dalganın ortası alt kenardan bu kadar yukarıda
W.akis = function (cls, N, L, E, R) {
  const P = (k, x, y, w, h) => {
    if (k === 'pill') return 'M' + (x - w / 2 + h / 2) + ' ' + (y - h / 2) + ' H' + (x + w / 2 - h / 2) + ' A' + h / 2 + ' ' + h / 2 + ' 0 0 1 ' + (x + w / 2 - h / 2) + ' ' + (y + h / 2) + ' H' + (x - w / 2 + h / 2) + ' A' + h / 2 + ' ' + h / 2 + ' 0 0 1 ' + (x - w / 2 + h / 2) + ' ' + (y - h / 2) + ' Z';
    if (k === 'para') return 'M' + (x - w / 2 + 26) + ' ' + (y - h / 2) + ' H' + (x + w / 2) + ' L' + (x + w / 2 - 26) + ' ' + (y + h / 2) + ' H' + (x - w / 2) + ' Z';
    if (k === 'dia') return 'M' + x + ' ' + (y - h / 2) + ' L' + (x + w / 2) + ' ' + y + ' L' + x + ' ' + (y + h / 2) + ' L' + (x - w / 2) + ' ' + y + ' Z';
    if (k === 'doc') { const d = W.dalga(h), c = Math.round(h * 0.36), b = y + h / 2 - d; return 'M' + (x - w / 2) + ' ' + (y - h / 2) + ' H' + (x + w / 2) + ' V' + b + ' C' + (x + w / 4) + ' ' + (b - c) + ' ' + (x - w / 4) + ' ' + (b + c) + ' ' + (x - w / 2) + ' ' + b + ' Z'; }
    return 'M' + (x - w / 2) + ' ' + (y - h / 2) + ' H' + (x + w / 2) + ' V' + (y + h / 2) + ' H' + (x - w / 2) + ' Z';
  };
  const fill = { pill: 'var(--second)', para: 'var(--haze)', rect: 'var(--paper)', dia: 'var(--haze)', doc: 'var(--haze)' };
  const AH = (x, y, d) => d === 'd' ? 'M' + (x - 11) + ' ' + (y - 15) + ' L' + x + ' ' + y + ' L' + (x + 11) + ' ' + (y - 15)
    : d === 'u' ? 'M' + (x - 11) + ' ' + (y + 15) + ' L' + x + ' ' + y + ' L' + (x + 11) + ' ' + (y + 15)
    : d === 'r' ? 'M' + (x - 15) + ' ' + (y - 11) + ' L' + x + ' ' + y + ' L' + (x - 15) + ' ' + (y + 11)
    : 'M' + (x + 15) + ' ' + (y - 11) + ' L' + x + ' ' + y + ' L' + (x + 15) + ' ' + (y + 11);
  const ln = 'fill:none;stroke-linecap:round;stroke-linejoin:round';
  let svg = '<svg class="art" viewBox="0 0 1920 1080">';
  L.forEach((l) => {
    const a = AH(l.ah[0], l.ah[1], l.ah[2]);
    svg += '<path class="' + cls + '-l" pathLength="1" d="' + l.d + '" style="' + ln + ';stroke-width:5;stroke:var(--second);stroke-dasharray:1 1"/><path class="' + cls + '-a" d="' + a + '" style="' + ln + ';stroke-width:5;stroke:var(--second)"/>' +
      '<g class="' + cls + '-lx" style="opacity:0"><path d="' + l.d + '" style="' + ln + ';stroke-width:12;stroke:var(--accent)"/><path d="' + a + '" style="' + ln + ';stroke-width:10;stroke:var(--accent)"/></g>';
  });
  N.forEach((n) => {
    const d = P(n[0], n[1], n[2], n[3], n[4]);
    svg += '<g class="' + cls + '-n" style="transform-box:fill-box;transform-origin:center"><path d="' + d + '" transform="translate(5 7)" class="' + cls + '-sh" style="fill:rgba(0,0,0,.09)"/>' +
      '<path class="' + cls + '-h" d="' + d + '" style="fill:none;stroke:var(--warn);stroke-width:18;stroke-linejoin:round;opacity:0"/>' +
      '<path class="' + cls + '-b" pathLength="1" d="' + d + '" style="fill:' + fill[n[0]] + ';stroke:var(--second);stroke-width:4;stroke-linejoin:round;stroke-dasharray:1 1"/>' +
      '<path class="' + cls + '-e" d="' + d + '" style="fill:color-mix(in srgb, var(--accent) 10%, transparent);stroke:var(--accent);stroke-width:9;stroke-linejoin:round;opacity:0"/></g>';
  });
  svg += '<circle class="' + cls + '-tok" r="15" style="fill:var(--warn);stroke:var(--ground);stroke-width:5;opacity:0"/></svg>';
  let tx = '';
  N.forEach((n) => {
    const pad = n[0] === 'para' ? 34 : n[0] === 'dia' ? n[3] * 0.18 : 14, hh = n[0] === 'doc' ? n[4] - 2 * W.dalga(n[4]) : n[4];
    tx += '<div class="' + cls + '-t" style="position:absolute;left:' + (n[1] - n[3] / 2 + pad) + 'px;top:' + (n[2] - n[4] / 2) + 'px;width:' + (n[3] - 2 * pad) + 'px;height:' + hh + 'px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:' + (n[6] || 28) + 'px;font-weight:600;line-height:1.15;color:' + (n[0] === 'pill' ? 'var(--ground)' : 'var(--second)') + '">' + n[5] + '</div>';
  });
  (E || []).forEach((e) => { tx += '<div class="' + cls + '-lab" style="position:absolute;left:' + e.x + 'px;top:' + e.y + 'px;font-size:26px;font-weight:600;color:' + e.c + '">' + e.text + '</div>'; });
  const yolda = (pts, f) => {
    const ds = []; let tot = 0;
    for (let a = 1; a < pts.length; a++) { const d = Math.hypot(pts[a][0] - pts[a - 1][0], pts[a][1] - pts[a - 1][1]); ds.push(d); tot += d; }
    let want = f * tot;
    for (let a = 1; a < pts.length; a++) { const d = ds[a - 1]; if (want <= d) { const q = d ? want / d : 0; return [W.lp(pts[a - 1][0], pts[a][0], q), W.lp(pts[a - 1][1], pts[a][1], q)]; } want -= d; }
    return pts[pts.length - 1];
  };
  const o = {
    markup: '<div class="' + cls + '" style="position:absolute;inset:0">' + svg + tx + '</div>',
    bind(root) {
      const qa = (q) => [...root.querySelectorAll('.' + cls + q)];
      Object.assign(o, { n: qa('-n'), sh: qa('-sh'), h: qa('-h'), b: qa('-b'), e: qa('-e'), t: qa('-t'), l: qa('-l'), a: qa('-a'), lx: qa('-lx'), lab: qa('-lab'), tokEl: root.querySelector('.' + cls + '-tok') });
    },
    // d: şekillerin çizilme oranı, l: okların, g: hardal hale, e: kiremit çerçeve, x: okun kiremit vurgusu (diziler, 0–1; null = hepsi 1 ya da 0).
    apply(d, l, g, e, x) {
      o.n.forEach((n, i) => {
        const p = d ? d[i] : 1, a = g ? g[i] || 0 : 0, r = e ? e[i] || 0 : 0, fo = W.eo(W.sg(p, 0.5, 1));
        o.b[i].style.strokeDashoffset = (1 - W.eio(W.sg(p, 0, 0.65))).toFixed(4);
        o.b[i].style.fillOpacity = fo.toFixed(3);
        o.sh[i].style.opacity = fo.toFixed(3);
        o.t[i].style.opacity = W.eo(W.sg(p, 0.6, 1)).toFixed(3);
        o.h[i].style.opacity = (a * 0.7).toFixed(3);
        o.e[i].style.opacity = r.toFixed(3);
        n.style.transform = 'scale(' + (1 + 0.025 * a + 0.03 * r).toFixed(4) + ')';
      });
      o.l.forEach((y, i) => { const p = l ? l[i] : 1; y.style.strokeDashoffset = (1 - W.eio(p)).toFixed(4); o.a[i].style.opacity = W.sg(p, 0.85, 1).toFixed(3); o.lx[i].style.opacity = (x ? x[i] || 0 : 0).toFixed(3); });
    },
    // Etiket i, ok j çizildikçe belirir.
    etiket(i, p) { o.lab[i].style.opacity = W.sg(p, 0.4, 1).toFixed(3); },
    // Hardal top yalnız oklar üzerinde yürür ve şeklin giriş kenarında bekler; yazının üstüne çıkmaz.
    // keys: [[varış anı, düğüm], ...]; son: topun söndüğü an; kir: 0–1 kiremide dönüş. Dönen dizi: düğüm haleleri.
    tok(t, keys, son, kir = 0, yol = 0.42) {
      const g = N.map(() => 0);
      keys.forEach((k, j) => { const nx = keys[j + 1], ayr = nx ? nx[0] - Math.min(yol, (nx[0] - k[0]) * 0.8) : (son || 1e9); g[k[1]] = Math.max(g[k[1]], Math.min(W.sg(t, k[0] - 0.12, k[0] + 0.06), 1 - W.sg(t, ayr, ayr + 0.2))); });
      let i = 0;
      keys.forEach((k, j) => { if (j && t >= k[0] - Math.min(yol, (k[0] - keys[j - 1][0]) * 0.8)) i = j; });
      const k = keys[i], pr = keys[i - 1];
      let p = R[keys[0][1] + '@'] || [0, 0], op = 1;
      if (pr) {
        const pts = R[pr[1] + '-' + k[1]], yy = Math.min(yol, (k[0] - pr[0]) * 0.8), d0 = k[0] - yy;
        p = yolda(pts, W.eio(W.sg(t, d0, k[0])));
      }
      op *= W.sg(t, keys[0][0] - 0.3, keys[0][0]) * (son ? 1 - W.sg(t, son, son + 0.3) : 1);
      o.tokEl.setAttribute('cx', p[0].toFixed(1)); o.tokEl.setAttribute('cy', p[1].toFixed(1));
      o.tokEl.style.opacity = op.toFixed(3);
      o.tokEl.style.fill = 'color-mix(in srgb, var(--accent) ' + Math.round(kir * 100) + '%, var(--warn))';
      return g;
    },
  };
  return o;
};
