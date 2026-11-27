const { seg, eo, eio, lerp } = kit;
kit.scene('deneme-3', {
  init(kit) {
    this.f = W.flow(kit, 'd3-fl', 60, 150, 0.8);
    this.w = W.win('d3-win', 880, 150, 960, [{ text: 'Not1 = 0   Not2 = 0   Not3 = 90' }, { text: 'Ortalama: 30 – Kaldı ✔', c: 'color-mix(in srgb, var(--ok) 50%, var(--ground))', b: 1 }]);
    this.c = W.choice('d3-ch', 'Evet', 'Hayır', 880, 670);
    const mark = (ok) => '<svg viewBox="-26 -26 52 52" style="width:52px;height:52px;flex:none;overflow:visible"><circle r="24" style="fill:' + (ok ? 'var(--ok)' : 'var(--accent)') + '"/>' + (ok ? '<path d="M-10 0 L-3 8 L11 -8" style="fill:none;stroke:var(--ground);stroke-width:6;stroke-linecap:round;stroke-linejoin:round"/>' : '<path d="M-8 -8 L8 8 M8 -8 L-8 8" style="stroke:var(--ground);stroke-width:6;stroke-linecap:round"/>') + '</svg>';
    const row = (s, ok) => '<div class="d3-row" style="display:flex;align-items:center;gap:24px;font-size:40px;font-weight:600"><span class="num" style="flex:1">' + s + '</span>' + mark(ok) + '</div>';
    kit.stage.append(kit.h('<div class="ground"><div class="layer d3-cam"><div class="d3-flw" style="position:absolute;inset:0;transform-origin:420px 540px">' + this.f.markup + '</div>' + this.w.markup +
      '<div class="words" style="left:880px;top:500px;width:960px"><p class="big d3-q" style="font-size:52px">Bu sonuç, akış diyagramının doğru olduğunu gösterir mi?</p></div>' + this.c.markup +
      '<div class="paper d3-sum" style="left:70px;top:390px;width:760px;box-sizing:border-box;padding:32px 44px 34px;display:flex;flex-direction:column;gap:26px">' + row('60, 70, 80 → 156,67', 0) + row('20, 30, 40 → 63,33', 0) + row('0, 0, 90 → 30', 1) + '</div>' +
      '<svg class="art d3-ov" viewBox="0 0 1920 1080"><rect class="d3-dash" x="92" y="560" width="716" height="84" rx="14" style="fill:none;stroke:var(--main);stroke-width:5;stroke-dasharray:14 12"/><g class="d3-lens" transform="translate(800 640)">' + W.lens('d3-lensg', 44) + '</g></svg>' +
      '<div class="paper tag d3-tag">Test: 3. Deneme</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    W.tear(kit, kit.stage, 73);
    this.f.bind(kit.stage); this.w.bind(kit.stage); this.c.bind(kit.stage);
    Object.assign(this, { cam: q('.d3-cam'), flw: q('.d3-flw'), tag: q('.d3-tag'), win: q('.d3-win'), qw: W.split(q('.d3-q')), sum: q('.d3-sum'), rows: qa('.d3-row'), dash: q('.d3-dash'), lens: q('.d3-lens') });
  },
  render(t) {
    t = W.zaman('deneme-3', t);   // seslendirme zamanı → çizim zamanı
    W.push(this.cam, t, 34, 0.018);
    W.slip(this.tag, t, -0.4);
    W.pop(this.win, t, -0.3, 0.9);
    this.w.type(0, seg(t, 3.0, 4.8));
    this.w.type(1, seg(t, 10.6, 11.6));
    // 30 < 50: Hayır kolu. Bu kez sonuç doğru.
    this.f.apply(null, null, this.f.run(t, 5.2, false));
    W.rise(this.qw, t, 12.4, 0.09);
    this.c.apply(t, 13.8, 17.0, 20.0, 1);
    // Üç denemenin özeti: ikisi yanlış, biri doğru. Doğru sonuç hatayı gizler.
    const fo = eio(seg(t, 21.1, 21.65));   // şerit gelmeden diyagram tamamen kaybolur
    this.flw.style.opacity = lerp(1, 0, fo).toFixed(3);   // şerit varken arkadaki diyagram görünmez
    this.flw.style.transform = 'scale(' + lerp(1, 0.96, fo).toFixed(4) + ')';
    W.slip(this.sum, t, 21.7, 0, 60, -1.2);
    this.rows.forEach((r, i) => W.slip(r, t, 22.4 + i * 0.9, -30, 0, 0));
    this.dash.style.opacity = eo(seg(t, 25.6, 26.2)).toFixed(3);
    this.dash.style.strokeDashoffset = (-(Math.max(0, t - 25.6) * 18)).toFixed(1);
    const s = Math.max(0, t - 26.4);
    this.lens.style.opacity = eo(seg(t, 26.4, 26.9)).toFixed(3);
    this.lens.setAttribute('transform', 'translate(' + (756 + 10 * Math.sin(s * 1.1)).toFixed(1) + ' ' + (602 + 6 * Math.sin(s * 0.8 + 1)).toFixed(1) + ') scale(' + W.eob(seg(t, 26.4, 27), 1.8).toFixed(4) + ')');
  },
});