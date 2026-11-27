# Oynatıcı

`assets/oynatici/index.html` bütün videolar için aynıdır ve değiştirilmez. Videoya özgü her şey `veri.js` içindedir.

## Klasör

```
oynatici/
  index.html      oynatıcı (değiştirmeyin)
  veri.js         zamanla.py üretir
  video.mp4       Motion Export (H.264 MP4)
  ileri.png       İleri butonu görseli
  ses/            cümle kayıtları (ana_01.m4a ...)
```

## veri.js

```js
window.VERI = {
  baslik: "…", video: "video.mp4", sesKlasoru: "ses/", storylineDegiskeni: "HazirMiyizBitti",
  sahneler: [ {"ad":"Giriş","son":22.25,"kam":0.022}, … ],          // son: sahnenin videodaki bitişi (sn)
  ses: [ ["ana_02.m4a","ana",3.1,"Önceki ünitelerde …"], … ],        // [dosya, grup, başlama anı, altyazı]
  etkilesimler: [ {"id":"e1","tur":"secim","durak":91.27,"devam":94.27,"dogru":1,"butonlar":[…],"geriBildirim":{…},"sesDali":{"dogru":"e1_dogru","yanlis":"e1_yanlis"}}, … ]
};
```

- Ses süreleri dosyalardan okunur; veri.js'e yazılmaz.
- `grup` "ana" ise ses videoyla birlikte çalar. Başka bir grupsa bir sorunun dalıdır ve yalnızca o cevap verilince çalar.
- BTY 9.4.1 örneğinde sahnelerde `eski` ve `tt` alanları da vardır. Bunlar eski zaman yöntemine aittir; yeni filmlerde kullanılmaz.

## Davranış

- Başlat butonuna basılınca video oynar. Seslendirme ve altyazı cümle cümle gelir; altyazı videonun altındaki şeritte görünür.
- Sahne sonunda video durur ve şeridin sağ ucunda İleri butonu çıkar.
- Durakta video durur, tıklama alanları belirir. Cevap verilmeden ileri sarılamaz; ilerleme çubuğunda açılmış bölüm görünür.
- Seçim sorusunda yanlış buton kırmızıya döner, geri bildirim kâğıdı açılır ve cevabın dalı çalar. Kart açmada video tıklayınca devam eder. Hatalı adımı bulmada yanlış tıklama hakkı azaltır ve uyarı sesini çalar.
- Geri sarılınca o noktadan sonraki sorular sıfırlanır.
- Video bitince `storylineDegiskeni` Storyline'da `true` olur.
- Altyazı, oynatma hızı, ses ve tam ekran düğmeleri vardır; boşluk tuşu oynatır, ilerleme çubuğu ok tuşlarıyla kaydırılır.
- Etkileşimde `atla: {dal: [a, b]}` varsa (zamanla.py yazar), o dal seçildiğinde video `a` anına gelince `b` anına atlar: kısa cevap dalı uzun dalı beklemez.
- Oynatma hızı menüsü 0,75×, Normal, 1,25×, 1,5× ve 2× seçeneklerini sunar. Video, seslendirme ve geri bildirim sesi birlikte hızlanır (ses perdesi korunur); duraklar ve sahne sonları her hızda tam yerinde durur. `defaultPlaybackRate` da ayarlanır, çünkü ses dosyası değişince tarayıcı hızı bu değere döndürür.

## Sınama listesi

`python3 scripts/sunucu.py 8930 <proje>/oynatici` → http://127.0.0.1:8930/

1. Konsolda hata yok. `window.__OYNATICI.sureler` bütün ses dosyalarının süresini gösteriyor.
2. Her durakta video duruyor ve tıklama alanları butonların ya da şekillerin tam üstünde. Bunu `konum-bulucu.html` ile de gör: aynı klasöre koy, durağa git, çerçeveler çizimle örtüşmeli.
3. Seçim sorularında iki seçenek de deneniyor: yanlış buton kırmızı oluyor, geri bildirim kâğıdı hiçbir yazının üstüne binmiyor, doğru dalın ve yanlış dalın sesi çalıyor.
4. `bul` etkileşiminde yanlış tıklamada hak azalıyor, uyarı sesi çalıyor. Doğru tıklamada video sürüyor.
5. Her sahne sonunda İleri butonu çıkıyor ve basınca bir sonraki sahne başlıyor. Son sahnenin sonunda video bitiyor.
6. Geri sarınca sorular sıfırlanıyor; ileri sarınca cevaplanmamış soru atlanamıyor.
7. Altyazı ile ses aynı anda; bir cümle bitmeden ötekinin sesi başlamıyor.

Tarayıcıdan sınarken JS ile hızlıca dolaşılabilir:

```js
const O = window.__OYNATICI;
O.git(89.6); O.video.play();                    // durağın biraz önceye git
O.bekleyen() && O.bekleyen().id                  // durakta mı?
document.querySelector('.alan[data-etk="e1"][data-i="1"]').click();
O.ses()                                          // çalan ses dosyası
O.ileriBekliyor()                                // sahne sonunda mı?
```

## Sık sorunlar

- **Video sarılmıyor ya da duraklar atlanıyor:** sunucu Range desteklemiyordur. `scripts/sunucu.py` kullan. Storyline ve web sunucuları Range'i destekler.
- **"Video dosyası bulunamadı":** dosya `video.mp4` adıyla `index.html`'in yanında olmalıdır.
- **Ses gelmiyor:** dosya adı veri.js'teki adla aynı mı (uzantı dahil)? Tarayıcı ilk tıklamadan önce sesi açmaz; Başlat butonu bu yüzden vardır.
- **Tıklama alanı kaymış:** senaryo.json'daki konumu filmdeki çizimle karşılaştır. Kamera itmesi (`kam`) filmle aynı olmalıdır; zamanla.py ikisini de aynı değerden üretir.
- **İleri butonu bir sahnede çalışmıyor:** sahne `son` değerleri filmin scenes.json süreleriyle birebir aynı olmalıdır. zamanla.py çıktısını ikisine de uygula.

## Teslim

- **Storyline:** Ekle → Web Nesnesi → `oynatici` klasörünü seç → "Show in slide". Boyut 16:9; altyazı şeridi ve kontrol çubuğu için yüksekliği biraz fazla ver.
- **EBA:** Storyline projesi SCORM olarak yayımlanır; web nesnesi pakete girer.
- **İnceleme bağlantısı:** klasör GitHub Pages ya da Vercel'e konabilir. Yalnızca kullanıcı isterse ve onay verirse yayımla.
- Teslimden önce `konum-bulucu.html` dosyasını klasörden çıkar.
