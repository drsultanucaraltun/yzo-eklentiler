const { seg, eo, eio, lerp } = kit;
kit.scene('deneme-1', {
  init(kit) {
    this.a = W.algo('d1-al', 60, 290, 820, [{ text: '1. Başla.', h: 72 }, { text: '2. Tutarı gir.', h: 72 }, { text: '3. İndirimli = Tutar − 10 hesapla.', h: 72 }, { text: '4. İndirimli tutarı yazdır.', h: 72 }, { text: '5. Bitir.', h: 72 }], 36);
    this.w = W.win('d1-win', 1000, 170, 620, [{ text: 'Tutar: 200' }, { text: 'İndirimli: ?', alt: 'İndirimli: 190', altc: 'var(--warn)' }], 44);
    this.d = W.damga('d1-dm', 1290, 418, 'Beklenen: 180', -6, 40);
    // Butonlar sabit yerde: oynatıcıdaki tıklama alanları (senaryo.json "butonlar") tam üstlerine oturur.
    this.c = W.secenek('d1-ch', ['180 TL', '190 TL'], 1000, 640);
    kit.stage.append(kit.h('<div class="ground"><div class="layer d1-cam">' +
      '<div class="paper blue d1-lab" style="left:60px;top:176px;font-size:40px">Kantin: %10 öğrenci indirimi</div>' + this.a.markup +
      '<div class="d1-calc" style="position:absolute;left:1664px;top:150px;width:176px;height:272px">' + W.ikon(kit, 'd1-calci', 'calculator.png', 0, 0, 176) +
      // Görselin ekranındaki eski sayı (70) bu örnekle çelişmesin diye ekran boş gösterilir.
      '<svg class="art" viewBox="0 0 176 272"><polygon points="33,44 136,34 136,74 34,84" style="fill:var(--ground)"/></svg></div>' + this.w.markup + this.d.markup +
      '<div class="words" style="left:1000px;top:528px;width:840px"><p class="big d1-q" style="font-size:56px">Program ne yazdırır?</p></div>' + this.c.markup +
      '<div class="paper tag d1-tag">Test: 1. Deneme</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    W.tear(kit, kit.stage, 53);
    this.a.bind(kit.stage); this.w.bind(kit.stage); this.d.bind(kit.stage); this.c.bind(kit.stage);
    Object.assign(this, { cam: q('.d1-cam'), tag: q('.d1-tag'), lab: q('.d1-lab'), win: q('.d1-win'), calc: q('.d1-calc'), qw: W.split(q('.d1-q')) });
  },
  render(t) {
    const S = 'deneme-1';
    W.kamera(this.cam, S, t);
    W.slip(this.tag, t, -0.4);
    // Durum etiketi ve algoritma: satırlar sırayla yazılır.
    const a3 = W.an(S, 'ana_03');
    W.slip(this.lab, t, a3 - 0.2, -60, 0, -2);
    W.slip(this.a.el, t, a3 + 0.3, -60, 0, -1.5, 0);
    for (let i = 0; i < 5; i++) this.a.yaz(i, seg(t, a3 + 0.7 + i * 0.4, a3 + 1.3 + i * 0.4));
    W.pop(this.calc, t, a3 + 0.5, 0.7, 'rotate(' + (2 * Math.sin(Math.max(0, t) * 0.7)).toFixed(2) + 'deg)');
    // Tutar girilir; indirimli tutar soru işaretiyle bekler (yavaşça, saniyede bir kez solar).
    const a4 = W.an(S, 'ana_04'), dv = W.devam(S, 'e2');
    W.pop(this.win, t, a4 - 0.5, 0.9);
    this.w.type(0, seg(t, a4 + 0.1, a4 + 0.9));
    this.w.type(1, seg(t, W.bit(S, 'ana_04'), W.bit(S, 'ana_04') + 0.6));
    const bek = t > W.bit(S, 'ana_04') + 0.6 && t < dv ? 0.35 * (0.5 - 0.5 * Math.cos(2 * Math.PI * (t - W.bit(S, 'ana_04')))) : 0;
    this.w.tx[1].style.opacity = (1 - bek).toFixed(3);
    // Adım adım izleme: algoritmanın satırları sırayla kısa süre parlar.
    const a5 = W.an(S, 'ana_05');
    for (let i = 0; i < 5; i++) { const b = a5 + 0.2 + i * 0.5; this.a.vurgu(i, Math.min(eo(seg(t, b, b + 0.2)), 1 - seg(t, b + 0.55, b + 0.8))); }
    // Soru ve seçenekler; cevaptan sonra doğru buton yeşile döner.
    W.rise(this.qw, t, W.ara(S, 'ana_05', 0.55));
    this.c.apply(t, W.ara(S, 'ana_05', 0.55) + 0.4, W.durak(S, 'e2'), dv, 1);
    // İki dalda ortak: çıktı 190 yazılır, beklenen 180 damgası basılır, hatalı 3. adım kiremit çerçeve alır.
    const o = W.an(S, 'e2_dogru_02');
    this.w.degis(1, t, o - 0.9);
    this.d.bas(t, W.ara(S, 'e2_dogru_02', 0.12));
    this.a.hata(2, eo(seg(t, W.ara(S, 'e2_dogru_02', 0.55), W.ara(S, 'e2_dogru_02', 0.55) + 0.4)));
  },
});
