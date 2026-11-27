const { seg, eo, eio, lerp } = kit;
Object.assign(W, {
  // Düşünce kartı simgeleri (merkez 0,0; yarıçap 54).
  badge(kind) {
    if (kind === 'x') return '<circle r="54" style="fill:var(--accent)"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" style="stroke:var(--ground);stroke-width:12;stroke-linecap:round"/>';
    if (kind === 'q') return '<circle r="54" style="fill:var(--warn)"/><path d="M-17 -16 Q-17 -36 1 -36 Q19 -36 19 -19 Q19 -6 4 1 Q-1 5 -1 14" style="fill:none;stroke:var(--second);stroke-width:11;stroke-linecap:round;stroke-linejoin:round"/><circle cx="-1" cy="31" r="7" style="fill:var(--second)"/>';
    return '<circle r="54" style="fill:var(--violet)"/><path d="M26 -12 A28 28 0 1 1 6 -27" style="fill:none;stroke:var(--ground);stroke-width:10;stroke-linecap:round"/><path d="M-6 -40 L10 -27 L-4 -13" style="fill:none;stroke:var(--ground);stroke-width:10;stroke-linecap:round;stroke-linejoin:round"/>';
  },
});
kit.scene('deneme-2', {
  init(kit) {
    this.f = W.flow(kit, 'd2-fl', 60, 150, 0.8);
    this.w = W.win('d2-win', 880, 150, 960, [{ text: 'Not1 = 20   Not2 = 30   Not3 = 40' }, { text: 'Ortalama: 63,33 – Geçti', c: 'var(--warn)', b: 1 }]);
    const card = (k, s) => '<div class="paper d2-card" style="position:relative;box-sizing:border-box;height:176px;padding:26px 36px 26px 196px;display:flex;align-items:center"><i class="d2-cv" style="position:absolute;inset:0;clip-path:var(--torn);background:var(--second)"></i>' +
      '<svg viewBox="-60 -60 120 120" style="position:absolute;left:42px;top:50%;margin-top:-60px;width:120px;height:120px;overflow:visible">' + W.badge(k) + '</svg>' +
      '<div class="d2-ct" style="position:relative;font-size:44px;font-weight:700;line-height:1.2">' + s + '</div>' +
      '<div class="d2-cq" style="position:absolute;left:196px;right:60px;top:50%;margin-top:-10px;display:flex;gap:16px"><i style="height:20px;width:38%;border-radius:10px;background:color-mix(in srgb, var(--ground) 30%, transparent)"></i><i style="height:20px;width:22%;border-radius:10px;background:color-mix(in srgb, var(--ground) 30%, transparent)"></i><i style="height:20px;width:14%;border-radius:10px;background:color-mix(in srgb, var(--ground) 30%, transparent)"></i></div></div>';
    let sheets = '';
    for (let i = 0; i < 5; i++) sheets += '<g transform="translate(' + (150 + i * 118) + ' 860) rotate(' + [-4, 2, -2, 3, -1][i] + ')"><rect x="-46" y="-66" width="100" height="140" rx="4" style="fill:rgba(0,0,0,.09)"/><rect x="-50" y="-70" width="100" height="140" rx="4" style="fill:var(--paper);stroke:var(--mist);stroke-width:3"/><path d="M-32 -44 H30 M-32 -24 H18 M-32 -4 H26 M-32 16 H8" style="stroke:var(--mist);stroke-width:7;stroke-linecap:round"/>' +
      '<g transform="translate(24 44)"><g class="d2-bad"><circle r="19" style="fill:var(--accent)"/><path d="M-7 -7 L7 7 M7 -7 L-7 7" style="stroke:var(--ground);stroke-width:5;stroke-linecap:round"/></g><g class="d2-good"><circle r="19" style="fill:var(--ok)"/><path d="M-8 0 L-2 7 L9 -7" style="fill:none;stroke:var(--ground);stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/></g></g></g>';
    kit.stage.append(kit.h('<div class="ground"><div class="layer d2-cam"><div class="d2-flw" style="position:absolute;inset:0;transform-origin:420px 540px">' + this.f.markup + '</div>' +
      '<div class="d2-ww" style="position:absolute;inset:0;transform-origin:880px 150px">' + this.w.markup +
        '<div class="d2-stamp" style="position:absolute;left:1180px;top:408px;padding:12px 30px 14px;border:7px solid var(--accent);border-radius:14px;color:var(--accent);font-size:48px;font-weight:700;background:color-mix(in srgb, var(--ground) 88%, transparent)">Beklenen: 30 – Kaldı</div></div>' +
      '<svg class="art d2-after" viewBox="0 0 1920 1080">' + sheets +
        '<g transform="translate(800 860)"><circle r="74" style="fill:var(--paper);stroke:var(--second);stroke-width:9"/><path d="M0 -60 V-50 M60 0 H50 M0 60 V50 M-60 0 H-50" style="stroke:var(--steel);stroke-width:6;stroke-linecap:round"/><path class="d2-hh" d="M0 6 V-34" style="stroke:var(--second);stroke-width:9;stroke-linecap:round"/><path class="d2-mh" d="M0 8 V-54" style="stroke:var(--main);stroke-width:6;stroke-linecap:round"/><circle r="8" style="fill:var(--second)"/></g></svg>' +
      '<div class="words" style="left:80px;top:570px;width:840px"><p class="big d2-q" style="font-size:56px">Test edilmeden kullanılsaydı ne olurdu?</p></div>' +
      '<div class="d2-ring" style="position:absolute;left:984px;top:166px;width:886px;height:652px;border:5px solid var(--main);border-radius:30px;opacity:0"></div>' +
      '<div class="words" style="left:1010px;top:190px;width:834px;gap:34px">' + card('x', 'Kalan öğrenci geçmiş görünür') + card('q', 'Yanlış bilgilendirme') + card('l', 'Tüm hesaplar yeniden yapılır') + '</div>' +
      '<div class="paper tag d2-tag">Test: 2. Deneme</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    W.tear(kit, kit.stage, 59);
    this.f.bind(kit.stage); this.w.bind(kit.stage);
    Object.assign(this, { cam: q('.d2-cam'), flw: q('.d2-flw'), ww: q('.d2-ww'), tag: q('.d2-tag'), win: q('.d2-win'), stamp: q('.d2-stamp'), qw: W.split(q('.d2-q')), ring: q('.d2-ring'),
      cards: qa('.d2-card'), cv: qa('.d2-cv'), ct: qa('.d2-ct'), cq: qa('.d2-cq'), after: q('.d2-after'), bad: qa('.d2-bad'), good: qa('.d2-good'), hh: q('.d2-hh'), mh: q('.d2-mh') });
  },
  render(t) {
    t = W.zaman('deneme-2', t);   // seslendirme zamanı → çizim zamanı
    W.push(this.cam, t, 65, 0.015);
    W.slip(this.tag, t, -0.4);
    W.pop(this.win, t, -0.3, 0.9);
    this.w.type(0, seg(t, 2.6, 4.6));
    this.w.type(1, seg(t, 10.6, 12.0));
    // 63,33 ≥ 50: Evet kolu. Ardından olması gereken yol (Kaldı) kısa süre parlar.
    const g = this.f.run(t, 5.0, true), k = Math.min(seg(t, 17.4, 17.8), 1 - seg(t, 20.2, 20.7));
    g[5] = Math.max(g[5], k); g[4] = g[4] * (1 - k);
    this.f.apply(null, null, g);
    // Damga iner: büyükten küçüğe, hafif ezilip yerleşir.
    const sp = seg(t, 14.0, 14.45), land = seg(t, 14.45, 14.75);
    const sc = sp < 1 ? lerp(1.22, 1, W.ei(sp)) : 1 + 0.08 * Math.sin(Math.PI * land) * (1 - land);
    this.stamp.style.opacity = eo(seg(t, 14.0, 14.2)).toFixed(3);
    this.stamp.style.transform = 'rotate(-5deg) scale(' + sc.toFixed(4) + ',' + (sp < 1 ? sc : 1 - 0.1 * Math.sin(Math.PI * land)).toFixed(4) + ')';
    // Yeniden düzen: diyagram çekilir, pencere sola taşınır, kartlar sağa gelir.
    const mv = eio(seg(t, 21.0, 22.4));
    this.flw.style.opacity = (1 - eo(seg(t, 20.8, 21.6))).toFixed(3);
    this.flw.style.transform = 'translateX(' + (-120 * mv).toFixed(1) + 'px)';
    this.ww.style.transform = 'translate(' + (-800 * mv).toFixed(1) + 'px,' + (60 * mv).toFixed(1) + 'px) scale(' + lerp(1, 0.86, mv).toFixed(4) + ')';
    W.rise(this.qw, t, 22.6);
    const flips = [30.0, 34.0, 38.6];
    this.cards.forEach((c, i) => {
      W.slip(c, t, 23.6 + i * 0.3, 70, 0, 1.5, 0);
      const p = seg(t, flips[i], flips[i] + 0.6), open = p >= 0.5;
      c.style.transform += ' scaleX(' + Math.max(0.02, Math.abs(Math.cos(Math.PI * p))).toFixed(4) + ')';
      this.cv[i].style.opacity = open ? 0 : 1;
      this.cq[i].style.opacity = open ? 0 : 1;
      this.ct[i].style.opacity = open ? 1 : 0;
    });
    W.ring(this.ring, t, 28.0, 30.0);
    // Seslendirme S07: karneler tek tek düzeltilir, saat hızla döner.
    this.after.style.opacity = eo(seg(t, 39.2, 40.0)).toFixed(3);
    this.bad.forEach((b, i) => { const fx = seg(t, 42 + i * 1.7, 42.4 + i * 1.7); b.style.opacity = (1 - fx).toFixed(3); this.good[i].style.opacity = fx.toFixed(3); });
    const s = Math.max(0, t - 39.2), sp2 = s < 14 ? s : 14 + (s - 14) * 0.2;
    this.mh.setAttribute('transform', 'rotate(' + (sp2 * 140).toFixed(1) + ')');
    this.hh.setAttribute('transform', 'rotate(' + (sp2 * 12).toFixed(1) + ')');
  },
});