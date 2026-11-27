const { seg, eo, eio, lerp } = kit;
kit.scene('beklenen-ve-cikan', {
  init(kit) {
    this.w = W.win('bc-win', 60, 170, 820, [{ text: '> program çalıştırıldı', c: 'var(--mist)' }, { text: 'Hata yok.', c: 'color-mix(in srgb, var(--ok) 40%, var(--ground))', b: 1 }, { text: 'Sonuç: 190', c: 'var(--warn)', b: 1 }], 44);
    // Butonlar sabit yerde: oynatıcıdaki tıklama alanları (senaryo.json "butonlar") tam üstlerine oturur.
    this.c = W.secenek('bc-ch', ['Evet', 'Her zaman değil'], 60, 690, 380, 104, 44);
    kit.css('.bc-ch-b { font-size:42px } .bc-k { width:380px; height:430px; padding:0 } .bc-k .words { left:0; right:0; bottom:36px; align-items:center }');
    const kart = (cls, x, ad, iw, ix, iy, yazi) => '<div class="paper bc-k ' + cls + '" style="left:' + x + 'px;top:190px">' + W.ikon(kit, cls + '-i', ad, ix, iy, iw) +
      '<div class="words"><p style="font-size:40px;font-weight:700">' + yazi + '</p></div></div>';
    kit.stage.append(kit.h('<div class="ground"><div class="layer bc-cam">' + this.w.markup +
      '<div class="words" style="left:60px;top:528px;width:820px"><p class="big bc-q" style="font-size:52px">Hata mesajı yoksa sonuç doğru mudur?</p></div>' + this.c.markup +
      kart('bc-k1', 1000, 'notebook.png', 250, 65, 56, 'Beklenen çıktı') + kart('bc-k2', 1440, 'table.png', 200, 90, 34, 'Program çıktısı') +
      '<svg class="art bc-ok" viewBox="0 0 1920 1080"><g class="bc-okg"><path d="M1388 380 H1432 M1418 366 L1432 380 L1418 394 M1432 420 H1388 M1402 406 L1388 420 L1402 434" style="fill:none;stroke:var(--main);stroke-width:6;stroke-linecap:round;stroke-linejoin:round"/></g></svg>' +
      '<div class="paper blue bc-lab" style="left:1410px;top:668px;translate:-50% 0;font-size:44px">Karşılaştırılır.</div>' +
      '<div class="paper tag bc-tag">Beklenen ve Çıkan</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    W.tear(kit, kit.stage, 31);
    this.w.bind(kit.stage); this.c.bind(kit.stage);
    Object.assign(this, { cam: q('.bc-cam'), tag: q('.bc-tag'), win: q('.bc-win'), qw: W.split(q('.bc-q')), k1: q('.bc-k1'), k2: q('.bc-k2'), okg: q('.bc-okg'), lab: q('.bc-lab') });
  },
  render(t) {
    const S = 'beklenen-ve-cikan';
    W.kamera(this.cam, S, t);
    W.slip(this.tag, t, -0.4);
    // Program çalışır: satırlar daktilo gibi yazılır, hata mesajı yok.
    W.pop(this.win, t, -0.3, 0.9);
    const a1 = W.an(S, 'ana_01');
    this.w.type(0, seg(t, a1 + 0.1, a1 + 1.1));
    this.w.type(1, seg(t, W.ara(S, 'ana_01', 0.55), W.ara(S, 'ana_01', 0.55) + 0.5));
    this.w.type(2, seg(t, W.bit(S, 'ana_01') - 0.1, W.bit(S, 'ana_01') + 0.5));
    // Soru ve seçenekler; cevaptan sonra doğru buton yeşile döner.
    W.rise(this.qw, t, W.an(S, 'ana_02') - 0.1);
    this.c.apply(t, W.an(S, 'ana_02') + 0.5, W.durak(S, 'e1'), W.devam(S, 'e1'), 1);
    // İki dalda ortak cümle: iki kart kâğıt gibi düşer, aralarında karşılaştırma okları ve etiket belirir.
    const o = W.an(S, 'e1_dogru_02');
    W.slip(this.k1, t, o - 0.3, 0, -140, -5, 0);
    W.slip(this.k2, t, o + 0.05, 0, -140, 5, 0);
    this.okg.style.opacity = eo(seg(t, W.ara(S, 'e1_dogru_02', 0.45), W.ara(S, 'e1_dogru_02', 0.45) + 0.4)).toFixed(3);
    W.pop(this.lab, t, W.ara(S, 'e1_dogru_02', 0.7), 0.8, 'translate(-50%,0)');
    this.lab.style.translate = '0 0';
  },
});
