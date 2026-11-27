# Film stili (YZO yırtık kâğıt)

Bu stil BTY 9.4.1 videosunda (Articulate inceleme içeriğinin 3–6. sahneleri örnek alınarak) oturdu. Ekipteki bütün videolar aynı görünmelidir. Örnek modüller: `references/ornek/film/`.

## Kare ve renkler

- Kare 1920×1080, zemin **beyaz** (`#FFFFFF`), 30 fps. Kenarlarda en az 60 px boşluk bırakılır.
- Yazı tipi Lexend'dir (400, 600 ve 700 ağırlıkları). scenes.json → `"fonts":{"sans":{"family":"Lexend","weights":[400,600,700]}}`.
- Renkler `base.css` içinde değişken olarak tanımlıdır; doğrudan renk kodu yazma:

| Değişken | Renk | Kullanım |
|---|---|---|
| `--ground` | #FFFFFF | zemin, koyu kâğıt üstündeki yazı |
| `--main` | #2B62B0 | başlık kâğıdı, çizgiler, durak halkası, vurgu çerçevesi |
| `--second` | #1C2B45 | yazı, koyu kâğıt (`.paper.navy`), butonlar |
| `--accent` | #B5452F | hata, yanlış, üstü çizili sonuç |
| `--ok` | #2E7D4F | doğru cevap, onay |
| `--warn` | #E0A92E | hardal: o an anlatılan öğeyi gösteren hale, ok ya da top |
| `--paper`, `--haze`, `--mist`, `--steel`, `--slate` | lacivertin açık tonları | kâğıt zemini, ikincil yazı, ince çizgiler |
| `--glow`, `--okwash`, `--redwash` | açık mavi, yeşil ve kırmızı yıkamalar | arka plan vurguları |

## Bileşenler (base.css)

- `.paper`: yırtık kenarlı kâğıt. Sahnede `W.tear(kit, kit.stage, tohum)` çağrılınca kenarlar yırtılır. Renk sınıfları: `navy`, `blue`, `red`, `ok`.
- `.paper.tag`: **sahne başlığı**. Ortalı, mavi, `top:42px`, 48 px yazı. Her sahnede vardır ve `W.slip(this.tag, t, -0.4)` ile gelir. Başlık yazısı senaryodaki sahne adıdır ("Test: 1. Deneme", "Hata Nerede?", "Düşünelim").
- `.big` (64 px, 700): soru ve ana cümle. `.say` (42 px): açıklama. `.sub` (40 px). `.btn` (46 px, 700): buton yazısı.
- `.words`: alt alta satırlar. `W.split()` ve `W.rise()` ile kelime kelime yükselir.
- `.layer`: kamera katmanı (`transform-origin:960px 540px`). Sahnedeki her şey bunun içindedir.

## Yerleşim

- Başlık kâğıdı üstte ortadadır. İçerik y = 140'tan başlar.
- İki sütunlu sahnelerde sol sütun (x 60–840) çizim, şema ya da diyagram içindir. Sağ sütun (x 880–1840) çıktı penceresi, soru, butonlar ve geri bildirim içindir.
- Seçim butonları 300×104 boyutundadır ve aralarında 44 px boşluk vardır. Sağ sütunda y ≈ 650–670'e konur. Geri bildirim kâğıdı butonların altındadır (y ≈ 800).
- Altyazı filme yazılmaz; oynatıcı videonun altındaki şeritte gösterir. Filmin alt 60 px'i boş kalabilir.
- **Hiçbir anda metin ya da görsel üst üste binmez.** Durak karesi, cevaptan sonra açılan geri bildirim kâğıdı ve kamera itmesinin sonu da buna dahildir. Yeni bir öğe gelecekse eskisi çekilir ya da yer açılır; arkada yarı saydam bırakılmaz.

## Hareket

