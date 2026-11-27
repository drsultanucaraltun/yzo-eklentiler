const { seg, eo, eio, lerp } = kit;
kit.scene('deneme-2', {
  init(kit) {
    // Geri sayım akış diyagramı (film koordinatları). Tıklama alanları senaryo.json'da bu şekillerin kutularıdır.
    const N = [['pill', 330, 190, 220, 70, 'Başla'], ['rect', 330, 300, 300, 80, 'Sayaç = 5'], ['doc', 330, 415, 260, 84, 'Sayaç'],
      ['rect', 330, 535, 400, 80, 'Sayaç = Sayaç + 1'], ['dia', 330, 680, 340, 150, 'Sayaç > 0 ?'], ['doc', 330, 840, 260, 84, 'Bitti'], ['pill', 330, 960, 220, 70, 'Bitir']];
    const L = [{ d: 'M330 225 V258', ah: [330, 258, 'd'] }, { d: 'M330 340 V371', ah: [330, 371, 'd'] }, { d: 'M330 449 V493', ah: [330, 493, 'd'] }, { d: 'M330 575 V603', ah: [330, 603, 'd'] },
      { d: 'M500 680 H600 V415 H462', ah: [462, 415, 'l'] }, { d: 'M330 755 V796', ah: [330, 796, 'd'] }, { d: 'M330 874 V923', ah: [330, 923, 'd'] }];
    const E = [{ x: 512, y: 636, text: 'Evet', c: 'var(--ok)' }, { x: 346, y: 760, text: 'Hayır', c: 'var(--accent)' }];
    const R = { '0@': [330, 225], '0-1': [[330, 225], [330, 258]], '1-2': [[330, 340], [330, 371]], '2-3': [[330, 449], [330, 493]], '3-4': [[330, 575], [330, 603]], '4-2': [[500, 680], [600, 680], [600, 415], [462, 415]] };
    this.f = W.akis('d2-fl', N, L, E, R);
    this.w = W.win('d2-win', 900, 270, 940, [{ text: '5 6 7 8 9 10 11 12 …' }, { text: '2541 2542 2543 …' }, { text: 'Program yanıt vermiyor!', c: 'color-mix(in srgb, var(--accent) 55%, var(--ground))', b: 1 }], 44);
    kit.stage.append(kit.h('<div class="ground"><div class="layer d2-cam">' + this.f.markup +
      W.ikon(kit, 'd2-loop', 'loop.png', 640, 318, 190) +
      '<div class="paper blue d2-lab" style="left:900px;top:170px;font-size:40px">Geri sayım: 5, 4, 3, 2, 1</div>' + this.w.markup +
      '<div class="words" style="left:900px;top:622px;width:940px"><p class="big d2-q" style="font-size:54px">Hatalı şekle tıklayınız.</p></div>' +
      W.hak('d2-hak', 900, 716) +
      '<div class="paper d2-fb" style="left:900px;top:836px;font-size:38px;font-weight:700;color:var(--ok)">Doğru tespit! Sayaç artıyor.</div>' +
      '<div class="paper tag d2-tag">Test: 2. Deneme</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    W.tear(kit, kit.stage, 71);
    this.f.bind(kit.stage); this.w.bind(kit.stage);
    Object.assign(this, { cam: q('.d2-cam'), tag: q('.d2-tag'), lab: q('.d2-lab'), win: q('.d2-win'), qw: W.split(q('.d2-q')), hak: q('.d2-hak'), fb: q('.d2-fb'), loop: q('.d2-loop') });
  },
  render(t) {
    const S = 'deneme-2';
    W.kamera(this.cam, S, t);
    W.slip(this.tag, t, -0.4);
    // Akış diyagramı yukarıdan aşağıya çizilir; oklar bağladıkları şekillerle birlikte gelir.
    const a6 = W.an(S, 'ana_06'), d0 = a6 - 0.6, st = 0.32;
    const d = [0, 1, 2, 3, 4, 5, 6].map((i) => seg(t, d0 + i * st, d0 + i * st + 0.7));
    const l = [0, 1, 2, 3].map((i) => seg(t, d0 + (i + 0.6) * st, d0 + (i + 1.2) * st)).concat([seg(t, d0 + 4.6 * st, d0 + 5.6 * st), seg(t, d0 + 4.6 * st, d0 + 5.2 * st), seg(t, d0 + 5.6 * st, d0 + 6.2 * st)]);
    W.slip(this.lab, t, W.ara(S, 'ana_06', 0.4), -60, 0, -2);
    // Çıktı akmaya başlar; top döngüde her turda hızlanır, pencere ısınır, uyarı saniyede bir kez yanıp söner.
    const a7 = W.an(S, 'ana_07'), du = W.durak(S, 'e3'), dv = W.devam(S, 'e3'), a10 = W.an(S, 'ana_10');
    W.pop(this.win, t, a7 - 0.5, 0.9);
    this.w.type(0, seg(t, a7 + 0.1, a7 + 1.6));
    this.w.type(1, seg(t, W.ara(S, 'ana_07', 0.8), W.ara(S, 'ana_07', 0.8) + 0.7));
    const uy = W.bit(S, 'ana_07') + 0.2;
    this.w.type(2, seg(t, uy, uy + 0.6));
    if (t > uy + 0.7 && t < du) this.w.tx[2].style.opacity = (0.55 + 0.45 * Math.cos(2 * Math.PI * (t - uy - 0.7))).toFixed(3);
    else this.w.tx[2].style.opacity = 1;
    this.w.isin(eio(seg(t, a7, du - 0.3)) * 0.85);
    const keys = [[a7 - 0.3, 0], [a7 + 0.1, 1], [a7 + 0.5, 2], [a7 + 0.9, 3], [a7 + 1.3, 4]];
    let k = a7 + 1.3, s = 0.5, n = 0;
    while (k + s < du - 0.3 && n < 60) { k += s; keys.push([k, [2, 3, 4][n % 3]]); s = Math.max(0.16, s * 0.9); n++; }
    // Cevaptan sonra koşul hep doğru kalır: top kiremide döner ve döngüde dönmeyi sürdürür.
    let k2 = Math.max(k + 0.5, a10), m = 0;
    while (k2 < W.sure(S) + 1 && m < 80) { keys.push([k2, [2, 3, 4][(n + m) % 3]]); k2 += 0.3; m++; }
    const g = this.f.tok(t, keys, 0, eo(seg(t, a10, a10 + 0.6)), 0.3);
    // Durakta top ve hale söner: hiçbir şekil cevabı ele vermesin.
    const sus = t < a10 - 0.3 ? 1 - seg(t, du - 0.45, du - 0.15) : seg(t, a10 - 0.3, a10);
    this.f.tokEl.style.opacity = (parseFloat(this.f.tokEl.style.opacity) * sus).toFixed(3);
    for (let i = 0; i < g.length; i++) g[i] *= sus;
    // Durakta bütün şekiller tıklanabilir: hafifçe nefes alırlar. Doğru şekil kiremit çerçeve alır.
    const on = Math.min(seg(t, du - 0.3, du), 1 - seg(t, dv, dv + 0.3)), br = on * (0.22 + 0.12 * Math.sin(2 * Math.PI * (t - du) / 1.6));
    const e = [0, 0, 0, eo(seg(t, dv, dv + 0.35)), 0, 0, 0];
    this.f.apply(d, l, g.map((x) => Math.max(x, br)), e);
    this.f.etiket(0, l[4]); this.f.etiket(1, l[5]);
    // Soru ve deneme hakkı
    W.rise(this.qw, t, W.an(S, 'ana_08') - 0.1);
    W.slip(this.hak, t, W.an(S, 'ana_08') + 0.3, -40, 0, -1.5, 0);
    W.slip(this.fb, t, dv + 0.1, -40, 0, -1.5);
    W.pop(this.loop, t, a10 + 0.2, 0.6);
  },
});
