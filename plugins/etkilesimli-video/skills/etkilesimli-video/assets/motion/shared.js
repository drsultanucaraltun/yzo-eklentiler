// YZO kâğıt dünyası: yırtık kenarlı kâğıtlar, kelime kelime gelen yazılar, yavaş kamera.
// Bu dosya Motion filminde modules/shared.js olarak yazılır; zamanla.py'nin ürettiği W.SAHNE bloğu EN SONA eklenir.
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
  // Seçenek butonları (iki ya da daha çok). Butonlar SABİT yerde ve w×h boyutundadır; oynatıcıdaki tıklama alanları
  // tam üstlerine oturur. o.konumlar senaryo.json'daki "butonlar" alanına aynen yazılır.
  // apply(t, gelis, durak, devam, dogru): durakta halka nefes alır; devam anında doğru buton yeşile döner.
  secenek(cls, etiketler, x, y, w = 300, h = 104, ara = 44) {
    const btn = (s) => '<div class="paper navy btn ' + cls + '-b" style="position:relative;box-sizing:border-box;width:' + w + 'px;height:' + h + 'px;padding:0;display:flex;align-items:center;justify-content:center"><i class="' + cls + '-ok" style="position:absolute;inset:0;clip-path:var(--torn);background:var(--ok);opacity:0"></i><span style="position:relative">' + s + '</span>' +
      '<svg class="' + cls + '-ck" viewBox="-30 -30 60 60" style="position:absolute;right:-26px;top:-26px;width:60px;height:60px;overflow:visible;opacity:0"><circle r="26" style="fill:var(--ground);stroke:var(--ok);stroke-width:5"/><path d="M-12 1 L-3 10 L13 -9" style="fill:none;stroke:var(--ok);stroke-width:7;stroke-linecap:round;stroke-linejoin:round"/></svg></div>';
    const o = {
      konumlar: etiketler.map((s, i) => ({ x: x + i * (w + ara), y, w, h, ad: s })),
      markup: '<div class="' + cls + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;display:flex;gap:' + ara + 'px"><div class="' + cls + '-ring" style="position:absolute;inset:-16px -28px;border:5px solid var(--main);border-radius:28px;opacity:0"></div>' + etiketler.map(btn).join('') + '</div>',
      bind(root) { const qa = (s) => [...root.querySelectorAll('.' + cls + s)]; Object.assign(o, { b: qa('-b'), ok: qa('-ok'), ck: qa('-ck'), ring: root.querySelector('.' + cls + '-ring') }); },
      apply(t, tIn, tStop, tAns, right) {
        o.b.forEach((b, i) => {
          W.slip(b, t, tIn + i * 0.3, 0, 40, i % 2 ? 2 : -2, 0);
          const win = i === right, a = W.eo(W.sg(t, tAns, tAns + 0.4));
          b.style.opacity = (parseFloat(b.style.opacity) * (win ? 1 : W.lp(1, 0.4, a))).toFixed(3);
          if (win) b.style.transform += ' scale(' + (1 + 0.08 * Math.sin(Math.PI * W.sg(t, tAns, tAns + 0.6))).toFixed(4) + ')';
          o.ok[i].style.opacity = win ? a.toFixed(3) : 0;
          W.pop(o.ck[i], t, tAns + 0.25, 0.3);
          if (!win) o.ck[i].style.opacity = 0;
        });
        W.ring(o.ring, t, tStop, tAns);
      },
    };
    return o;
  },
};

// ---- Seslendirme zamanları ----
// Sahneler sabit saniye yazmaz; olayları cümlelere bağlar: W.an('sahne', 'ana_03') o cümlenin sahne içindeki
// başlama anıdır. Kayıtlar değişince zamanla.py yeniden çalışır, yalnızca en alttaki W.SAHNE bloğu ve
// scenes.json süreleri güncellenir; sahne kodu değişmez.
W.SAHNE = W.SAHNE || {};
W._s = (sid) => { const s = W.SAHNE[sid]; if (!s) throw new Error('W.SAHNE içinde sahne yok: ' + sid); return s; };
W._c = (sid, cid) => { const a = W._s(sid).an[cid]; if (!a) throw new Error(sid + ' sahnesinde cümle yok: ' + cid); return a; };
W.an = (sid, cid) => W._c(sid, cid)[0];                                   // cümle başlar
W.bit = (sid, cid) => W._c(sid, cid)[1];                                  // cümle biter
W.ara = (sid, cid, f) => { const a = W._c(sid, cid); return a[0] + (a[1] - a[0]) * f; };   // cümlenin içinden bir an (0–1)
W._d = (sid, eid) => { const d = W._s(sid).durak[eid]; if (!d) throw new Error(sid + ' sahnesinde etkileşim yok: ' + eid); return d; };
W.durak = (sid, eid) => W._d(sid, eid)[0];                                // video burada durur
W.devam = (sid, eid) => W._d(sid, eid)[1];                                // cevaptan sonra buradan sürer
W.sure = (sid) => W._s(sid).dur;
W.kamera = (el, sid, t) => W.push(el, t, W._s(sid).dur, W._s(sid).kam);   // oynatıcı da aynı itmeyi uygular

// (zamanla.py çıktısı: zaman/film-zaman.js içeriği buraya, dosyanın sonuna yapıştırılır)