- Kâğıtlar `W.slip` ile kayıp yerleşir. Simge ve kutular `W.pop` ile büyüyerek gelir. Yazılar `W.rise` ile kelime kelime, `W.fade` ile yumuşakça gelir. Sahne boyunca yavaş itme için `W.kamera(this.cam, '<sahne>', t)` kullanılır.
- **Her olay bir cümleye bağlanır.** Bir öğe, anlatıldığı cümlenin başında (`W.an(S,'ana_08') - 0.2`) ya da cümlenin içinden bir anda (`W.ara(S,'ana_10',0.6)`) gelir. Sabit saniye yazılmaz.
- O an anlatılan öğe hardal hale ya da okla gösterilir. Akış diyagramında ilerleyen top yazının üstüne çıkmaz, şeklin giriş kenarında durur. Bir sahnede hangi işaret yöntemi kullanıldıysa sonraki sahnelerde de o kullanılır.
- Oklar ve bağlantılar, bağladıkları şekillerle birlikte gelir. Önce ya da sonra gelmez.
- **Akış diyagramı şekilleri:** Başla/Bitir oval, veri girişi paralelkenar, işlem dikdörtgen, karar eşkenar dörtgendir. **Ekrana yazdır (çıktı) dalgalı alt kenarlı dörtgendir** (belge şekli), paralelkenar değildir (Kasım 2026 revizesi). Örnek çizim: `references/ornek/film/scene-not-hesaplayici.js` içindeki `doc` yolu; çıkış oku dalganın ortasından başlar, yazı dalganın üstünde kalır.
- **Akış diyagramı yazıları:** Çıktı şekline yalnız çıktının kendisi yazılır ("Ort", "Geçti", "Kaldı"); "yazdır" sözcüğü kullanılmaz. Her ok bağlandığı şeklin kenarına değer; döngü dönüş oku ana hatta birleşir, ucu boşlukta kalmaz. Bilerek eksik bırakılan ok (öğrencinin bulacağı hata) senaryoda yazılıdır.
- Hiçbir şey saniyede üç kezden fazla yanıp sönmez. Hiçbir sahne bir saniyeden kısa değildir.

## Etkileşim çizimi

- **Durak karesi:** `W.durak(S,'e1')` anında soru, seçenekler ve karar için gereken bütün bilgi tam olarak görünür. Bu andan 0,2 sn önce bütün gelişler bitmiş olmalıdır. Video orada donar; donmuş kare eksik görünmemelidir.
- Durak halkası (`W.ring`, `W.secenek` içinde hazırdır) `durak` ile `devam` arasında nefes alır.
- **Cevaptan sonra** (`W.devam`) doğru seçenek yeşile döner ve tik işareti gelir; yanlış seçenek soluklaşır. Bu görsel iki dal için de doğrudur. Yanlış seçilen butonu oynatıcı kırmızıya boyar ve geri bildirim kâğıdını oynatıcı açar. Filme yalnızca doğru cevabı çiz.
- Tıklama alanları (`butonlar`, `alanlar`) filmdeki çizimle aynı sayılardan gelir. Konumu senaryo.json'a yazdığın sayılarla çiz; tahminle çizme.
- Kart açma (`tikla`): kapalı kart durakta görünür, `devam` anında açılır. Seslendirme kartın içeriğini okur.
- Hatalı adımı bulma (`bul`): bütün adaylar durakta açıkça seçilebilir olmalıdır. `devam` anında doğru öğe kırmızı çerçeveyle vurgulanır, sonra açıklaması gelir.

## Sahne iskeleti

```js
kit.scene('deneme-1', {
  init(kit) {
    this.c = W.secenek('d1-ch', ['Doğru', 'Hatalı'], 880, 650);   // .konumlar → senaryo.json "butonlar"
    kit.stage.append(kit.h('<div class="ground"><div class="layer d1-cam">' +
      '<div class="words" style="left:880px;top:520px;width:960px"><p class="big d1-q" style="font-size:58px">Bu sonuç doğru mu?</p></div>' +
      this.c.markup +
      '<div class="paper tag d1-tag">Test: 1. Deneme</div>' +
      '</div></div>'));
    W.tear(kit, kit.stage, 47);
    this.c.bind(kit.stage);
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.d1-cam'), tag: q('.d1-tag'), qw: W.split(q('.d1-q')) });
  },
  render(t) {
    const S = 'deneme-1';
    W.kamera(this.cam, S, t);
    W.slip(this.tag, t, -0.4);
    W.rise(this.qw, t, W.an(S, 'ana_17') - 0.2);
    this.c.apply(t, W.an(S, 'ana_17') + 0.4, W.durak(S, 'e1'), W.devam(S, 'e1'), 1);
  },
});
```

## İçerik kuralları

- Ekrandaki sayısal örnekler gerçek hayatla tutarlıdır; ortalama ve yüzde gibi hesapları kendin yeniden yap.
- Ekranda gerçek kişi adı, öğrenci bilgisi ya da kurum logosu olmaz. Örnek adlar kurgusaldır.
- Türk bayrağı süs, eşya ya da etkinlik malzemesi olarak kullanılmaz.
- 18 yaş altına uygun, sade bir dil kullanılır. Ekrandaki cümleler seslendirmeyle aynı ya da onun kısaltmasıdır; çelişmez.
