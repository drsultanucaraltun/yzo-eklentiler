const { seg, eo, eio, lerp } = kit;
Object.assign(W, {
  // Not hesaplayıcı akış diyagramı (900×980 kutu). Düğüm sırası: 0 Başla, 1 Girdi, 2 İşlem, 3 Karar, 4 Geçti, 5 Kaldı, 6 Bitir.
  // Girdi paralelkenar; ekrana yazdır (çıktı) dalgalı alt kenarlı belge şekli (doc). Dalganın ortası alt kenardan 11,5 px yukarıdadır.
  flow(kit, cls, x, y, s) {
    const N = [['pill', 450, 60, 240, 84, 'Başla'], ['para', 450, 210, 500, 96, 'Not1, Not2, Not3 gir'], ['rect', 450, 365, 640, 96, 'Ort = Not1 + Not2 + Not3 / 3'], ['dia', 450, 545, 360, 180, 'Ort >= 50 ?'], ['doc', 210, 740, 400, 112, '“Geçti” yazdır'], ['doc', 690, 740, 400, 112, '“Kaldı” yazdır'], ['pill', 450, 915, 240, 84, 'Bitir']];
    const P = (k, x, y, w, h) => k === 'pill' ? 'M' + (x - w / 2 + h / 2) + ' ' + (y - h / 2) + ' H' + (x + w / 2 - h / 2) + ' A' + h / 2 + ' ' + h / 2 + ' 0 0 1 ' + (x + w / 2 - h / 2) + ' ' + (y + h / 2) + ' H' + (x - w / 2 + h / 2) + ' A' + h / 2 + ' ' + h / 2 + ' 0 0 1 ' + (x - w / 2 + h / 2) + ' ' + (y - h / 2) + ' Z'
      : k === 'para' ? 'M' + (x - w / 2 + 28) + ' ' + (y - h / 2) + ' H' + (x + w / 2) + ' L' + (x + w / 2 - 28) + ' ' + (y + h / 2) + ' H' + (x - w / 2) + ' Z'
      : k === 'doc' ? 'M' + (x - w / 2) + ' ' + (y - h / 2) + ' H' + (x + w / 2) + ' V' + (y + h / 2 - 11.5) + ' C' + (x + w / 4) + ' ' + (y + h / 2 - 51.5) + ' ' + (x - w / 4) + ' ' + (y + h / 2 + 28.5) + ' ' + (x - w / 2) + ' ' + (y + h / 2 - 11.5) + ' Z'
      : k === 'dia' ? 'M' + x + ' ' + (y - h / 2) + ' L' + (x + w / 2) + ' ' + y + ' L' + x + ' ' + (y + h / 2) + ' L' + (x - w / 2) + ' ' + y + ' Z'
      : 'M' + (x - w / 2) + ' ' + (y - h / 2) + ' H' + (x + w / 2) + ' V' + (y + h / 2) + ' H' + (x - w / 2) + ' Z';
    const fill = { pill: 'var(--second)', para: 'var(--haze)', doc: 'var(--haze)', rect: 'var(--paper)', dia: 'var(--haze)' };
    const L = [['M450 102 V160', 450, 160, 'd'], ['M450 258 V315', 450, 315, 'd'], ['M450 413 V453', 450, 453, 'd'], ['M270 545 H210 V682', 210, 682, 'd'], ['M630 545 H690 V682', 690, 682, 'd'], ['M210 784.5 V915 H328', 328, 915, 'r'], ['M690 784.5 V915 H572', 572, 915, 'l']];
    const AH = (x, y, d) => d === 'd' ? 'M' + (x - 11) + ' ' + (y - 15) + ' L' + x + ' ' + y + ' L' + (x + 11) + ' ' + (y - 15) : d === 'r' ? 'M' + (x - 15) + ' ' + (y - 11) + ' L' + x + ' ' + y + ' L' + (x - 15) + ' ' + (y + 11) : 'M' + (x + 15) + ' ' + (y - 11) + ' L' + x + ' ' + y + ' L' + (x + 15) + ' ' + (y + 11);
    const ln = 'fill:none;stroke:var(--second);stroke-width:5;stroke-linecap:round;stroke-linejoin:round';
    let svg = '<svg viewBox="0 0 900 980" style="position:absolute;left:0;top:0;width:900px;height:980px;overflow:visible">';
    L.forEach((l) => { svg += '<path class="' + cls + '-l" pathLength="1" d="' + l[0] + '" style="' + ln + ';stroke-dasharray:1 1"/><path class="' + cls + '-a" d="' + AH(l[1], l[2], l[3]) + '" style="' + ln + '"/>'; });
    N.forEach((n) => {
      const d = P(n[0], n[1], n[2], n[3], n[4]);
      svg += '<g class="' + cls + '-n" style="transform-box:fill-box;transform-origin:center"><path class="' + cls + '-sh" d="' + d + '" transform="translate(5 7)" style="fill:rgba(0,0,0,.09)"/>' +
        '<path class="' + cls + '-h" d="' + d + '" style="fill:none;stroke:var(--warn);stroke-width:20;stroke-linejoin:round;opacity:0"/>' +
        '<path class="' + cls + '-b" pathLength="1" d="' + d + '" style="fill:' + fill[n[0]] + ';stroke:var(--second);stroke-width:4;stroke-linejoin:round;stroke-dasharray:1 1"/>' +
        '<path class="' + cls + '-e" d="' + d + '" style="fill:color-mix(in srgb, var(--accent) 10%, transparent);stroke:var(--accent);stroke-width:10;stroke-linejoin:round;opacity:0"/></g>';
    });
    svg += '<circle class="' + cls + '-tok" r="16" style="fill:var(--warn);stroke:var(--ground);stroke-width:5;opacity:0"/></svg>';
    let tx = '';
    N.forEach((n) => { tx += '<div class="' + cls + '-t" style="position:absolute;left:' + (n[1] - n[3] / 2 + 34) + 'px;top:' + (n[2] - n[4] / 2) + 'px;width:' + (n[3] - 68) + 'px;height:' + (n[0] === 'doc' ? n[4] - 24 : n[4]) + 'px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:' + (n[0] === 'doc' ? 29 : 32) + 'px;font-weight:600;line-height:1.15;color:' + (n[0] === 'pill' ? 'var(--ground)' : 'var(--second)') + '">' + n[5] + '</div>'; });
    tx += '<div class="' + cls + '-lab" style="position:absolute;left:196px;top:488px;font-size:28px;font-weight:600;color:var(--ok)">Evet</div><div class="' + cls + '-lab" style="position:absolute;left:628px;top:488px;font-size:28px;font-weight:600;color:var(--accent)">Hayır</div>';
    const o = {
      markup: '<div class="' + cls + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:900px;height:980px;transform-origin:0 0;transform:scale(' + s + ')">' + svg + tx + '</div>',
      bind(root) {
        const qa = (q) => [...root.querySelectorAll('.' + cls + q)];
        Object.assign(o, { n: qa('-n'), sh: qa('-sh'), h: qa('-h'), b: qa('-b'), e: qa('-e'), t: qa('-t'), l: qa('-l'), a: qa('-a'), lab: qa('-lab'), tok: root.querySelector('.' + cls + '-tok'), box: root.querySelector('.' + cls) });
      },
      // d: şekillerin çizilme oranı, l: okların, g: parlama, e: kırmızı çerçeve (hepsi 0–1)
      apply(d, l, g, e) {
        o.n.forEach((n, i) => {
          const p = d ? d[i] : 1, a = g ? g[i] || 0 : 0, r = e ? e[i] || 0 : 0, f = W.eo(W.sg(p, 0.5, 1));
          o.b[i].style.strokeDashoffset = (1 - W.eio(W.sg(p, 0, 0.65))).toFixed(4);
          o.b[i].style.fillOpacity = f.toFixed(3);
          o.sh[i].style.opacity = f.toFixed(3);
          o.t[i].style.opacity = W.eo(W.sg(p, 0.6, 1)).toFixed(3);
          o.h[i].style.opacity = (a * 0.65).toFixed(3);
          o.e[i].style.opacity = r.toFixed(3);
          n.style.transform = 'scale(' + (1 + 0.025 * a + 0.03 * r).toFixed(4) + ')';
        });
        o.l.forEach((x, i) => { const p = l ? l[i] : 1; x.style.strokeDashoffset = (1 - W.eio(p)).toFixed(4); o.a[i].style.opacity = W.sg(p, 0.85, 1).toFixed(3); });
        o.lab[0].style.opacity = W.sg(l ? l[3] : 1, 0.4, 1).toFixed(3);
        o.lab[1].style.opacity = W.sg(l ? l[4] : 1, 0.4, 1).toFixed(3);
      },
      // Hardal sarısı top yalnızca bağlantı çizgilerinde ve şekil kenarlarında görünür, yazının üstüne hiç gelmez:
      // şekle girdiği kenarda durur (şekil parlar); ayrılırken şeklin çıkış kenarında belirip yoluna devam eder.
      // keys: [[varış anı, düğüm, atla?], ...] (atla: top söner ve yeni şeklin girişinde belirir); son: topun söndüğü an.
      at(t, keys, son) {
        const EN = { 1: [450, 162], 2: [450, 317], 3: [450, 455], 4: [210, 684], 5: [690, 684] }, EX = { 0: [450, 102], 1: [450, 258], 2: [450, 413], 4: [210, 784.5], 5: [690, 784.5] };
        const giris = (b, a) => (b === 6 ? (a === 5 ? [570, 915] : [330, 915]) : b === 0 ? EX[0] : EN[b]);
        const cikis = (a, b) => (a === 3 ? (b === 5 ? [630, 545] : [270, 545]) : EX[a]);
        const V = { '3-4': [[210, 545]], '3-5': [[690, 545]], '4-6': [[210, 915]], '5-6': [[690, 915]] }, g = [0, 0, 0, 0, 0, 0, 0];
        keys.forEach((k, j) => { const nx = keys[j + 1], ayr = nx ? nx[0] - 0.7 : son - 0.4; g[k[1]] = Math.max(g[k[1]], Math.min(W.sg(t, k[0] - 0.25, k[0]), 1 - W.sg(t, ayr, ayr + 0.35))); });
        let i = 0;
        keys.forEach((k, j) => { if (j && t >= k[0] - 0.7) i = j; });
        const k = keys[i], pr = keys[i - 1], nx = keys[i + 1];
        const yer = (j) => giris(keys[j][1], j ? keys[j - 1][1] : -1);   // j. durakta topun beklediği kenar
        const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
        let p = yer(i), op = 1;
        if (pr && k[2]) op = W.sg(t, k[0] - 0.35, k[0]);
        else if (pr && t < k[0]) {
          const d0 = Math.max(pr[0], k[0] - 0.7), pts = [cikis(pr[1], k[1])].concat(V[pr[1] + '-' + k[1]] || [], [yer(i)]), ds = [];
          let tot = 0;
          for (let a = 1; a < pts.length; a++) { const d = Math.hypot(pts[a][0] - pts[a - 1][0], pts[a][1] - pts[a - 1][1]); ds.push(d); tot += d; }
          let want = W.eio(W.sg(t, d0 + 0.1, k[0])) * tot;
          p = pts[0];
          for (let a = 1; a < pts.length; a++) { const d = ds[a - 1]; if (want <= d) { const f = d ? want / d : 0; p = [lerp(pts[a - 1][0], pts[a][0], f), lerp(pts[a - 1][1], pts[a][1], f)]; break; } want -= d; p = pts[a]; }
          if (!ayni(pts[0], yer(i - 1))) op = W.sg(t, d0, d0 + 0.12);
        }
        // Bekleme kenarından ayrılırken, çıkış başka bir kenardaysa top kısa süre söner (şeklin içinden geçmez).
        if (nx && !nx[2]) { const d1 = Math.max(k[0], nx[0] - 0.7); if (!ayni(cikis(k[1], nx[1]), yer(i))) op *= 1 - W.sg(t, d1 - 0.12, d1); }
        if (nx && nx[2]) op *= 1 - W.sg(t, nx[0] - 0.82, nx[0] - 0.7);
        o.tok.setAttribute('cx', p[0].toFixed(1));
        o.tok.setAttribute('cy', p[1].toFixed(1));
        o.tok.style.opacity = (op * Math.min(W.sg(t, keys[0][0] - 0.5, keys[0][0] - 0.2), 1 - W.sg(t, son - 0.4, son))).toFixed(3);
        return g;
      },
      // Veri Başla'dan Bitir'e adım adım ilerler; her adım 1 sn.
      run(t, t0, yes, step = 1) {
        return o.at(t, [0, 1, 2, 3, yes ? 4 : 5, 6].map((id, k) => [t0 + k * step, id]), t0 + 5 * step + 1.3);
      },
    };
    return o;
  },
  // Hesap makinesi: gövde, ekran, tuş ızgarası. Sol üst köşe (0,0), 260×340.
  calc(cls) {
    let k = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) k += '<rect class="' + cls + '-k" x="' + (30 + c * 52) + '" y="' + (130 + r * 48) + '" width="42" height="36" rx="6" style="fill:' + (c === 3 ? 'var(--main)' : 'var(--mist)') + ';transform-box:fill-box;transform-origin:center"/>';
    return '<g class="' + cls + '"><rect x="6" y="10" width="260" height="340" rx="26" style="fill:rgba(0,0,0,.09)"/><rect width="260" height="340" rx="26" style="fill:var(--slate)"/><rect x="26" y="28" width="208" height="78" rx="10" style="fill:var(--glow)"/>' +
      '<path d="M150 50 H212 M178 70 H212 M136 88 H212" style="stroke:var(--main);stroke-width:9;stroke-linecap:round"/>' + k + '</g>';
  },
});
kit.scene('not-hesaplayici', {
  init(kit) {
    this.f = W.flow(kit, 'nh-fl', 150, 150, 0.9);
    kit.stage.append(kit.h('<div class="ground"><div class="layer nh-cam">' + this.f.markup +
      '<svg class="art nh-art" viewBox="0 0 1920 1080"><g class="nh-calc" transform="translate(1560 150) rotate(4)">' + W.calc('nh-c') + '</g></svg>' +
      '<div class="words" style="left:1080px;top:560px;width:760px;gap:26px">' +
        '<div class="paper say nh-r1" style="position:relative;align-self:flex-start;border-left:0"><span style="color:var(--ok)">●</span> Ortalama ≥ 50 → Geçti</div>' +
        '<div class="paper say nh-r2" style="position:relative;align-self:flex-start"><span style="color:var(--accent)">●</span> Ortalama &lt; 50 → Kaldı</div>' +
        '<div class="nh-qbox" style="position:relative;margin-top:30px"><p class="big nh-q">Bu akış diyagramı doğru çalışır mı?</p><svg viewBox="0 0 600 30" style="display:block;width:600px;height:30px;margin-top:6px;overflow:visible"><path class="nh-under" pathLength="1" d="M4 18 Q160 6 300 14 T596 10" style="fill:none;stroke:var(--main);stroke-width:9;stroke-linecap:round;stroke-dasharray:1 1"/></svg></div>' +
      '</div>' +
      '<div class="paper tag nh-tag">Not Hesaplayıcı</div>' +
      '</div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    W.tear(kit, kit.stage, 31);
    this.f.bind(kit.stage);
    q('.nh-q').style.margin = '0';
    Object.assign(this, { cam: q('.nh-cam'), tag: q('.nh-tag'), r1: q('.nh-r1'), r2: q('.nh-r2'), qw: W.split(q('.nh-q')), under: q('.nh-under'), calc: q('.nh-c'), keys: [...kit.stage.querySelectorAll('.nh-c-k')] });
  },
  render(t) {
    t = W.zaman('not-hesaplayici', t);   // seslendirme zamanı → çizim zamanı
    W.push(this.cam, t, 35, 0.02);
    W.slip(this.tag, t, -0.4);
    // Şekiller yukarıdan aşağı tek tek çizilir.
    const ds = [3.4, 4.2, 5.0, 5.8, 6.7, 7.0, 7.8], ls = [3.9, 4.7, 5.5, 6.4, 6.6, 7.4, 7.6];
    const d = ds.map((s) => seg(t, s, s + 1)), l = ls.map((s) => seg(t, s, s + 0.55));
    // Seslendirmede söz edilen şekil kısa süre parlar.
    // Seslendirmeyle eşzamanlı: top anlatılan şekle gider, şekil parlar.
    // "Önce üç sınav notu girilir" → girdi, "ortalaması hesaplanır" → işlem, "50 veya üzerindeyse" → karar,
    // "Geçti" → Geçti çıktısı, "50'nin altındaysa" → yeniden karar, "Kaldı" → Kaldı çıktısı.
    const g = this.f.at(t, [[11.2, 0], [11.9, 1], [14.5, 2], [17.2, 3], [20.8, 4], [21.7, 3, 1], [22.9, 5]], 25.0);
    this.f.apply(d, l, g);
    this.calc.style.transformBox = 'fill-box';
    this.calc.style.transformOrigin = 'center';
    W.pop(this.calc, t, 0.2, 0.8);
    this.keys.forEach((k, i) => { const ph = ((t * 1.4 - i * 0.37) % 6 + 6) % 6; k.style.transform = 'scale(' + (ph < 0.5 ? 1 - 0.12 * Math.sin(Math.PI * ph / 0.5) : 1).toFixed(3) + ')'; });
    W.slip(this.r1, t, 17.6, -50, 0, -1.5);
    W.slip(this.r2, t, 21.6, -50, 0, 1.5);
    W.rise(this.qw, t, 26.6);
    this.under.style.strokeDashoffset = (1 - eio(seg(t, 27.8, 28.7))).toFixed(4);
  },
});