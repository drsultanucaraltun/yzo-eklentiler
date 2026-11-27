const { seg, eo, eio, lerp } = kit;
Object.assign(W, {
  // Basamak blokları: her blokta adım sayısı kadar nokta; soldan sağa yükselir. Taban y=180.
  steps(cls) {
    const b = (i, h, c) => '<g class="' + cls + '-b" style="transform-box:fill-box;transform-origin:50% 100%"><rect x="' + (36 + i * 80) + '" y="' + (180 - h) + '" width="72" height="' + h + '" rx="6" style="fill:' + c + '"/><rect x="' + (36 + i * 80) + '" y="' + (180 - h) + '" width="72" height="10" rx="4" style="fill:color-mix(in srgb, var(--ground) 30%, transparent)"/>' +
      Array.from({ length: i + 1 }, (_, k) => '<circle cx="' + (72 + i * 80) + '" cy="' + (180 - h + 26 + k * 18) + '" r="6" style="fill:var(--ground)"/>').join('') + '</g>';
    return '<path d="M10 184 H290" style="stroke:var(--mist);stroke-width:6;stroke-linecap:round"/>' + b(0, 62, 'var(--steel)') + b(1, 110, 'var(--slate)') + b(2, 158, 'var(--main)');
  },
  // Küçük akış şeması: oval, kutu, karar; aralarında oklar.
  flowmini(cls) {
    const a = (y1, y2) => '<path class="' + cls + '-a" d="M150 ' + y1 + ' V' + (y2 - 8) + ' M141 ' + (y2 - 15) + ' L150 ' + (y2 - 4) + ' L159 ' + (y2 - 15) + '" style="fill:none;stroke:var(--second);stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>';
    return '<g class="' + cls + '-s"><rect x="92" y="6" width="116" height="40" rx="20" style="fill:var(--main)"/></g>' + a(48, 74) +
      '<g class="' + cls + '-s"><rect x="82" y="76" width="136" height="46" rx="4" style="fill:var(--steel)"/><path d="M100 92 H180 M100 106 H160" style="stroke:var(--ground);stroke-width:5;stroke-linecap:round"/></g>' + a(124, 148) +
      '<g class="' + cls + '-s"><path d="M150 148 L212 172 L150 196 L88 172 Z" style="fill:var(--slate)"/></g>';
  },
  // Büyüteç: mercek merkezi (0,0), sap sağ alta uzanır.
  lens(cls, r = 58) {
    return '<g class="' + cls + '"><g transform="rotate(-45)"><rect x="-11" y="' + (r + 2) + '" width="22" height="' + r * 0.3 + '" style="fill:var(--slate)"/><rect x="-15" y="' + (r + r * 0.28) + '" width="30" height="' + r * 1.35 + '" rx="13" style="fill:var(--second)"/></g>' +
      '<circle r="' + r + '" style="fill:color-mix(in srgb, var(--glow) 65%, transparent);stroke:var(--second);stroke-width:' + r * 0.24 + '"/>' +
      '<path d="M' + (-r * 0.55) + ' ' + (-r * 0.3) + ' A' + r * 0.62 + ' ' + r * 0.62 + ' 0 0 1 ' + (r * 0.1) + ' ' + (-r * 0.62) + '" style="fill:none;stroke:var(--ground);stroke-width:' + r * 0.13 + ';stroke-linecap:round;opacity:.85"/></g>';
  },
});
kit.scene('giris', {
  init(kit) {
    const card = (i, x, label, ico) => '<div class="paper giris-card" style="left:' + x + 'px;top:500px;width:430px;padding:30px 30px 32px;text-align:center"><svg class="giris-ico" viewBox="0 0 300 200" style="width:300px;height:200px;display:block;margin:0 auto 20px;overflow:visible">' + ico + '</svg><div style="font-size:46px;font-weight:700">' + label + '</div></div>';
    const arrow = (x1, x2) => '<path class="giris-arrow" pathLength="1" d="M' + x1 + ' 690 Q' + (x1 + x2) / 2 + ' 650 ' + x2 + ' 690" style="fill:none;stroke:var(--main);stroke-width:7;stroke-linecap:round;stroke-dasharray:1 1"/>';
    const head = (x) => '<path class="giris-head" d="M' + (x - 22) + ' 674 L' + x + ' 690 L' + (x - 24) + ' 702" style="fill:none;stroke:var(--main);stroke-width:7;stroke-linecap:round;stroke-linejoin:round"/>';
    kit.stage.append(kit.h('<div class="ground"><div class="layer giris-cam">' +
      '<div class="giris-halo" style="position:absolute;left:1180px;top:380px;width:660px;height:600px;border-radius:50%;background:radial-gradient(closest-side, var(--glow), transparent)"></div>' +
      '<svg class="art giris-links" viewBox="0 0 1920 1080">' + arrow(650, 735) + head(735) + arrow(1200, 1285) + head(1285) + '</svg>' +
      card(0, 195, 'Algoritma', W.steps('giris-st')) +
      card(1, 745, 'Akış Diyagramı', W.flowmini('giris-fl')) +
      card(2, 1295, 'Test', '<g class="giris-mini" style="opacity:.55">' + W.flowmini('giris-tm') + '</g><g class="giris-lensg" transform="translate(150 110)">' + W.lens('giris-lens', 52) + '</g>') +
      '<div class="words" style="left:195px;top:190px;width:1560px"><p class="sub giris-sub" style="font-size:58px;font-weight:700">Bir akış diyagramı doğru çalıştığını nasıl kanıtlar?</p></div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    W.tear(kit, kit.stage, 11);
    this.cam = q('.giris-cam');
    this.sw = W.split(q('.giris-sub'));
    this.cards = qa('.giris-card');
    this.blocks = qa('.giris-st-b');
    this.fls = qa('.giris-fl-s');
    this.fla = qa('.giris-fl-a');
    this.arrows = qa('.giris-arrow');
    this.heads = qa('.giris-head');
    this.halo = q('.giris-halo');
    this.lens = q('.giris-lensg');
  },
  render(t) {
    t = W.zaman('giris', t);   // seslendirme zamanı → çizim zamanı
    W.push(this.cam, t, 20, 0.022);
    W.rise(this.sw, t, -1.0, 0.09);
    const at = [4.5, 7.2, 11.2];
    this.cards.forEach((c, i) => W.slip(c, t, at[i], 0, 80, i === 1 ? 1.8 : -2.2));
    // Test kartı en son gelir ve kısa süre parlar.
    const g = Math.sin(Math.PI * seg(t, 12.2, 15));
    this.cards[2].style.transform += ' scale(' + (1 + 0.06 * g).toFixed(4) + ')';
    this.halo.style.opacity = (0.15 + 0.85 * g).toFixed(3) * (t > 11.2 ? 1 : 0);
    this.blocks.forEach((b, i) => { b.style.transform = 'scaleY(' + W.eob(seg(t, 4.9 + i * 0.3, 5.5 + i * 0.3), 1.8).toFixed(4) + ')'; });
    this.fls.forEach((s, i) => { s.style.opacity = eo(seg(t, 7.6 + i * 0.35, 8 + i * 0.35)).toFixed(3); });
    this.fla.forEach((a, i) => { a.style.opacity = eo(seg(t, 7.8 + i * 0.35, 8.15 + i * 0.35)).toFixed(3); });   // oklar şekillerle birlikte gelir
    this.arrows.forEach((a, i) => { a.style.strokeDashoffset = (1 - eio(seg(t, at[i] + 1.2, at[i] + 1.9))).toFixed(4); });
    this.heads.forEach((h, i) => { h.style.opacity = eo(seg(t, at[i] + 1.8, at[i] + 2.1)).toFixed(3); });
    const s = Math.max(0, t - 11.2);
    this.lens.setAttribute('transform', 'translate(' + (150 + 62 * Math.sin(s * 1.3)).toFixed(1) + ' ' + (104 + 34 * Math.sin(s * 0.9 + 1)).toFixed(1) + ')');
  },
});