const { seg, eo, eio, lerp } = kit;
// Türkçe binlik ayırıcıyla sayı: 1000000 → "1.000.000"
const binlik = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
kit.scene('deneme-3', {
  init(kit) {
    this.a = W.algo('d3-al', 60, 330, 820, [{ text: '1. Başla.', h: 68 }, { text: '2. Aranan adı gir.', h: 68 }, { text: '3. Listedeki her kaydı baştan sona tek tek kontrol et.', h: 112 }, { text: '4. Ad eşleşirse kaydı yazdır.', h: 68 }, { text: '5. Bitir.', h: 68 }], 34);
    this.w = W.win('d3-win', 1000, 170, 640, [{ text: 'Aranan: Ece' }, { text: '2. kayıt: Ece ✔', c: 'color-mix(in srgb, var(--ok) 40%, var(--ground))', b: 1 }, { text: 'Kontrol edilen kayıt:' }, { text: '1.000.000', c: 'var(--warn)', b: 1 }], 40);
    this.d = W.damga('d3-dm', 1300, 446, 'Gereken: 2 kontrol', -6, 38);
    this.c = W.secenek('d3-ch', ['Yanlış sonuç', 'Yavaş çalışma'], 1000, 660, 400, 104, 40);
    kit.css('.d3-ch-b { font-size:40px }');
    // Kum saati: Blender görseli; boynundan akan kum taneleri sahnede çizilir.
    let kum = '';
    for (let i = 0; i < 7; i++) kum += '<circle class="d3-kum" r="3.2" style="fill:color-mix(in srgb, var(--warn) 70%, var(--second))"/>';
    kit.stage.append(kit.h('<div class="ground"><div class="layer d3-cam">' +
      '<div class="paper blue d3-lab" style="left:60px;top:170px;max-width:820px;font-size:38px">1.000.000 kayıtlık listede “Ece” aranıyor.</div>' + this.a.markup +
      '<div class="d3-hg" style="position:absolute;left:1690px;top:150px;width:150px;height:206px">' + W.ikon(kit, 'd3-hgi', 'hourglass.png', 0, 0, 150) + '<svg class="art" viewBox="0 0 150 206" style="overflow:visible">' + kum + '</svg></div>' +
      this.w.markup + this.d.markup +
      '<div class="words" style="left:1000px;top:560px;width:840px"><p class="big d3-q" style="font-size:50px">Sonuç doğru. Peki sorun ne?</p></div>' + this.c.markup +
      '<div class="paper tag d3-tag">Test: 3. Deneme</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    W.tear(kit, kit.stage, 97);
    this.a.bind(kit.stage); this.w.bind(kit.stage); this.d.bind(kit.stage); this.c.bind(kit.stage);
    Object.assign(this, { cam: q('.d3-cam'), tag: q('.d3-tag'), lab: q('.d3-lab'), win: q('.d3-win'), hg: q('.d3-hg'), kum: [...kit.stage.querySelectorAll('.d3-kum')], qw: W.split(q('.d3-q')) });
  },
  render(t) {
    const S = 'deneme-3';
    W.kamera(this.cam, S, t);
    W.slip(this.tag, t, -0.4);
    const a11 = W.an(S, 'ana_11');
    W.slip(this.lab, t, a11 - 0.2, -60, 0, -2);
    W.slip(this.a.el, t, a11 + 0.4, -60, 0, -1.5, 0);
    for (let i = 0; i < 5; i++) this.a.yaz(i, seg(t, a11 + 0.8 + i * 0.4, a11 + 1.4 + i * 0.4));
    // Kum saati: kum akar; sayaç koşarken akış hızlanır.
    const a13 = W.an(S, 'ana_13'), c0 = a13 + 0.2, c1 = W.bit(S, 'ana_13') + 0.9;
    W.pop(this.hg, t, a11 + 0.5, 0.7, 'rotate(' + (1.5 * Math.sin(Math.max(0, t) * 0.8)).toFixed(2) + 'deg)');
    const hiz = 0.6 + 1.6 * eio(seg(t, c0, c1));
    this.kum.forEach((k, i) => {
      const u = (((Math.max(0, t) * hiz * 0.9 + i / 7) % 1) + 1) % 1;
      k.setAttribute('cx', (75 + 2 * Math.sin(i * 2.1)).toFixed(1)); k.setAttribute('cy', (106 + 52 * u).toFixed(1));
      k.style.opacity = (u < 0.15 ? u / 0.15 : 1 - u * 0.6).toFixed(3);
    });
    // Çıktı: aranan ad bulunur ama sayaç 1.000.000'a kadar koşar.
    const a12 = W.an(S, 'ana_12');
    W.pop(this.win, t, a11 + 0.9, 0.9);
    this.w.type(0, seg(t, a11 + 1.3, a11 + 2.0));
    this.w.type(1, seg(t, a12 + 0.2, a12 + 1.0));
    this.w.type(2, seg(t, a13, a13 + 0.6));
    this.w.type(3, t >= c0 ? 1 : 0);
    const p = eio(seg(t, c0, c1));
    this.w.tx[3].textContent = binlik(t >= c1 ? 1000000 : 3 * Math.pow(1000000 / 3, p));
    this.d.bas(t, c1 + 0.25);
    // Soru ve seçenekler; cevaptan sonra doğru buton yeşile döner. Ortak cümlede hatalı 3. adım kiremit çerçeve alır.
    W.rise(this.qw, t, W.an(S, 'ana_14') - 0.1);
    this.c.apply(t, W.an(S, 'ana_14') + 0.5, W.durak(S, 'e4'), W.devam(S, 'e4'), 1);
    this.a.hata(2, eo(seg(t, W.ara(S, 'e4_dogru_02', 0.45), W.ara(S, 'e4_dogru_02', 0.45) + 0.4)));
  },
});
