const { seg, eo, eio, lerp } = kit;
Object.assign(W, {
  // Soru kartı simgeleri (merkez 0,0): soru işareti, tablo panosu, hatalı ekran, çalar saat.
  qicon(k) {
    if (k === 0) return '<circle r="54" style="fill:var(--main)"/><path d="M-17 -16 Q-17 -36 1 -36 Q19 -36 19 -19 Q19 -6 4 1 Q-1 5 -1 14" style="fill:none;stroke:var(--ground);stroke-width:11;stroke-linecap:round;stroke-linejoin:round"/><circle cx="-1" cy="31" r="7" style="fill:var(--ground)"/>';
    if (k === 1) return '<rect x="-52" y="-42" width="104" height="84" rx="6" style="fill:var(--paper);stroke:var(--second);stroke-width:6"/><rect x="-49" y="-39" width="98" height="20" style="fill:var(--main)"/><path d="M-49 2 H49 M-49 22 H49 M-16 -19 V39 M18 -19 V39" style="stroke:var(--steel);stroke-width:4"/>';
    if (k === 2) return '<rect x="-54" y="-44" width="108" height="74" rx="8" style="fill:var(--second)"/><rect x="-44" y="-34" width="88" height="54" rx="4" style="fill:var(--paper)"/><path d="M-16 30 L-22 48 H22 L16 30 Z" style="fill:var(--slate)"/><circle cy="-7" r="19" style="fill:var(--accent)"/><path d="M-7 -14 L7 0 M7 -14 L-7 0" style="stroke:var(--ground);stroke-width:5;stroke-linecap:round"/>';
    return '<circle cx="-30" cy="-38" r="16" style="fill:var(--accent)"/><circle cx="30" cy="-38" r="16" style="fill:var(--accent)"/><path d="M-30 40 L-40 54 M30 40 L40 54" style="stroke:var(--second);stroke-width:7;stroke-linecap:round"/><circle r="44" style="fill:var(--paper);stroke:var(--second);stroke-width:8"/><path class="dz-hand" d="M0 4 V-28" style="stroke:var(--main);stroke-width:6;stroke-linecap:round"/><path d="M0 0 L20 10" style="stroke:var(--second);stroke-width:7;stroke-linecap:round"/>';
  },
});
kit.scene('dusunelim', {
  init(kit) {
    // Not alanı yok: kartlar yalnızca simge ve soru taşır, ekranın ortasında iki sıra hâlinde durur.
    const pos = [[110, 260], [990, 260], [110, 530], [990, 530]], tx = ['Akış diyagramı doğru mu?', 'Hangi verilerle denemeliyiz?', 'Test edilmezse ne olur?', 'Erken fark etmenin yararı?'];
    const card = (i) => '<div class="paper dz-card" style="left:' + pos[i][0] + 'px;top:' + pos[i][1] + 'px;width:820px;padding:30px 40px 30px 196px;box-sizing:border-box;height:210px;display:flex;align-items:center">' +
      '<svg class="dz-ic" viewBox="-60 -60 120 120" style="position:absolute;left:42px;top:50%;margin-top:-62px;width:124px;height:124px;overflow:visible">' + W.qicon(i) + '</svg>' +
      '<p style="margin:0;font-size:48px;font-weight:700;line-height:1.2">' + tx[i] + '</p></div>';
    kit.stage.append(kit.h('<div class="ground"><div class="layer dz-cam">' +
      '<div class="dz-ring" style="position:absolute;width:852px;height:242px;border:5px solid var(--main);border-radius:26px;opacity:0"></div>' +
      card(0) + card(1) + card(2) + card(3) +
      '<svg class="dz-mini" viewBox="0 0 300 200" style="position:absolute;left:810px;top:390px;width:300px;height:200px;overflow:visible;transform-origin:150px 100px">' + W.flowmini('dz-fl') + '</svg>' +
      '<svg class="art dz-ov" viewBox="0 0 1920 1080"><path class="dz-go" pathLength="1" d="M1500 960 Q1640 910 1790 950" style="fill:none;stroke:var(--main);stroke-width:9;stroke-linecap:round;stroke-dasharray:1 1"/><path class="dz-goh" d="M1762 922 L1792 951 L1754 966" style="fill:none;stroke:var(--main);stroke-width:9;stroke-linecap:round;stroke-linejoin:round"/></svg>' +
      '<div class="paper tag dz-tag">Düşünelim</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    W.tear(kit, kit.stage, 101);
    this.pos = pos;
    Object.assign(this, { cam: q('.dz-cam'), tag: q('.dz-tag'), cards: qa('.dz-card'), ics: qa('.dz-ic'), ring: q('.dz-ring'), mini: q('.dz-mini'), fls: qa('.dz-fl-s'), fla: qa('.dz-fl-a'), go: q('.dz-go'), goh: q('.dz-goh'), hand: q('.dz-hand') });
  },
  render(t) {
    t = W.zaman('dusunelim', t);   // seslendirme zamanı → çizim zamanı
    W.push(this.cam, t, 36, 0.016);
    W.slip(this.tag, t, -0.4);
    // S02: küçük akış diyagramı ortada belirir, sonra sağ üst köşeye çekilir.
    this.fls.forEach((s, i) => { s.style.opacity = eo(seg(t, 2.0 + i * 0.35, 2.5 + i * 0.35)).toFixed(3); });
    this.fla.forEach((a, i) => { a.style.opacity = eo(seg(t, 2.2 + i * 0.35, 2.55 + i * 0.35)).toFixed(3); });   // oklar şekillerle birlikte gelir
    const m = eio(seg(t, 5.6, 6.6));
    this.mini.style.transform = 'translate(' + (770 * m).toFixed(1) + 'px,' + (-380 * m).toFixed(1) + 'px) scale(' + lerp(1.5, 0.5, m).toFixed(4) + ')';
    // Kartlar seslendirmeyle eş zamanlı, tek tek gelir; o an okunan kart öne çıkar.
    const at = [6.6, 11.9, 17.7, 23.3], all = seg(t, 28.6, 29.2);
    let act = -1;
    at.forEach((a, i) => { if (t >= a) act = i; });
    this.cards.forEach((c, i) => {
      W.slip(c, t, at[i], 0, 70, i % 2 ? 1.6 : -1.6, 0);
      const dim = i === act ? 1 : lerp(0.62, 1, all);
      c.style.opacity = (parseFloat(c.style.opacity) * (t >= at[i] + 0.6 ? dim : 1)).toFixed(3);
      W.pop(this.ics[i], t, at[i] + 0.35, 0.4);
    });
    if (act >= 0) {
      const p = this.pos[act];
      this.ring.style.left = (p[0] - 16) + 'px'; this.ring.style.top = (p[1] - 16) + 'px';
      this.ring.style.opacity = (Math.min(seg(t, at[act] + 0.5, at[act] + 0.9), 1 - all) * 0.5).toFixed(3);
    } else this.ring.style.opacity = 0;
    this.hand.setAttribute('transform', 'rotate(' + (t * 40).toFixed(1) + ')');
    // S07: Öğrenelim bölümüne giden ok.
    this.go.style.strokeDashoffset = (1 - eio(seg(t, 29.6, 30.6))).toFixed(4);
    this.goh.style.opacity = eo(seg(t, 30.4, 30.7)).toFixed(3);
    this.goh.style.transform = 'translateX(' + (6 * Math.sin(2 * Math.PI * Math.max(0, t - 30.7) / 2.4)).toFixed(2) + 'px)';
  },
});