---
name: etkilesimli-video
description: YZO etkileşimli ders videosu üretir. Bir senaryo belgesindeki bölümü (Hazır mıyız, Öğrenelim, Düşünelim vb.) beyaz zeminli, yırtık kâğıt stilinde bir Motion filmine çevirir. İnsan seslendirmesi için kayıt listesi çıkarır, filmi kayıt sürelerine göre zamanlar ve duraklı H5P tarzı bir oynatıcı paketi hazırlar. Oynatıcıda seçim sorusu, kart açma, hatalı adımı bulma ve İleri butonu vardır; paket Articulate'e web object olarak gömülür ve EBA'ya yüklenir. "Şu senaryodan video yap", "etkileşimli video hazırla", "bu sahneleri videoya çevir", "Hazır mıyız videosu yap", "seslendirme geldi, videoyu güncelle", "video çok uzun, kısalt", "oynatıcıdaki butonun yeri kaymış" gibi isteklerde kullan.
---

# Etkileşimli Video (YZO)

Bu beceri, BTY 9.4.1 "Hazır mıyız" videosunda (Kasım 2026) oturan süreci tekrarlar. Canlı örnek:
https://drsultanucaraltun.github.io/egitsel-oyunlar/oyunlar/bty-941-hazir-miyiz/

Ortaya çıkan ürün iki parçalıdır:

1. **Film (sessiz MP4):** Claude'un Motion türüyle yazılır. Kullanıcı Motion sayfasındaki **Export** düğmesiyle MP4'e çevirir. Filmde seslendirme ve altyazı yoktur.
2. **Oynatıcı klasörü:** `index.html` + `veri.js` + `video.mp4` + `ses/` + `ileri.png`. Oynatıcı videoyu durdurur, soruları sorar ve cümle cümle seslendirmeyi çalar. Altyazıyı videonun altındaki şeritte gösterir. Her sahne sonunda İleri butonu çıkar. Bu klasör Articulate Storyline'a web object olarak eklenir.

Seslendirmeyi insanlar yapar; yapay ses kullanılmaz. Ses ya cümle cümle ayrı dosyalar ya da bütün içeriğin okunduğu tek bir uzun kayıt olarak gelir; tek kayıt `kayit_bol.py` ile cümlelere bölünür. Film bu kayıtların sürelerine göre zamanlanır.

## Dosyalar

- `scripts/zamanla.py`: senaryo.json ve ses kayıtlarından film zamanlarını (`W.SAHNE`), sahne sürelerini ve oynatıcının `veri.js` dosyasını üretir. Kayıt listesini de yazar. Ek paket gerektirmez.
- `scripts/kayit_bol.py`: tek parça seslendirme kaydını konuşma adalarına ayırır, (anahtar varsa) yazıya döker ve özgün kaliteden cümle dosyalarına keser.
- `scripts/sunucu.py`: Range destekli yerel sunucu. Oynatıcıyı sınamak için gerekir; `python -m http.server` videoyu sardırmaz.
- `assets/motion/shared.js`, `assets/motion/base.css`: filmin ev stili ve yardımcıları. Her filme aynen konur.
- `assets/oynatici/index.html`, `assets/oynatici/ileri.png`: oynatıcı. **index.html'i değiştirme**, her şey `veri.js` içindedir.
- `assets/konum-bulucu.html`: videoyu açar. Fareyle çizilen alanın 1920×1080 koordinatını ve o anın zamanını verir. veri.js varsa tıklama alanlarını videonun üstüne çizer.
- `references/senaryo-bicimi.md`: senaryo.json biçimi. **senaryo.json yazmadan önce oku.**
- `references/film-stili.md`: renkler, yerleşim, bileşenler, hareket ve etkileşim çizim kuralları. **İlk sahneden önce oku.**
- `references/seslendirme.md`: seslendirme yapacak kişiye verilecek kayıt yönergesi.
- `references/oynatici.md`: veri.js alanları, oynatıcının davranışı, sınama listesi ve teslim.
- `references/ornek/`: BTY 9.4.1'in senaryo.json'u ve film modülleri (`film/`). Örnek sahneler eski zaman yöntemini (`W.TT`, `W.zaman`) kullanır. Yeni filmlerde `W.an` / `W.durak` kullan.
- `references/ornek-943/`: BTY 9.4.3'ün senaryo.json'u ve film modülleri. Güncel yöntemin örneğidir: sahneler `W.an` / `W.durak` kullanır; senaryoda ortak dal cümlesi (`"ortak"`, `"kayit"`) vardır. `film/shared-ek.js` algoritma ve akış diyagramı içerikleri için yardımcılar içerir: akış diyagramı ve üstünde gezen işaret (`W.akis`), numaralı algoritma kutusu (`W.algo`), program çıktısı penceresi (`W.win`), damga (`W.damga`), deneme hakkı (`W.hak`), Motion varlığından görsel (`W.ikon`). Gerekirse `assets/motion/shared.js` ile `W.SAHNE` bloğunun arasına eklenir. Sahnelerdeki PNG'ler o filmin Motion varlıklarıdır; yeni filmde görselleri yeniden yükle ya da çıkar.

