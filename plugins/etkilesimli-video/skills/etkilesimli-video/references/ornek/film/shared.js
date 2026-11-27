// Kâğıt dünyası: yırtık kenarlı kâğıtlar, kelime kelime gelen yazılar, yavaş kamera.
window.W = {
  c01: (x) => Math.max(0, Math.min(1, x)),
  sg: (t, a, b) => W.c01((t - a) / (b - a)),
  lp: (a, b, p) => a + (b - a) * p,
  eo: (x) => 1 - Math.pow(1 - x, 3),
  ei: (x) => x * x * x,
  eio: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  eob: (x, s = 1.6) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2)),
  // Yırtık kenar: kenarlar boyunca tohumlu küçük sapmalar; kutu yazıyla büyür, kenar ona uyar.
  torn(kit, seed) {
    const r = kit.rng(seed), j = () => (0.6 + r() * 4.2).toFixed(1), p = [];
    for (let i = 0; i <= 28; i++) p.push((i / 28 * 100).toFixed(2) + '% ' + j() + 'px');
    for (let i = 1; i < 9; i++) p.push('calc(100% - ' + j() + 'px) ' + (i / 9 * 100).toFixed(2) + '%');
    for (let i = 28; i >= 0; i--) p.push((i / 28 * 100).toFixed(2) + '% calc(100% - ' + j() + 'px)');
    for (let i = 8; i > 0; i--) p.push(j() + 'px ' + (i / 9 * 100).toFixed(2) + '%');
    return 'polygon(' + p.join(',') + ')';
  },
  tear(kit, root, seed) { root.querySelectorAll('.paper').forEach((e, i) => e.style.setProperty('--torn', W.torn(kit, seed + i * 13))); },
  // Bir satırı kelimelerine ayırır; işaretlemede metin tek parça kalır.
  split(el) {
    const ws = el.textContent.split(' ');
    el.textContent = '';
    return ws.map((w, i) => { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; el.append(s); if (i < ws.length - 1) el.append(' '); return s; });
  },
  // Kelimeler aşağıdan 110 ms arayla yükselir.
  rise(spans, t, t0, st = 0.11) {
    spans.forEach((s, i) => { const p = W.eo(W.sg(t, t0 + i * st, t0 + i * st + 0.5)); s.style.opacity = p.toFixed(3); s.style.transform = 'translateY(' + ((1 - p) * 30).toFixed(1) + 'px)'; });
  },
  // Kâğıt yerine kayar, hafif döner, yerleşir; sonra 2 px/sn süzülür.
  slip(el, t, t0, dx = -70, dy = 0, rot = -2.5, creep = 2) {
    const e = W.eob(W.sg(t, t0, t0 + 0.65), 1.5), f = W.eo(W.sg(t, t0, t0 + 0.3)), cr = Math.max(0, t - t0) * creep;
    el.style.opacity = f.toFixed(3);
    el.style.transform = 'translate(' + ((1 - e) * dx + cr).toFixed(1) + 'px,' + ((1 - e) * dy).toFixed(1) + 'px) rotate(' + ((1 - e) * rot).toFixed(2) + 'deg)';
  },
  // Büyüyerek gelir ve hafifçe nefes alır.
  pop(el, t, t0, from = 0.75, extra = '') {
    const e = W.eob(W.sg(t, t0, t0 + 0.55), 1.7), f = W.eo(W.sg(t, t0, t0 + 0.25)), b = 1 + 0.008 * Math.sin(2 * Math.PI * Math.max(0, t - t0) / 3);
    el.style.opacity = f.toFixed(3);
    el.style.transform = extra + ' scale(' + (W.lp(from, 1, e) * b).toFixed(4) + ')';
  },
  fade(el, t, t0, d = 0.45) { el.style.opacity = W.eo(W.sg(t, t0, t0 + d)).toFixed(3); },
  // Sahne boyunca yavaş itme.
  push(el, t, dur, amt = 0.018) { el.style.transform = 'scale(' + (1 + amt * W.eio(W.c01(t / dur))).toFixed(5) + ')'; },
  // Durak halkası: dokunulacak yeri gösteren yavaş genişleyen halka (1,6 sn).
  ring(el, t, t0, t1) {
    const on = t >= t0 && t < t1, q = (((t - t0) / 1.6) % 1 + 1) % 1;
    el.style.opacity = on ? ((1 - q) * 0.55).toFixed(3) : 0;
    el.style.transform = 'scale(' + (1 + q * 0.12).toFixed(4) + ')';
  },
};
// Seslendirme zaman tablosu: her sahne için [çizim zamanı, seslendirmeye göre zaman] çapaları (sn).
// Sahneler seslendirme zamanını bu çapalarla parça parça doğrusal olarak çizim zamanına çevirir (W.zaman);
// seslendirme değişince (ör. seslendirme görevlisinin kaydı) yalnızca bu tablo ve sahne süreleri güncellenir.
W.TT = {"giris":[[0,0],[3.39,1.6],[11.06,10.7],[17.41,17.05],[20,22.25]],"not-hesaplayici":[[0,0],[0.3,0.3],[2.5,2.5],[7.5,8.52],[10.85,13.14],[13.15,17.08],[16.58,21.86],[24.32,31.92],[28.5,37.38],[32.32,41.44],[35,47.32]],"deneme-1":[[0,0],[0.3,0.3],[2.29,2.88],[12,12.59],[18.01,19.05],[20,21.7],[23,24.7],[34,39.3]],"deneme-2":[[0,0],[0.3,0.3],[2.27,2.72],[10.6,11.05],[15.75,17.47],[18.81,20.85],[22,24.23],[26.18,29.65],[28,33.9],[30,36.2],[34,40.2],[38.6,44.8],[44.88,51.08],[51.27,57.54],[56.64,63.04],[65,72.88]],"deneme-3":[[0,0],[0.3,0.3],[2.3,2.64],[10.5,10.84],[16.13,17.38],[17,25.11],[20,28.11],[34,42.11]],"hata-nerede":[[0,0],[0.3,0.3],[2,2],[5.22,6.34],[8.66,10.56],[13,14.9],[16.9,19.1],[19.02,22.08],[23.63,27.66],[30,34.94]],"dusunelim":[[0,0],[0.3,0.3],[2,2],[7.27,8.06],[11.9,12.69],[17.81,18.75],[23.35,24.29],[28.65,29.59],[36,36.94]]};
W.zaman = function (id, t) {
  const c = W.TT[id];
  if (!c || t <= c[0][1]) return t;
  for (let i = 1; i < c.length; i++) if (t <= c[i][1]) { const a = c[i - 1], b = c[i]; return a[0] + (t - a[1]) * (b[0] - a[0]) / Math.max(1e-6, b[1] - a[1]); }
  const z = c[c.length - 1];
  return z[0] + (t - z[1]);
};