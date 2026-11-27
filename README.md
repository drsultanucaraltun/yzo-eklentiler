# YZO eklentileri

Yapay Zekâ Okulum (YZO) içerik ekibi için Claude Code eklentileri.

| Eklenti | Ne yapar |
|---|---|
| [etkilesimli-video](plugins/etkilesimli-video) | Senaryodaki bir bölümü duraklı, etkileşimli bir ders videosuna çevirir (Motion filmi, kayıt listesi, zamanlama, Articulate'e gömülen oynatıcı). |

## Gerekenler

- Claude Code: Claude masaüstü uygulamasının **Code** sekmesi ya da terminaldeki `claude` komutu. Ücretli bir Claude planı gerekir. claude.ai sohbetinde eklenti çalışmaz.
- Motion filmini dışa aktarmak (Export) için Claude masaüstü uygulaması.

## Kurulum (bir kez)

1. Claude masaüstü uygulamasında **Code** sekmesini açın ve yeni bir oturum başlatın.
2. Aşağıdaki mesajı olduğu gibi yapıştırıp gönderin:

   > YZO etkileşimli video eklentisini kur. Şu komutu çalıştır: `claude plugin install etkilesimli-video --marketplace drsultanucaraltun/yzo-eklentiler`. `claude` komutu bulunamazsa masaüstü uygulamasıyla gelen komutu kullan: `~/Library/Application Support/Claude/claude-code/` altındaki en yeni `claude.app/Contents/MacOS/claude`.

3. Claude komutu çalıştırmak için izin isteyince onay verin.
4. "Successfully installed plugin" yazısı görününce uygulamayı kapatıp yeniden açın.

Terminal kullanıyorsanız 1–4. adımların yerine tek komut yeterlidir:

```bash
claude plugin install etkilesimli-video --marketplace drsultanucaraltun/yzo-eklentiler
```

Kurulum Mac'te denendi. Daha önce zip paketinden beceriyi elle kurduysanız `~/.claude/skills/etkilesimli-video` klasörünü silin; yoksa listede iki ayrı seçenek görünür.

## Video hazırlama

5. Senaryo belgesini (Word) bir klasöre koyun, örneğin İndirilenler. Code sekmesinde yeni bir oturum açın ve çalışma klasörü olarak bu klasörü seçin.
6. Belgeyi sohbete sürükleyin ya da adını yazın ve isteğinizi yazın, örneğin: "Bu senaryonun Hazır mıyız bölümünden etkileşimli video yap." Claude bölümü okur ve proje klasörünü açar. Video 3,5 dakikayı aşacaksa neyin kısalacağını size sorar.

   **Eklentiyi çağırmak:** Ayrı bir komut gerekmez. Mesajda "etkileşimli video" geçtiğinde Claude eklentiyi kendiliğinden kullanır. Garantiye almak isterseniz mesaj kutusuna `/etk` yazın, açılan listeden **etkilesimli-video:etkilesimli-video** seçeneğini seçin ve isteğinizi aynı satırın devamına yazın.
7. Claude filmi yazar ve Artifacts panelinde açar. Filmi izleyin. Değişiklik isteğinizi sohbete yazın ya da filmin ilgili anına yorum bırakıp Claude'a gönderin.
8. Claude proje klasörüne `ses/KAYIT-LISTESI.txt` ve `SESLENDIRME-YONERGESI.md` dosyalarını koyar. İkisini seslendirmeyi yapacak kişiye gönderin. Yönergenin bir kopyası bu depoda da var: [SESLENDIRME-YONERGESI.md](SESLENDIRME-YONERGESI.md).
9. Kayıtlar gelince dosyaları proje klasöründeki `ses/` klasörüne koyun. Bütün metin tek bir uzun kayıt olarak geldiyse dosyanın yerini söylemeniz yeterli. Ardından "seslendirme geldi, videoyu güncelle" yazın. Claude filmi kayıt sürelerine göre yeniden zamanlar.
10. Filmi videoya çevirin (Export): Artifacts panelinde filmi açın, oynatıcı çubuğunun sağındaki **indir** simgesine basın ve **MP4, 720p** seçin. İşlem 15–20 dakika sürer. Bu sürede uygulama penceresi önde, film de aynı sohbette açık kalmalıdır; başka sohbete geçerseniz Export yarıda kalır. Video İndirilenler'e iner.
11. Claude videoyu oynatıcı klasörüne koyar; durakları, soruları ve sesleri sınar. Hazır olan `oynatici` klasörünü Storyline'da **Ekle → Web Nesnesi** ile slayda ekleyin. İnceleme Articulate Review 360 üzerinden yapılır.

Claude "Motion türü bulunamadı" gibi bir uyarı verirse ekibin sorumlusuna haber verin.

## Güncelleme

Yeni sürüm çıktığında:

```bash
claude plugin marketplace update yzo-eklentiler
```
```bash
claude plugin update etkilesimli-video@yzo-eklentiler
```

Ardından uygulamayı yeniden başlatın. Bu komutları da Claude'a çalıştırtabilirsiniz: "YZO eklentilerini güncelle" demeniz yeterli.

## Örnek videolar

- BTY 9.4.1 Algoritma ve Akış Diyagramlarının Test Edilmesi, Hazır mıyız: https://drsultanucaraltun.github.io/egitsel-oyunlar/oyunlar/bty-941-hazir-miyiz/
- BTY 9.4.2 Algoritma ve Akış Diyagramındaki Hataların Listelenmesi, Hazır mıyız: https://drsultanucaraltun.github.io/egitsel-oyunlar/oyunlar/bty-942-hazir-miyiz/
- BTY 9.4.3 Hatalı Algoritma ve Akış Diyagramlarının Program Çıktısına Etkisi, Hazır mıyız: https://drsultanucaraltun.github.io/egitsel-oyunlar/oyunlar/bty-943-hazir-miyiz/