## Süreç

### 1. Senaryoyu oku, kapsamı belirle

- Kullanıcıdan bunları öğren ya da belgeden çıkar: senaryo dosyası, hangi bölüm (sekme), kazanım kodu ve proje klasörü. Klasör belirtilmezse senaryonun yanında `<kazanım>-<bölüm>-video/` klasörünü aç.
- Word dosyasını macOS'ta `textutil -convert txt -stdout "dosya.docx"` ile okuyabilirsin. Başka sistemlerde docx becerisini ya da python-docx'i kullan. Belgede sahne numaralarını, ekran metinlerini, seslendirme metnini, soruları, seçenekleri, doğru cevabı, geri bildirimleri ve kartları bul.
- **Süre hedefi 3–3,5 dakikadır.** 4:42'lik BTY 9.4.1 videosu değerlendirmede "çok uzun" eleştirisi aldı ve 3:52'ye kısaltıldı. Bölüm 3,5 dakikayı aşacak gibiyse baştan kullanıcıyla neyin kısalacağını konuş. Motion 300 sn'den uzun filmi açmaz.
- Sahne başlıkları ("Test: 1. Deneme", "Düşünelim") ekranda yazılıdır; senaryoda seslendirme olarak geçse de varsayılan olarak **seslendirilmez**. Kullanıcı isterse eklenir.

### 2. senaryo.json'u yaz

`references/senaryo-bicimi.md` dosyasına göre `<proje>/senaryo.json` dosyasını yaz:

- Seslendirmeyi cümlelere böl. Her dosyada bir, en çok iki cümle olsun. Adlar `ana_01`, `ana_02`… biçimindedir. Soru dalları `e1_dogru_01`, `e1_yanlis_01` diye adlandırılır.
- Metni senaryodan **aynen** al. Yazım hatası ya da anlam sorunu görürsen düzeltme önerini kullanıcıya ayrıca bildir.
- Etkileşimlerin konumlarını (butonlar, alanlar, geri bildirim) şimdi kararlaştır. Sahne kodunda aynı sayıları kullan. Seçim butonları için `W.secenek(...).konumlar` çıktısını aynen yaz.
- Cevaba göre farklı seslendirilen (dallı) bir soru, sahnesinin son öğesidir. Dallardan sonra sahne biter.

### 3. Kayıt listesini çıkar, süreleri belirle

```bash
python3 <beceri>/scripts/zamanla.py <proje>
```

- Betik `ses/KAYIT-LISTESI.txt` dosyasını yazar. Kayıtlar yoksa hangi dosyaların eksik olduğunu söyler.
- `references/seslendirme.md` dosyasını `<proje>/SESLENDIRME-YONERGESI.md` adıyla kopyala. Kullanıcıya bu iki dosyayı seslendirme yapacak kişiye göndermesini söyle.
- **Seslendirme tek uzun kayıt olarak geldiyse** (ör. `İndirilenler/<seslendiren> - <kazanım>.wav`, bütün sekmeler bir arada):
  1. `python3 <beceri>/scripts/kayit_bol.py adala "<kayit.wav>" <proje> --son <sn>` ile konuşma adalarını çıkar. Bölüm genellikle kaydın başındadır; sekmeler senaryo sırasıyla okunur ve "Birinci bölüm", "Hazır mıyız" gibi bölüm anonsları ayrı adalar olarak görünür.
  2. `GEMINI_API_KEY` ortamdaysa (anahtarı yazdırma, yalnız `[ -n "$GEMINI_API_KEY" ]` ile denetle) `kayit_bol.py yaziya <proje>/kayit/ada <proje>/kayit/ada_dokum.json` ile adaları tek istekte yazıya dök. Anahtar yoksa adaları senaryo sırası ve süreleriyle eşle, belirsizlerde kullanıcıdan dinleyip doğrulamasını iste.
  3. Adaları cümlelere eşleyen `esle.json` dosyasını yaz. Virgüllü cümle birden çok ada olabilir; iki cümle tek adaya düşmüşse kayıttaki sessizlik noktasını zarftan bulup `"<"`/`">"` ile böl. Kısa başlık parçalarını model yanlış duyabilir ("Not hesaplayıcı" → "Not hesapladı"); sıraya güven.
  4. `kayit_bol.py kes "<kayit.wav>" <proje> <proje>/esle.json` ile kes. Kesilen dosyaları yeniden yazıya döküp senaryo metniyle karşılaştır; seslendirmen metinden ayrılmışsa **altyazıyı duyulan söze göre** düzelt ve farkları kullanıcıya bildir.
