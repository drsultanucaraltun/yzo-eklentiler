kit.score(function (S, T) {
  // Müzik yok: anlatımı oynatıcı çalar. Yalnızca olaylarda kâğıt, tık ve damga sesleri.
  // Z, shared.js'deki W.SAHNE'nin kopyasıdır (guncelle.py ikisini birlikte günceller).
  const Z = {"beklenen-ve-cikan":{"dur":19.91,"kam":0.022,"an":{"ana_01":[1.2,4.57],"ana_02":[5.17,7.47],"e1_dogru_01":[8.97,14.1],"e1_dogru_02":[14.3,19.41],"e1_yanlis_01":[8.97,13.93],"e1_yanlis_02":[14.3,19.41]},"durak":{"e1":[7.97,8.97]}},"deneme-1":{"dur":30.98,"kam":0.018,"an":{"ana_03":[0.8,3.96],"ana_04":[5.16,7.18],"ana_05":[7.88,11.69],"e2_dogru_01":[13.19,16.02],"e2_dogru_02":[20.93,26.59],"e2_dogru_03":[27.09,30.48],"e2_yanlis_01":[13.19,20.13],"e2_yanlis_02":[20.93,26.59],"e2_yanlis_03":[27.09,30.48]},"durak":{"e2":[12.19,13.19]}},"deneme-2":{"dur":22.73,"kam":0.015,"an":{"ana_06":[1.2,3.87],"ana_07":[4.87,8.47],"ana_08":[10.27,11.99],"ana_09":[13.79,17.92],"ana_10":[18.42,22.23]},"durak":{"e3":[12.49,13.49]}},"deneme-3":{"dur":29.46,"kam":0.018,"an":{"ana_11":[0.8,4.45],"ana_12":[5.45,8.88],"ana_13":[9.38,13.49],"ana_14":[15.09,17.58],"e4_dogru_01":[19.08,23.58],"e4_dogru_02":[24.66,28.96],"e4_yanlis_01":[19.08,24.16],"e4_yanlis_02":[24.66,28.96]},"durak":{"e4":[18.08,19.08]}},"deneme-4":{"dur":26.66,"kam":0.016,"an":{"ana_15":[1.2,4.8],"ana_16":[5.6,10.94],"ana_17":[12.34,14.08],"ana_18":[15.88,21.13],"ana_19":[21.63,26.16]},"durak":{"e5":[14.58,15.58]}},"hasar-raporu":{"dur":25.26,"kam":0.016,"an":{"ana_20":[0.8,4.7],"ana_21":[6.1,7.89],"ana_22":[9.29,13.91],"ana_23":[15.31,17.24],"ana_24":[18.64,20.59],"ana_25":[21.19,24.76]},"durak":{"k1":[5.2,5.8],"k2":[8.39,8.99],"k3":[14.41,15.01],"k4":[17.74,18.34]}},"dusunelim":{"dur":18.96,"kam":0.016,"an":{"ana_26":[0.8,3.05],"ana_27":[3.55,6.15],"ana_28":[6.65,9.04],"ana_29":[9.54,12.75],"ana_30":[13.35,17.16]},"durak":{}}};
  const an = (s, c) => T[s] + Z[s].an[c][0], bit = (s, c) => T[s] + Z[s].an[c][1], ara = (s, c, f) => an(s, c) + (bit(s, c) - an(s, c)) * f;
  const du = (s, e) => T[s] + Z[s].durak[e][0], dv = (s, e) => T[s] + Z[s].durak[e][1];
  const pop = (t, v) => S.fx('pop', Math.max(0, t), { vel: v || 40 });
  const yaz = (a, b) => { const ts = []; for (let x = a; x < b; x += 0.12) ts.push(x); S.ticks(ts, { vel: 18 }); };
  // 1. Beklenen ve Çıkan
  let s = 'beklenen-ve-cikan';
  pop(T[s], 44); yaz(an(s, 'ana_01') + 0.1, an(s, 'ana_01') + 1.1); yaz(bit(s, 'ana_01') - 0.1, bit(s, 'ana_01') + 0.5);
  pop(an(s, 'ana_02') + 0.5, 34); pop(an(s, 'ana_02') + 0.8, 34); pop(dv(s, 'e1'), 40);
  S.fx('thud', an(s, 'e1_dogru_02') + 0.1, { vel: 34 }); S.fx('thud', an(s, 'e1_dogru_02') + 0.45, { vel: 34 }); pop(ara(s, 'e1_dogru_02', 0.7), 38);
  // 2. Test: 1. Deneme
  s = 'deneme-1';
  pop(T[s], 44); pop(an(s, 'ana_03') - 0.2, 36); for (let i = 0; i < 5; i++) S.fx('click', an(s, 'ana_03') + 0.7 + i * 0.4, { vel: 22 });
  pop(an(s, 'ana_04') - 0.5, 36); yaz(an(s, 'ana_04') + 0.1, an(s, 'ana_04') + 0.9);
  for (let i = 0; i < 5; i++) S.fx('tick', an(s, 'ana_05') + 0.2 + i * 0.5, { vel: 30, pitch: 1 + i * 0.05 });
  pop(ara(s, 'ana_05', 0.55) + 0.4, 34); pop(ara(s, 'ana_05', 0.55) + 0.7, 34); pop(dv(s, 'e2'), 40);
  yaz(an(s, 'e2_dogru_02') - 0.6, an(s, 'e2_dogru_02') + 0.1); S.fx('thud', ara(s, 'e2_dogru_02', 0.12) + 0.1, { vel: 56 });
  // 3. Test: 2. Deneme
  s = 'deneme-2';
  pop(T[s], 44); for (let i = 0; i < 7; i++) S.fx('click', an(s, 'ana_06') - 0.4 + i * 0.32, { vel: 20 });
  pop(an(s, 'ana_07') - 0.5, 36); yaz(an(s, 'ana_07') + 0.1, an(s, 'ana_07') + 1.6);
  { const ts = []; let k = an(s, 'ana_07') + 1.3, st = 0.5; while (k + st < du(s, 'e3') - 0.3) { k += st; ts.push(k); st = Math.max(0.16, st * 0.9); } S.ticks(ts, { vel: 16 }); }
  pop(an(s, 'ana_08') + 0.3, 30); S.fx('thud', dv(s, 'e3'), { vel: 40 }); S.fx('sparkle', an(s, 'ana_10') + 0.2, { vel: 30 });
  // 4. Test: 3. Deneme
  s = 'deneme-3';
  pop(T[s], 44); pop(an(s, 'ana_11') - 0.2, 36); for (let i = 0; i < 5; i++) S.fx('click', an(s, 'ana_11') + 0.8 + i * 0.4, { vel: 22 });
  yaz(an(s, 'ana_12') + 0.2, an(s, 'ana_12') + 1.0); S.fx('ding', an(s, 'ana_12') + 1.0, { vel: 26 });
  { const c0 = an(s, 'ana_13') + 0.2, c1 = bit(s, 'ana_13') + 0.9, ts = []; for (let i = 0; i < 30; i++) ts.push(c0 + (c1 - c0) * Math.sqrt(i / 30)); S.ticks(ts, { vel: 14 }); S.fx('thud', c1 + 0.3, { vel: 52 }); }
  pop(an(s, 'ana_14') + 0.5, 34); pop(an(s, 'ana_14') + 0.8, 34); pop(dv(s, 'e4'), 40);
  // 5. Test: 4. Deneme
  s = 'deneme-4';
  pop(T[s], 44); for (let i = 0; i < 6; i++) S.fx('click', an(s, 'ana_15') - 0.5 + i * 0.34, { vel: 20 });
  pop(an(s, 'ana_16') - 0.5, 36); yaz(an(s, 'ana_16') + 0.1, an(s, 'ana_16') + 0.8);
  S.fx('thud', bit(s, 'ana_16') + 0.45, { vel: 52 }); pop(an(s, 'ana_17') + 0.3, 30);
  S.fx('thud', dv(s, 'e5'), { vel: 40 }); pop(an(s, 'ana_19') + 0.1, 38);
  // 6. Hasar Raporu
  s = 'hasar-raporu';
  pop(T[s], 44); for (let i = 0; i < 4; i++) pop(an(s, 'ana_20') + 0.2 + i * 0.25, 30);
  ['k1', 'k2', 'k3', 'k4'].forEach((k) => S.fx('whoosh', dv(s, k), { dur: 0.45, vel: 26 }));
  // 7. Düşünelim
  s = 'dusunelim';
  pop(T[s], 44); ['ana_26', 'ana_27', 'ana_28', 'ana_29'].forEach((c) => pop(an(s, c) - 0.35, 34));
  S.fx('chime', an(s, 'ana_30') + 0.3, { vel: 40 });
  S.master({ gain: -10, fadeOut: 1.5 });
});
