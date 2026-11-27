const { seg, eo, eio, lerp } = kit;
kit.scene('dusunelim', {
  init(kit) {
    // Dört soru kartı, ikişerli iki sıra; her kart kendi sorusunun seslendirmesiyle gelir. Not alanı yok (9.4.1 kararı).
    const K = [[100, 190, 'Hatalar çıktıyı nasıl etkiler?', 'magnifier.png', 150], [980, 190, 'Çalışan bir program neden hatalı olabilir?', 'question.png', 186],
      [100, 590, 'Doğru sonuç her zaman yeterli midir?', 'check.png', 186], [980, 590, 'Beklenen ve hatalı çıktı nasıl karşılaştırılır?', 'table.png', 186]];
    kit.css('.dz-k { width:840px; height:340px; padding:0 } .dz-k .words { left:300px; right:44px; top:50%; translate:0 -50% }');
    let m = '';
    K.forEach((k, i) => {
      m += '<div class="paper dz-k dz-k' + i + '" style="left:' + k[0] + 'px;top:' + k[1] + 'px">' + W.ikon(kit, 'dz-i' + i, k[3], 50 + (220 - k[4]) / 2, 54, k[4]) +
        '<div class="words"><p class="dz-s" style="font-size:46px;font-weight:700;line-height:1.2">' + k[2] + '</p></div></div>';
    });
    kit.stage.append(kit.h('<div class="ground"><div class="layer dz-cam">' + m + '<div class="paper tag dz-tag">Düşünelim</div></div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    W.tear(kit, kit.stage, 151);
    Object.assign(this, { cam: q('.dz-cam'), tag: q('.dz-tag'), k: qa('.dz-k'), s: qa('.dz-s').map((p) => W.split(p)) });
  },
  render(t) {
    const S = 'dusunelim', c = ['ana_26', 'ana_27', 'ana_28', 'ana_29'];
    W.kamera(this.cam, S, t);
    W.slip(this.tag, t, -0.4);
    this.k.forEach((k, i) => {
      const a = W.an(S, c[i]);
      W.slip(k, t, a - 0.35, 0, 50, i % 2 ? 1.5 : -1.5, 1);
      W.rise(this.s[i], t, a - 0.1, 0.08);
    });
  },
});
