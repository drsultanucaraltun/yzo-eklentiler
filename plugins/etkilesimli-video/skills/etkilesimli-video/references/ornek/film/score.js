kit.score(function (S, T) {
  // Zemin müziği yok; yalnızca olaylarda kâğıt ve tık sesleri. Olay anları çizim zamanında yazılıdır ve
  // shared.js'deki W.TT ile aynı çapalarla seslendirme zamanına çevrilir (tablo burada kopyasıdır; birlikte güncellenir).
  const TT = {"giris":[[0,0],[3.39,1.6],[11.06,10.7],[17.41,17.05],[20,22.25]],"not-hesaplayici":[[0,0],[0.3,0.3],[2.5,2.5],[7.5,8.52],[10.85,13.14],[13.15,17.08],[16.58,21.86],[24.32,31.92],[28.5,37.38],[32.32,41.44],[35,47.32]],"deneme-1":[[0,0],[0.3,0.3],[2.29,2.88],[12,12.59],[18.01,19.05],[20,21.7],[23,24.7],[34,39.3]],"deneme-2":[[0,0],[0.3,0.3],[2.27,2.72],[10.6,11.05],[15.75,17.47],[18.81,20.85],[22,24.23],[26.18,29.65],[28,33.9],[30,36.2],[34,40.2],[38.6,44.8],[44.88,51.08],[51.27,57.54],[56.64,63.04],[65,72.88]],"deneme-3":[[0,0],[0.3,0.3],[2.3,2.64],[10.5,10.84],[16.13,17.38],[17,25.11],[20,28.11],[34,42.11]],"hata-nerede":[[0,0],[0.3,0.3],[2,2],[5.22,6.34],[8.66,10.56],[13,14.9],[16.9,19.1],[19.02,22.08],[23.63,27.66],[30,34.94]],"dusunelim":[[0,0],[0.3,0.3],[2,2],[7.27,8.06],[11.9,12.69],[17.81,18.75],[23.35,24.29],[28.65,29.59],[36,36.94]]};
  const at = (id, x) => {
    const c = TT[id];
    let y = x;
    if (x > 0) {
      y = null;
      for (let i = 1; i < c.length && y === null; i++) if (x <= c[i][0]) { const a = c[i - 1], b = c[i]; y = a[1] + (x - a[0]) * (b[1] - a[1]) / Math.max(1e-6, b[0] - a[0]); }
      if (y === null) { const z = c[c.length - 1]; y = z[1] + (x - z[0]); }
    }
    return T[id] + y;
  };
  const pops = (id, list, v) => list.forEach((x) => S.fx('pop', at(id, x), { vel: v || 46 }));
  const typing = (id, a, b) => { const ts = []; for (let x = a; x < b; x += 0.13) ts.push(at(id, x)); S.ticks(ts, { vel: 22 }); };
  const run = (id, t0) => { for (let k = 0; k < 6; k++) S.fx('tick', at(id, t0 + k), { vel: 46, pitch: 1 + k * 0.06 }); };
  // Giriş
  pops('giris', [0, 4.5, 7.2, 11.2]);
  S.fx('sparkle', at('giris', 12.3), { vel: 40 });
  // Not Hesaplayıcı
  pops('not-hesaplayici', [0, 0.25]);
  [3.4, 4.2, 5.0, 5.8, 6.7, 7.0, 7.8].forEach((x) => S.fx('click', at('not-hesaplayici', x), { vel: 30 }));
  pops('not-hesaplayici', [17.6, 21.6, 26.6], 40);
  // 1. deneme
  pops('deneme-1', [0]); typing('deneme-1', 3.0, 5.2); run('deneme-1', 6.4); typing('deneme-1', 12.0, 13.4);
  pops('deneme-1', [15.0, 16.0, 16.3], 40);
  S.fx('ding', at('deneme-1', 23.0), { vel: 52 }); S.fx('whoosh', at('deneme-1', 24.2), { dur: 0.6, vel: 30 });
  S.fx('thud', at('deneme-1', 27.4), { vel: 40 }); S.fx('pop', at('deneme-1', 30.0), { vel: 46 });
  // 2. deneme
  pops('deneme-2', [0]); typing('deneme-2', 2.6, 4.6); run('deneme-2', 5.0); typing('deneme-2', 10.6, 12.0);
  S.fx('thud', at('deneme-2', 14.45), { vel: 64 });
  S.fx('whoosh', at('deneme-2', 21.0), { dur: 0.8, vel: 34 });
  pops('deneme-2', [23.6, 23.9, 24.2], 40);
  [30.0, 34.0, 38.6].forEach((x) => { S.fx('click', at('deneme-2', x), { vel: 40 }); S.fx('whoosh', at('deneme-2', x + 0.05), { dur: 0.35, vel: 22 }); });
  const ck = []; for (let x = 39.4; x < 53; x += 0.5) ck.push(at('deneme-2', x)); S.ticks(ck, { vel: 18 });
  for (let i = 0; i < 5; i++) S.fx('pop', at('deneme-2', 42 + i * 1.7), { vel: 34 });
  // 3. deneme
  pops('deneme-3', [0]); typing('deneme-3', 3.0, 4.8); run('deneme-3', 5.2); typing('deneme-3', 10.6, 11.6);
  S.fx('ding', at('deneme-3', 11.7), { vel: 36 });
  pops('deneme-3', [12.4, 13.8, 14.1], 40);
  S.fx('ding', at('deneme-3', 20.0), { vel: 52 }); S.fx('whoosh', at('deneme-3', 21.4), { dur: 0.6, vel: 30 });
  pops('deneme-3', [22.4, 23.3, 24.2], 38);
  // Hata nerede
  pops('hata-nerede', [0, 2.6, 4.0], 42);
  S.fx('click', at('hata-nerede', 16.9), { vel: 60 }); S.fx('ding', at('hata-nerede', 17.05), { vel: 50 });
  pops('hata-nerede', [18.6, 19.0, 22.4, 25.0], 36); S.fx('thud', at('hata-nerede', 26.6), { vel: 44 });
  // Düşünelim
  pops('dusunelim', [0, 2.0], 40); S.fx('whoosh', at('dusunelim', 5.6), { dur: 0.7, vel: 26 });
  pops('dusunelim', [6.6, 11.9, 17.7, 23.3], 44);
  S.fx('whoosh', at('dusunelim', 29.6), { dur: 0.9, vel: 30 }); S.fx('chime', at('dusunelim', 30.6), { vel: 48 });
  S.master({ gain: -10, fadeOut: 2 });
});