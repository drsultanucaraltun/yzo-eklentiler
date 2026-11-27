# senaryo.json biçimi

Projenin tek kaynağı bu dosyadır. `zamanla.py` filmin zamanlarını ve oynatıcının `veri.js` dosyasını buradan üretir. Konum, metin ya da sıra değişince önce senaryo.json düzenlenir, sonra betik yeniden çalıştırılır. `veri.js` elle düzenlenmez.

Tam örnek: `references/ornek/senaryo.json` (BTY 9.4.1 Hazır mıyız, 7 sahne, 6 etkileşim).

## Üst düzey

```json
{
  "baslik": "Algoritma, Akış Diyagramı ve Test",
  "storylineDegiskeni": "HazirMiyizBitti",
  "video": "video.mp4",
  "ayar": { "ara": 0.35 },
  "sahneler": [ ... ]
}
```

| Alan | Anlamı |
|---|---|
| `baslik` | Oynatıcının sekme başlığı. |
| `storylineDegiskeni` | İsteğe bağlı. Video bitince Storyline'da `true` yapılacak değişkenin adı. |
| `video` | Varsayılan `video.mp4`. |
| `ayar` | İsteğe bağlı ince ayarlar (aşağıda). |

`ayar` alanları ve varsayılanları:

| Ayar | Varsayılan | Anlamı |
|---|---|---|
| `bas` | 0.3 | Sahnenin ilk cümlesinden önceki boşluk (başlık kâğıdı bu sırada gelir). |
| `ara` | 0.2 | İki cümle arasındaki boşluk (kayıtların kendi baş/son payı ayrıca ~0,2 sn ekler). |
| `durakPayi` | 0.5 | Durağa bağlanan cümlenin bitişiyle durak arasındaki süre. |
| `kuyruk` | 0.5 | Son cümleden sonra sahnenin süresi. |
| `kam` | 0.018 | Sahne boyunca yavaş kamera itmesi (%1,8 büyüme). |
| `harfSaniye` | 13 | `--tahmin` kullanıldığında saniyede okunan harf sayısı. |
| `sesUzantisi` | m4a | Kaydı henüz olmayan cümlenin varsayılan uzantısı. |

## Sahne

```json
{ "id": "deneme-1", "ad": "Test: 1. Deneme", "kam": 0.018, "kuyruk": 0.8, "enAz": 0, "akis": [ ... ] }
```

- `id`: küçük harf, rakam ve `-`. Motion'daki sahne kimliğiyle aynıdır (`scene-<id>.js`).
- `ad`: sahnenin adı.
- `bas`, `kuyruk`, `kam`: o sahne için ayarı değiştirir. `enAz`: sahnenin en kısa süresi (sn); seslendirme bittikten sonra bir animasyon sürecekse kullanılır.
- `akis`: sahnede sırayla olan şeyler. Her öğe ya bir **cümle** ya da bir **etkileşim**dir.

## Cümle

```json
{ "cumle": "ana_15", "metin": "Akış diyagramını ilk olarak 60, 70 ve 80 notlarıyla deniyoruz.", "once": 1.5 }
```

- `cumle`: kayıt dosyasının adı, uzantısız. Küçük harf, rakam ve `_` kullanılır. Ana anlatım `ana_01`, `ana_02`… diye adlandırılır.
- `metin`: senaryodaki metnin aynısıdır ve altyazı olarak gösterilir.
- `once`: isteğe bağlı. Bu cümleden önce eklenecek boşluktur (sn). Bir animasyonun cümleden önce bitmesi gerektiğinde kullanılır, ör. programın çalışması ya da bir şeklin çizilmesi. Eksi değer araya girer.

## Etkileşim

```json
{ "etkilesim": { "id": "e1", "tur": "secim", ... } }
```

Ortak alanlar:

- `id`: `e1`, `k1`… Filmde `W.durak('<sahne>','e1')` ile kullanılır.
- `tur`: `secim`, `tikla` ya da `bul`.
- `once`: duraktan önce eklenecek boşluk.
- `gecis`: duraktan sonra videonun devam ettiği ana kadar geçen süre (`devam = durak + gecis`). Varsayılan değerler: seçim için 1, bul için 1, tıkla için 0,6. Bu aralıkta durak halkası nefes alır. Cevaptan sonra oynatıcı videoyu `devam` anına atlatır, film de doğru cevabı o anda göstermeye başlar.

Konumlar her zaman **1920×1080 film karesine göre** piksel olarak verilir: sol üst köşe `x`, `y`, genişlik `w`, yükseklik `h`. Kamera itmesini oynatıcı kendisi uygular.

### `secim`: seçenekli soru (Doğru/Hatalı, Evet/Hayır, 2–4 seçenek)