- Kayıtlar gelmediyse kullanıcıya tek bir soru sor: kayıtları mı bekleyelim, yoksa tahmini sürelerle filme mi başlayalım? Tahmini başlangıçta betiği `--tahmin` ile çalıştır. Son Export kayıtlar gelince yapılır; Export uzun sürdüğü için iki kez yapılmasın.
- Betik sahne sürelerini ve toplamı yazar. Cümle arası varsayılan 0,2 sn, sahne sonu 0,5 sn'dir (kayıtların kendi baş/son payıyla duyulan sessizlik ~0,4 sn olur). Toplam hedefi aşarsa önce `once` boşluklarını kıs, sonra içerikten neyin çıkabileceğini kullanıcıya önerip onay al.
- **Seslendirmeyi hızlandırma, kayıtların içinden kesme.** Kullanıcı 1,10x hızlandırmayı istemedi: "sesli kısma dokunma". Kısaltma yalnız boşluklardan ve onaylanan cümlelerin çıkarılmasından gelir.

### 4. Motion filmini yaz

- Motion türünden yeni bir film aç: Artifact tool, `type_url` `https://claude.ai/artifact/S4skLPbN9WeoFmuiTfaEFy`, `title` "<kazanım> <bölüm>". Tür bulunamazsa `Artifact {action:"list", scope:"types", type_query:"Motion"}` ile ara. Motion türü yoksa bunu kullanıcıya söyle. Sahneleri yine de `references/film-stili.md` dosyasına göre HTML/JS olarak hazırlayabileceğini ekle; MP4'ü bu durumda başka bir araçla almaları gerekir.
- Türün kendi talimatlarını izle. Şu kararlar bu beceride verilmiştir, Motion soru formunda sorma: **Stil** = YZO yırtık kâğıt (`film-stili.md`), **Renkler** = `#FFFFFF #2B62B0 #1C2B45 #B5452F`, **Uzunluk** = zamanla.py toplamı. Bunları tek satırda söyle ve devam et.
- Seslendirme filme konmaz, oynatıcı çalar. Film sessizdir. Müzik koyma. İstenirse yalnızca hafif efektler eklenebilir (kâğıt, tık).
- `modules/base.css`: `assets/motion/base.css` dosyasının içeriğini aynen kullan. scenes.json'da `fonts` alanını `{"sans":{"family":"Lexend","weights":[400,600,700]}}` yap, `background` alanını `#FFFFFF` yap.
- `modules/shared.js`: `assets/motion/shared.js` içeriği yazılır. Sonuna `<proje>/zaman/film-zaman.js` içeriği aynen eklenir.
- `scenes.json`: sahne `id`'leri senaryo.json ile aynıdır. `dur` değerleri `zaman/sahne-sureleri.json` dosyasından alınır.
- Her sahnede `render(t)` olayları cümlelere bağlar: `W.an('deneme-1','ana_15')`, `W.bit(...)`, `W.ara(...,0.5)`, `W.durak('deneme-1','e1')`, `W.devam(...)`. Kamera için `W.kamera(this.cam, '<sahne>', t)` kullan. Sabit saniye yazma; kayıt değişince sahne kodu değişmeden uyar.
- Filmi bitirince kullanıcıya Motion sayfasında izleyip düzeltme istemesini söyle.

### 5. Kayıtlar gelince

1. Kayıtları `<proje>/ses/` klasörüne koy (m4a, mp3 ya da wav; dosya adı = cümle adı).
2. `zamanla.py <proje>` komutunu `--tahmin` olmadan yeniden çalıştır.
3. Filmde `modules/shared.js` içindeki `W.SAHNE` bloğunu yeni `film-zaman.js` ile değiştir. Bunu `// === SESLENDİRME ZAMANLARI` işaretleri arasında `str_replace` ile yap. `scenes.json` içindeki `dur` değerlerini güncelle. `score.js` zamanları `W.SAHNE`'nin bir kopyasından okuyorsa (`const Z = {...}`) onu da aynı blokla değiştir. Sahnelere dokunma.
4. Kayıtlarda öksürük, nefes ya da dudak sesi duyulursa kullanıcıdan dakika:saniye iste. Kaydın yenilenmesini öner.

### 6. Export ve oynatıcı

