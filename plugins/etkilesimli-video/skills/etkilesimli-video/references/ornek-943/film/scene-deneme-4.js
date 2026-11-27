const { seg, eo, eio, lerp } = kit;
kit.scene('deneme-4', {
  init(kit) {
    // Şifre kontrolü akış diyagramı. Tıklama alanları altı okun çevresidir (senaryo.json); hatalı ok 5. sıradadır.
    const N = [['pill', 300, 190, 220, 70, 'Başla'], ['para', 300, 310, 320, 84, 'Şifreyi gir'], ['dia', 300, 470, 360, 160, 'Şifre doğru mu?', 27],
      ['doc', 740, 470, 300, 90, 'Hatalı şifre'], ['doc', 300, 690, 320, 90, 'Hesap açıldı'], ['pill', 300, 850, 220, 70, 'Bitir']];
    const L = [{ d: 'M300 225 V266', ah: [300, 266, 'd'] }, { d: 'M300 352 V388', ah: [300, 388, 'd'] }, { d: 'M480 470 H588', ah: [588, 470, 'r'] },
      { d: 'M300 550 V643', ah: [300, 643, 'd'] }, { d: 'M740 506 V690 H462', ah: [462, 690, 'l'] }, { d: 'M300 726 V813', ah: [300, 813, 'd'] }];
    const E = [{ x: 494, y: 426, text: 'Hayır', c: 'var(--accent)' }, { x: 316, y: 570, text: 'Evet', c: 'var(--ok)' }];
    const R = { '0@': [300, 225], '0-1': [[300, 225], [300, 266]], '1-2': [[300, 352], [300, 388]], '2-3': [[480, 470], [588, 470]], '3-4': [[740, 506], [740, 690], [462, 690]] };
    this.f = W.akis('d4-fl', N, L, E, R);
    this.w = W.win('d4-win', 980, 170, 660, [{ text: 'Şifre: 1234' }, { text: 'Hatalı şifre', c: 'color-mix(in srgb, var(--accent) 55%, var(--ground))', b: 1 }, { text: 'Hesap açıldı.', b: 1 }], 44);
    this.d = W.damga('d4-dm', 1130, 466, 'Beklenen: Şifreyi tekrar gir', -5, 36);
    kit.stage.append(kit.h('<div class="ground"><div class="layer d4-cam">' + this.f.markup +
      W.ikon(kit, 'd4-lock', 'lock.png', 1680, 132, 160) + this.w.markup + this.d.markup +
      '<div class="words" style="left:980px;top:600px;width:860px"><p class="big d4-q" style="font-size:54px">Hatalı oka tıklayınız.</p></div>' +
      W.hak('d4-hak', 980, 696) +
      '<div class="paper d4-fb" style="left:980px;top:816px;font-size:38px;font-weight:700;color:var(--ok)">Doğru tespit! Ok hesaba bağlanmış.</div>' +
      '<div class="paper tag d4-tag">Test: 4. Deneme</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    W.tear(kit, kit.stage, 113);
    this.f.bind(kit.stage); this.w.bind(kit.stage); this.d.bind(kit.stage);
    Object.assign(this, { cam: q('.d4-cam'), tag: q('.d4-tag'), win: q('.d4-win'), lock: q('.d4-lock'), qw: W.split(q('.d4-q')), hak: q('.d4-hak'), fb: q('.d4-fb') });
  },
  render(t) {
    const S = 'deneme-4';
    W.kamera(this.cam, S, t);
    W.slip(this.tag, t, -0.4);
    // Akış diyagramı çizilir: Başla, şifre girişi, karar; Hayır ve Evet kolları, Bitir.
    const a15 = W.an(S, 'ana_15'), d0 = a15 - 0.5, st = 0.34;
    const d = [0, 1, 2, 3, 4, 5].map((i) => seg(t, d0 + i * st, d0 + i * st + 0.7));
    const l = [seg(t, d0 + 0.6 * st, d0 + 1.2 * st), seg(t, d0 + 1.6 * st, d0 + 2.2 * st), seg(t, d0 + 2.6 * st, d0 + 3.2 * st), seg(t, d0 + 3.4 * st, d0 + 4.0 * st), seg(t, d0 + 4.2 * st, d0 + 5.0 * st), seg(t, d0 + 4.8 * st, d0 + 5.4 * st)];
    // Yanlış şifre: top Hayır yolundan "Hatalı şifre"ye, oradan hatalı okla "Hesap açıldı"ya gider.
    const a16 = W.an(S, 'ana_16'), du = W.durak(S, 'e5'), dv = W.devam(S, 'e5');
    W.pop(this.win, t, a16 - 0.5, 0.9);
    this.w.type(0, seg(t, a16 + 0.1, a16 + 0.8));
    const t1 = W.ara(S, 'ana_16', 0.45), t2 = W.ara(S, 'ana_16', 0.8);
    const keys = [[a16 + 0.1, 0], [a16 + 0.5, 1], [a16 + 0.9, 2], [t1, 3], [t2, 4]];
    const g = this.f.tok(t, keys, du - 0.4);
    this.w.type(1, seg(t, t1 - 0.1, t1 + 0.5));
    this.w.type(2, seg(t, t2 - 0.1, t2 + 0.5));
    this.d.bas(t, W.bit(S, 'ana_16') + 0.4);
    // Durak; cevaptan sonra hatalı ok kalın kiremit çizgiye döner.
    const x = [0, 0, 0, 0, eo(seg(t, dv, dv + 0.4)), 0];
    this.f.apply(d, l, g, null, x);
    this.f.etiket(0, l[2]); this.f.etiket(1, l[3]);
    W.rise(this.qw, t, W.an(S, 'ana_17') - 0.1);
    W.slip(this.hak, t, W.an(S, 'ana_17') + 0.3, -40, 0, -1.5, 0);
    W.slip(this.fb, t, dv + 0.1, -40, 0, -1.5);
    // Güvenlik açığı: açık asma kilit belirir.
    W.pop(this.lock, t, W.an(S, 'ana_19') + 0.1, 0.6, 'rotate(' + (-4 + 2 * Math.sin(Math.max(0, t) * 0.9)).toFixed(2) + 'deg)');
  },
});