```json
{ "etkilesim": {
  "id": "e1", "tur": "secim", "gecis": 3.0, "dogru": 1,
  "butonlar": [ {"x":880,"y":650,"w":300,"h":104,"ad":"Doğru"}, {"x":1224,"y":650,"w":300,"h":104,"ad":"Hatalı"} ],
  "geriBildirim": { "x": 880, "y": 800, "dogru": "Doğru tespit! Beklenen ortalama: 70", "yanlis": "Tekrar düşünelim. Beklenen ortalama: 70" },
  "dallar": {
    "dogru":  [ {"cumle":"e1_dogru_01","metin":"Doğru tespit! Notların hiçbiri 100’ü geçmiyor."}, ... ],
    "yanlis": [ {"cumle":"e1_yanlis_01","metin":"Tekrar düşünelim. Ortalama, ..."}, ... ]
  }
} }
```

- `dogru`: doğru seçeneğin sırası, 0'dan başlar.
- `butonlar`: filmdeki butonların yeri. `ad` hem ekran okuyucu etiketidir hem de yanlış seçilince kırmızıya dönen butonun yazısıdır. Filmde `W.secenek('d1-ch', ['Doğru','Hatalı'], 880, 650)` kullanılırsa `.konumlar` bu diziyi verir.
- `geriBildirim`: cevaptan sonra açılan kâğıdın sol üst köşesi ve iki metni. Kâğıt filmdeki hiçbir yazının üstüne düşmemelidir.
- `dallar`: isteğe bağlı. Cevaba göre çalan seslendirmedir; iki dal da `devam` anında başlar. **Dallı etkileşim sahnenin son öğesidir.** İki dal sürerken filmde doğru cevabı gösteren tarafsız bir görsel akar.
- **Dallardan sonra ortak cümle** (senaryoda "Her iki dalda ardından S06 seslendirilir"): cümle iki dala da yazılır, ilk ortak cümleye `"ortak": true` konur. zamanla.py iki dalda ortak cümleyi aynı anda başlatır; filmdeki ortak olaylar (damga, çerçeve, kartlar) `W.an(sahne, '<doğru dalın ortak cümlesi>')` anına bağlanır. Yanlış daldaki kopyaya `"kayit": "e2_dogru_02"` yazılır: ayrıca okunmaz, aynı kayıt kullanılır.
- Kısa dal ortak cümleyi 1,4 sn'den uzun bekleyecekse zamanla.py etkileşime `atla` ekler; oynatıcı o dalda videoyu ortak cümlenin 1 sn öncesine atlatır. Bu yüzden ortak cümleden 1 sn önceye kadar filmde yeni bir şey gösterme (ör. çıktının değişmesi `W.an(...) - 0.9`'da başlasın).

### `tikla`: kart açma ya da “tıklayınız” durağı

```json
{ "etkilesim": { "id": "k1", "tur": "tikla", "gecis": 2.0,
  "alanlar": [ {"x":1010,"y":190,"w":834,"h":176,"ad":"1. kartı açınız."} ] } }
```

Video durur ve öğrenci alana tıklayınca devam eder. Art arda gelen kartlarda her kart ayrı bir etkileşimdir. Kartın seslendirmesi etkileşimden hemen sonraki cümledir.

### `bul`: hatalı adımı/parçayı bulma (deneme hakkı)

```json
{ "etkilesim": { "id": "e4", "tur": "bul", "gecis": 3.9, "dogru": 2, "hak": 3,
  "alanlar": [ {"x":169.1,"y":157,"w":225.6,"h":79,"ad":"Başla adımı"}, ... ],
  "hakGostergesi": { "x": 1060, "y": 301 },
  "yanlisGeriBildirim": { "x": 1060, "y": 404, "metin": "Bu adım doğru çalışıyor.",
    "cumle": "e4_yanlis_01", "sesMetni": "Bu adım beklendiği gibi çalışıyor. Ortalamanın hesaplandığı adımı yeniden inceleyiniz." } } }
```

- Öğrenci yanlış alana tıklarsa alan kırmızı yanar, hak bir azalır, kısa geri bildirim yazısı çıkar ve `cumle` sesi çalar. Hak bitince ya da doğru alan bulununca video `devam` anından sürer.
- `hakGostergesi`: “Deneme hakkı: 2 ●●○” kâğıdının sol üst köşesi. İlk yanlıştan sonra görünür.
- Ardından gelen ana cümleler doğru alanı açıklar ("Evet, hata bu adımda!").

## Kontrol listesi

- Bütün cümle adları benzersiz mi? Metinler senaryoyla aynı mı?
- Her etkileşimin konumu filmdeki çizimle aynı sayılardan mı geliyor?
- Dallı soru sahnenin sonunda mı?
- `zamanla.py` toplamı 300 sn'nin altında mı?
