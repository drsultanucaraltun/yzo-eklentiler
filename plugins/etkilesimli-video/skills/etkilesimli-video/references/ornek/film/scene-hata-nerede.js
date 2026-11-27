const { seg, eo, eio, lerp } = kit;
Object.assign(W, {
  // Fare imleci: ucu (0,0).
  cursor(cls) {
    return '<g class="' + cls + '"><path d="M3 5 L3 61 L18 46 L29 72 L41 67 L30 41 L51 41 Z" style="fill:rgba(0,0,0,.18)"/><path d="M0 0 L0 56 L15 41 L26 67 L38 62 L27 36 L48 36 Z" style="fill:var(--second);stroke:var(--ground);stroke-width:4;stroke-linejoin:round"/></g>';
  },
});
kit.scene('hata-nerede', {
  init(kit) {
    this.f = W.flow(kit, 'hn-fl', 140, 140, 0.94);
    kit.stage.append(kit.h('<div class="ground"><div class="layer hn-cam">' + this.f.markup +
      '<div class="words" style="left:1060px;top:220px;width:800px;gap:26px">' +
        '<p class="big hn-q" style="font-size:48px">Hatalı adıma tıklayınız.</p>' +
        '<div class="paper say hn-chip" style="position:relative;align-self:flex-start;display:flex;align-items:center;gap:20px;font-size:38px"><span>Deneme hakkı: 3</span><span style="display:flex;gap:10px"><i style="width:22px;height:22px;border-radius:50%;background:var(--main)"></i><i style="width:22px;height:22px;border-radius:50%;background:var(--main)"></i><i style="width:22px;height:22px;border-radius:50%;background:var(--main)"></i></span></div>' +
        '<div class="paper say hn-fb" style="position:relative;align-self:flex-start;font-size:38px;font-weight:700;color:var(--ok)">Evet, hata bu adımda! Önce bölme yapılır.</div>' +
        '<div class="paper hn-calc" style="position:relative;align-self:stretch;padding:30px 44px 34px;display:flex;flex-direction:column;gap:14px;font-size:46px;font-weight:600">' +
          '<p class="hn-l num">Not1 + Not2 + Not3 / 3</p><p class="hn-l num">60 + 70 + 80 / 3</p><p class="hn-l num">60 + 70 + 26,67</p><p class="hn-l num" style="color:var(--accent);font-weight:700">= 156,67</p></div>' +
      '</div>' +
      '<svg class="art hn-ov" viewBox="0 0 1920 1080"><g class="hn-lens" transform="translate(960 760)">' + W.lens('hn-lensg', 56) + '</g><circle class="hn-rip" r="40" style="fill:none;stroke:var(--main);stroke-width:6"/><g class="hn-cur" transform="translate(1300 700)">' + W.cursor('hn-curg') + '</g></svg>' +
      '<div class="paper tag hn-tag">Hata Nerede?</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    W.tear(kit, kit.stage, 89);
    this.f.bind(kit.stage);
    const ls = qa('.hn-l');
    ls.forEach((l) => { l.style.margin = '0'; });
    this.lw = ls.map((l) => W.split(l));
    // İlk iki satırda önce yapılan bölme (son üç kelime) altı çizili ve kırmızı olur.
    this.hi = [this.lw[0].slice(-3), this.lw[1].slice(-3)];
    Object.assign(this, { cam: q('.hn-cam'), tag: q('.hn-tag'), qw: W.split(q('.hn-q')), chip: q('.hn-chip'), fb: q('.hn-fb'), calc: q('.hn-calc'), lens: q('.hn-lens'), rip: q('.hn-rip'), cur: q('.hn-cur') });
  },
  render(t) {
    t = W.zaman('hata-nerede', t);   // seslendirme zamanı → çizim zamanı
    W.push(this.cam, t, 30, 0.018);
    W.slip(this.tag, t, -0.4);
    W.rise(this.qw, t, 2.6);
    W.slip(this.chip, t, 4.0, -40, 0, -1.5, 0);
    // Durak: her şekil tıklanabilir; şekiller yavaşça nefes alır.
    const on = Math.min(seg(t, 12.6, 13.2), 1 - seg(t, 15.8, 16.3)), br = on * (0.22 + 0.12 * Math.sin(2 * Math.PI * (t - 13) / 1.6));
    const err = eo(seg(t, 16.95, 17.3)), g = [br, br, br, br, br, br, br];
    this.f.apply(null, null, g, [0, 0, err, 0, 0, 0, 0]);
    // Büyüteç diyagramın yanında arar.
    const s = Math.max(0, t);
    this.lens.setAttribute('transform', 'translate(' + (1000 + 14 * Math.sin(s * 0.7)).toFixed(1) + ' ' + (950 + 10 * Math.sin(s * 0.5 + 1)).toFixed(1) + ') rotate(' + (6 * Math.sin(s * 0.6)).toFixed(2) + ')');
    this.lens.style.opacity = (1 - eo(seg(t, 15.6, 16.1))).toFixed(3);
    // İmleç işlem kutusuna gider ve tıklar.
    const m = eio(seg(t, 15.9, 16.85)), cx = lerp(1260, 600, m), cy = lerp(640, 480, m) - 60 * Math.sin(Math.PI * m), press = 1 - 0.12 * Math.sin(Math.PI * seg(t, 16.85, 17.1));
    this.cur.setAttribute('transform', 'translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ') scale(' + press.toFixed(3) + ')');
    this.cur.style.opacity = Math.min(eo(seg(t, 15.6, 15.95)), 1 - seg(t, 17.5, 17.9)).toFixed(3);
    const rp = seg(t, 16.95, 17.75);
    this.rip.setAttribute('cx', 600); this.rip.setAttribute('cy', 480);
    this.rip.setAttribute('r', (20 + 80 * eo(rp)).toFixed(1));
    this.rip.style.opacity = (rp > 0 && rp < 1 ? 1 - rp : 0).toFixed(3);
    W.slip(this.fb, t, 17.4, -40, 0, -1.5);
    // İşlem önceliği: önce Not3 / 3, sonra toplama.
    W.slip(this.calc, t, 18.6, 0, 50, -1);
    const at = [19.0, 22.4, 25.0, 26.6];
    this.lw.forEach((ws, i) => W.rise(ws, t, at[i]));
    this.hi.forEach((ws, i) => {
      const h = eo(seg(t, at[i] + 1.4, at[i] + 1.8));
      ws.forEach((w) => { w.style.color = h > 0.5 ? 'var(--accent)' : ''; w.style.boxShadow = 'inset 0 -' + (6 * h).toFixed(1) + 'px 0 color-mix(in srgb, var(--accent) 45%, transparent)'; w.style.transform += ' translateY(' + (-6 * Math.sin(Math.PI * seg(t, at[i] + 1.4, at[i] + 1.9))).toFixed(1) + 'px)'; });
    });
  },
});