- **Export'u kullanıcı yapar:** Claude uygulamasının Artifacts panelinde filmi açar, oynatıcı çubuğunun sağındaki **indir** simgesine basar, **MP4, 720p, 30 fps** seçip başlatır (ekranda "rendering" görünür). Uygulama penceresi önde ve film aynı sohbette açık kalmalıdır; pencere arka plana düşerse ya da kullanıcı başka sohbete geçerse Export yarıda kalır ve dosya inmez (BTY 9.4.2'de iki kez oldu). Bunu Export'u isterken baştan söyle. 4–5 dakikalık film 15–20 dakika sürer. MP4 İndirilenler'e iner (ad film başlığından gelir; biçim değişebilir: `bty-9-4-1-haz-r-m-y-z.mp4` ya da `BTY 9.4.3 Hazır mıyız.mp4`. İzlerken adı değil, işaretten yeni `*.mp4` dosyasını ara).
- Yerleşik tarayıcı panelinde claude.ai oturumu çoğunlukla kapalıdır; giriş yapmaya çalışma, Export'u kullanıcıdan iste. Beklerken bir işaret dosyası (`touch`) oluşturup arka planda `find ~/Downloads -maxdepth 1 -iname '*.mp4' -newer <işaret>` döngüsüyle dosyanın gelip boyutunun sabitlenmesini bekle; gelince süresini (`afinfo`) beklenen toplamla karşılaştır ve `<proje>/oynatici/video.mp4` olarak kopyala.
- `zamanla.py` oynatıcı klasörünü kurar (`index.html`, `ileri.png`, `veri.js`) ve kayıtları `oynatici/ses/` klasörüne kopyalar. Sınama için `assets/konum-bulucu.html` dosyasını da oraya koy; teslimden önce çıkar.

### 7. Sına

`python3 <beceri>/scripts/sunucu.py 8930 <proje>/oynatici` ile sunucuyu aç ve tarayıcıda sına (`references/oynatici.md` → sınama listesi). Her durakta videonun durduğunu ve tıklama alanının butonun tam üstünde olduğunu kontrol et; konum-bulucu.html bunu gösterir. Doğru ve yanlış dalların seslerini, sahne sonlarındaki İleri butonunu ve geri sarınca soruların sıfırlandığını da kontrol et. Konum kaymışsa düzeltmeyi senaryo.json'da yap ve zamanla.py'yi yeniden çalıştır.

### 8. Teslim

- `oynatici/` klasörü Storyline'a web object olarak eklenir: Ekle → Web Nesnesi → klasörü seç → "Show in slide". `storylineDegiskeni` verilmişse video bitince bu Storyline değişkeni `true` olur; İleri tetikleyicisi buna bağlanabilir.
- İnceleme için GitHub Pages ya da Vercel'de yayın yalnızca kullanıcı isterse yapılır. Yayın dışa açık bir işlemdir; önce onay al.
- Değerlendirme ekibinin kurum ağı github.io'yu açamıyor (Kasım 2026). Claude Artifact'ı da uygun değil: dosya başına 15 MB sınırı var, video 60–70 MB; sıkıştırma kaliteyi bozduğu için kullanıcı istemedi. İnceleme Storyline → **Articulate Review 360** ile yapılır; gerekirse oynatıcı klasörü zip'lenip gönderilir.

## Değişmez kurallar

- Zemin beyazdır. Metin ve görseller hiçbir anda üst üste binmez; durak karelerinde de, geri bildirim kâğıdı açıldığında da binmez. Altyazı videoya yazılmaz.
- Sahne başlığı ortalı mavi kâğıttır (`.paper.tag`). Bütün sahnelerde aynı yerde durur ve aynı biçimdedir.
- Anlatılan öğe vurgulanır: hardal (`--warn`) hale ya da ok kullanılır. Hareket eden işaret yazının üstüne gelmez, şeklin kenarında durur.
- Yeni bir bilgi gelirken eski çizim yarı saydam kalmaz; tamamen çekilir ya da yerinde durur.
- Durak anında soru, seçenekler ve gereken bütün bilgi ekranda tam görünür. Video durunca kare donar.
- Cevaptan sonraki görsel iki dal için de doğrudur (doğru cevabı gösterir). Dalın sözü doğruyu ya da yanlışı söyler.
- Sayısal örnekler gerçek hayatla tutarlı olmalıdır; hesapları kendin doğrula. Ekranda kişisel veri ya da gerçek öğrenci adı olmaz.
- Türk bayrağı süs, eşya ya da etkinlik malzemesi olarak kullanılmaz.
- Hiçbir şey saniyede üç kezden fazla yanıp sönmez.
- Filmde elle yapılmış değişiklikler (`modules/retyped.json` vb.) Motion sayfasının kayıtlarıdır; yazma, silme. Elle yazılan metin ("Test: I. Deneme" gibi) filmde öyle görünür.
- Kullanıcıya her şeyi Türkçe yaz.
