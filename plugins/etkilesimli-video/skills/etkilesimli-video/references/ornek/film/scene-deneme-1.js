const { seg, eo, eio, lerp } = kit;
Object.assign(W, {
  // Koyu "Program Çıktısı" penceresi; satırlar soldan sağa harf harf açılır.
  win(cls, x, y, w, lines) {
    const o = {
      markup: '<div class="paper navy ' + cls + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;padding:0 0 30px">' +
        '<div style="display:flex;align-items:center;gap:12px;padding:22px 34px 18px;border-bottom:3px solid color-mix(in srgb, var(--ground) 14%, transparent)"><i style="width:18px;height:18px;border-radius:50%;background:var(--accent)"></i><i style="width:18px;height:18px;border-radius:50%;background:var(--warn)"></i><i style="width:18px;height:18px;border-radius:50%;background:var(--ok)"></i><span style="margin-left:14px;font-size:30px;font-weight:600;color:var(--mist)">Program Çıktısı</span></div>' +
        '<div style="padding:20px 36px 0;display:flex;flex-direction:column;gap:10px">' + lines.map((l) => '<div class="' + cls + '-ln" style="position:relative;font-size:40px;line-height:1.35;font-weight:' + (l.b ? 700 : 500) + ';color:' + (l.c || 'var(--ground)') + '"><span class="' + cls + '-tx num" style="display:inline-block;white-space:pre-wrap">' + l.text + '</span></div>').join('') + '</div></div>',
      bind(root) { o.el = root.querySelector('.' + cls); o.tx = [...root.querySelectorAll('.' + cls + '-tx')]; o.ln = [...root.querySelectorAll('.' + cls + '-ln')]; },
      type(i, p) {
        const n = o.tx[i].textContent.length, f = p >= 1 ? 1 : Math.floor(p * n) / n;
        o.tx[i].style.clipPath = 'inset(-12px ' + ((1 - f) * 100).toFixed(2) + '% -12px 0)';
        o.ln[i].style.opacity = p > 0 ? 1 : 0;
      },
    };
    return o;
  },
  // İki seçenekli buton sırası. Durakta halka nefes alır; cevaptan sonra doğru buton yeşile döner.
  // Butonlar sabit yerde ve 300×104 boyutundadır: oynatıcıdaki tıklama alanları tam üstlerine oturur.
  choice(cls, A, B, x, y) {
    const btn = (s) => '<div class="paper navy btn ' + cls + '-b" style="position:relative;box-sizing:border-box;width:300px;height:104px;padding:0;display:flex;align-items:center;justify-content:center"><i class="' + cls + '-ok" style="position:absolute;inset:0;clip-path:var(--torn);background:var(--ok);opacity:0"></i><span style="position:relative">' + s + '</span>' +
      '<svg class="' + cls + '-ck" viewBox="-30 -30 60 60" style="position:absolute;right:-26px;top:-26px;width:60px;height:60px;overflow:visible;opacity:0"><circle r="26" style="fill:var(--ground);stroke:var(--ok);stroke-width:5"/><path d="M-12 1 L-3 10 L13 -9" style="fill:none;stroke:var(--ok);stroke-width:7;stroke-linecap:round;stroke-linejoin:round"/></svg></div>';
    const o = {
      markup: '<div class="' + cls + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;display:flex;gap:44px"><div class="' + cls + '-ring" style="position:absolute;inset:-16px -28px;border:5px solid var(--main);border-radius:28px;opacity:0"></div>' + btn(A) + btn(B) + '</div>',
      bind(root) { const qa = (s) => [...root.querySelectorAll('.' + cls + s)]; Object.assign(o, { b: qa('-b'), ok: qa('-ok'), ck: qa('-ck'), ring: root.querySelector('.' + cls + '-ring') }); },
      apply(t, tIn, tStop, tAns, right) {
        o.b.forEach((b, i) => {
          W.slip(b, t, tIn + i * 0.3, 0, 40, i ? 2 : -2, 0);
          const win = i === right, a = eo(seg(t, tAns, tAns + 0.4));
          b.style.opacity = (parseFloat(b.style.opacity) * (win ? 1 : lerp(1, 0.4, a))).toFixed(3);
          if (win) b.style.transform += ' scale(' + (1 + 0.08 * Math.sin(Math.PI * seg(t, tAns, tAns + 0.6))).toFixed(4) + ')';
          o.ok[i].style.opacity = win ? a.toFixed(3) : 0;
          W.pop(o.ck[i], t, tAns + 0.25, 0.3);
          if (!win) o.ck[i].style.opacity = 0;
        });
        W.ring(o.ring, t, tStop, tAns);
      },
    };
    return o;
  },
});
kit.scene('deneme-1', {
  init(kit) {
    this.f = W.flow(kit, 'd1-fl', 60, 150, 0.8);
    this.w = W.win('d1-win', 880, 150, 960, [{ text: 'Not1 = 60   Not2 = 70   Not3 = 80' }, { text: 'Ortalama: 156,67 – Geçti', c: 'var(--warn)', b: 1 }]);
    this.c = W.choice('d1-ch', 'Doğru', 'Hatalı', 880, 650);
    const tick = (v, lab) => '<path d="M' + (40 + v * 4) + ' 130 V150" style="stroke:var(--second);stroke-width:4"/>' + (lab ? '' : '');
    const lab = (v, s, cls, c) => '<div class="' + (cls || '') + '" style="position:absolute;left:' + (40 + v * 4 - 70) + 'px;width:140px;text-align:center;top:' + (c ? 34 : 168) + 'px;font-size:30px;font-weight:' + (c ? 700 : 500) + ';color:' + (c || 'var(--slate)') + '">' + s + '</div>';
    kit.stage.append(kit.h('<div class="ground"><div class="layer d1-cam"><div class="d1-flw" style="position:absolute;inset:0;transform-origin:420px 540px">' + this.f.markup + '</div>' + this.w.markup +
      '<div class="words" style="left:880px;top:520px;width:960px"><p class="big d1-q" style="font-size:58px">Bu sonuç doğru mu?</p></div>' + this.c.markup +
      '<div class="paper d1-nl" style="left:70px;top:430px;width:760px;height:250px;padding:0"><div style="position:absolute;inset:0">' +
        '<svg viewBox="0 0 760 250" style="position:absolute;inset:0;width:760px;height:250px;overflow:visible"><rect class="d1-rng" x="280" y="118" width="80" height="44" rx="8" style="fill:var(--glow)"/><path d="M40 140 H720" style="stroke:var(--second);stroke-width:5;stroke-linecap:round"/>' + tick(0) + tick(50) + tick(100) + tick(150) +
          '<path class="d1-hund" d="M440 70 V200" style="stroke:var(--main);stroke-width:5;stroke-dasharray:12 10"/>' +
          [60, 70, 80].map((v) => '<circle class="d1-dot" cx="' + (40 + v * 4) + '" cy="140" r="11" style="fill:var(--second)"/>').join('') +
          '<g class="d1-pin-r" transform="translate(667 140)"><path d="M0 0 L-14 -40 H14 Z" style="fill:var(--accent)"/><circle cy="-44" r="18" style="fill:var(--accent)"/><path d="M-8 -52 L8 -36 M8 -52 L-8 -36" style="stroke:var(--ground);stroke-width:5;stroke-linecap:round"/></g>' +
          '<g class="d1-pin-g" transform="translate(320 140)"><path d="M0 0 L-14 -40 H14 Z" style="fill:var(--ok)"/><circle cy="-44" r="18" style="fill:var(--ok)"/></g></svg>' +
        lab(0, '0') + lab(50, '50') + lab(100, '100', 'd1-l100') + lab(150, '150') + lab(156.67, '156,67', 'd1-lr', 'var(--accent)') + lab(70, '70', 'd1-lg', 'var(--ok)') +
      '</div></div>' +
      '<div class="paper tag d1-tag">Test: 1. Deneme</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    W.tear(kit, kit.stage, 47);
    this.f.bind(kit.stage); this.w.bind(kit.stage); this.c.bind(kit.stage);
    // Çıktı satırının üzerine çizilecek kırmızı el çizgisi
    const ln = this.w.ln[1];
    ln.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 500 40" preserveAspectRatio="none" style="position:absolute;left:-8px;top:12px;width:520px;height:36px;overflow:visible"><path class="d1-strike" pathLength="1" d="M4 26 Q140 12 260 20 T496 10" style="fill:none;stroke:var(--accent);stroke-width:7;stroke-linecap:round;stroke-dasharray:1 1"/></svg>');
    Object.assign(this, { cam: q('.d1-cam'), flw: q('.d1-flw'), tag: q('.d1-tag'), win: q('.d1-win'), qw: W.split(q('.d1-q')), nl: q('.d1-nl'), rng: q('.d1-rng'), hund: q('.d1-hund'), dots: qa('.d1-dot'), pr: q('.d1-pin-r'), pg: q('.d1-pin-g'), l100: q('.d1-l100'), lr: q('.d1-lr'), lg: q('.d1-lg'), strike: q('.d1-strike') });
  },
  render(t) {
    t = W.zaman('deneme-1', t);   // seslendirme zamanı → çizim zamanı
    W.push(this.cam, t, 34, 0.018);
    W.slip(this.tag, t, -0.4);
    W.pop(this.win, t, -0.3, 0.9);
    this.w.type(0, seg(t, 3.0, 5.2));
    this.w.type(1, seg(t, 12.0, 13.4));
    // Veri Başla'dan Bitir'e adım adım ilerler (156,67 ≥ 50, Evet kolu).
    this.f.apply(null, null, this.f.run(t, 6.4, true));
    W.rise(this.qw, t, 15.0);
    this.c.apply(t, 16.0, 20.0, 23.0, 1);
    // Açıklama: notlar 60–80 arasında; 156,67 bu aralığın çok dışında; beklenen 70.
    const fo = eio(seg(t, 23.9, 24.45));   // şerit gelmeden diyagram tamamen kaybolur
    this.flw.style.opacity = lerp(1, 0, fo).toFixed(3);   // şerit varken arkadaki diyagram görünmez
    this.flw.style.transform = 'scale(' + lerp(1, 0.96, fo).toFixed(4) + ')';
    W.slip(this.nl, t, 24.5, 0, 60, -1.2);
    this.hund.style.opacity = eo(seg(t, 25.2, 25.6)).toFixed(3);
    this.l100.style.opacity = (0.55 + 0.45 * eo(seg(t, 25.2, 25.6))).toFixed(3);
    this.dots.forEach((d, i) => { const e = W.eob(seg(t, 25.9 + i * 0.25, 26.4 + i * 0.25), 2); d.setAttribute('r', (11 * e).toFixed(2)); });
    this.rng.style.opacity = eo(seg(t, 26.7, 27.2)).toFixed(3);
    const pr = W.eob(seg(t, 27.3, 27.9), 1.8), pg = W.eob(seg(t, 30.0, 30.6), 1.8);
    this.pr.setAttribute('transform', 'translate(667 140) scale(' + pr.toFixed(4) + ')');
    this.lr.style.opacity = eo(seg(t, 27.6, 28)).toFixed(3);
    this.strike.style.strokeDashoffset = (1 - eio(seg(t, 28.0, 28.7))).toFixed(4);
    this.strike.style.opacity = t >= 28.0 ? 1 : 0;   // çizilmeden önce uçtaki yuvarlak nokta görünmesin
    this.pg.setAttribute('transform', 'translate(320 140) scale(' + pg.toFixed(4) + ')');
    this.lg.style.opacity = eo(seg(t, 30.3, 30.7)).toFixed(3);
  },
});