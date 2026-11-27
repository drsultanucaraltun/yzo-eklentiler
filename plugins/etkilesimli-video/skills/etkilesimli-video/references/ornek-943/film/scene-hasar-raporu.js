const { seg, eo, eio, lerp } = kit;
kit.scene('hasar-raporu', {
  init(kit) {
    // Dört kart; konumlar senaryo.json'daki k1–k4 tıklama alanlarıyla aynıdır (840×370).
    const K = [[100, 170, '1. Kantin', 'Yanlış sonuç', 'receipt.png', 164], [980, 170, '2. Geri Sayım', 'Sonsuz döngü (beklenmedik davranış)', 'loop.png', 230],
      [100, 580, '3. Arama', 'Performans sorunu', 'hourglass.png', 196], [980, 580, '4. Şifre', 'Güvenlik açığı', 'lock.png', 204]];
    kit.css('.hr-k { position:absolute; width:840px; height:370px } .hr-f { position:absolute; inset:0; padding:0; backface-visibility:hidden } ' +
      '.hr-on { display:flex; align-items:center; justify-content:center; font-size:58px; font-weight:700 } .hr-arka .words { left:330px; right:44px; top:50%; translate:0 -50%; gap:12px }');
    let m = '';
    K.forEach((k, i) => {
      m += '<div class="hr-k hr-k' + i + '" style="left:' + k[0] + 'px;top:' + k[1] + 'px">' +
        '<div class="paper navy hr-f hr-on hr-on' + i + '">' + k[2] + '</div>' +
        '<div class="paper hr-f hr-arka hr-arka' + i + '">' + W.ikon(kit, 'hr-i' + i, k[4], 40 + (260 - k[5]) / 2, 50, k[5]) +
        '<div class="words"><p style="font-size:34px;font-weight:600;color:var(--steel)">' + k[2] + '</p><p style="font-size:' + (i === 1 ? 44 : 52) + 'px;font-weight:700;line-height:1.15">' + k[3] + '</p></div></div></div>';
    });
    kit.stage.append(kit.h('<div class="ground"><div class="layer hr-cam">' + m + '<div class="paper tag hr-tag">Hasar Raporu</div></div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    W.tear(kit, kit.stage, 131);
    Object.assign(this, { cam: q('.hr-cam'), tag: q('.hr-tag'), k: qa('.hr-k'), on: qa('.hr-on'), arka: qa('.hr-arka') });
  },
  render(t) {
    const S = 'hasar-raporu';
    W.kamera(this.cam, S, t);
    W.slip(this.tag, t, -0.4);
    const a20 = W.an(S, 'ana_20'), id = ['k1', 'k2', 'k3', 'k4'];
    this.k.forEach((k, i) => {
      W.slip(k, t, a20 + 0.2 + i * 0.25, 0, 50, i % 2 ? 1.5 : -1.5, 0);
      // Sıradaki kart durakta nabız gibi atar; cevapla (tıklamayla) döner ve açılır.
      const du = W.durak(S, id[i]), dv = W.devam(S, id[i]);
      const nab = t >= du - 0.2 && t < dv ? 1 + 0.025 * (0.5 - 0.5 * Math.cos(2 * Math.PI * (t - du) / 1.4)) : 1;
      k.style.transform += ' scale(' + nab.toFixed(4) + ')';
      const a = 180 * eio(seg(t, dv, dv + 0.55));
      this.on[i].style.transform = 'perspective(1400px) rotateY(' + a.toFixed(2) + 'deg)';
      this.on[i].style.opacity = a < 90 ? 1 : 0;
      this.arka[i].style.transform = 'perspective(1400px) rotateY(' + (a - 180).toFixed(2) + 'deg)';
      this.arka[i].style.opacity = a < 90 ? 0 : 1;
    });
  },
});
