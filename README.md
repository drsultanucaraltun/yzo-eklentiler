# YZO eklentileri

Yapay Zekâ Okulum (YZO) içerik ekibi için Claude Code eklentileri.

| Eklenti | Ne yapar |
|---|---|
| [etkilesimli-video](plugins/etkilesimli-video) | Senaryodaki bir bölümü duraklı, etkileşimli bir ders videosuna çevirir (Motion filmi, kayıt listesi, zamanlama, Articulate'e gömülen oynatıcı). |

## Gerekenler

- Claude Code: Claude masaüstü uygulamasının **Code** sekmesi ya da terminaldeki `claude` komutu. Ücretli bir Claude planı gerekir. claude.ai sohbetinde eklenti çalışmaz.
- Motion filmini dışa aktarmak (Export) için Claude masaüstü uygulaması.

## Kurulum (bir kez)

Claude masaüstü uygulamasında **Code** sekmesini açın, yeni bir oturum başlatın ve aşağıdaki mesajı olduğu gibi yapıştırıp gönderin:

> YZO etkileşimli video eklentisini kur. Şu komutu çalıştır: `claude plugin install etkilesimli-video --marketplace drsultanucaraltun/yzo-eklentiler`. `claude` komutu bulunamazsa masaüstü uygulamasıyla gelen komutu kullan: `~/Library/Application Support/Claude/claude-code/` altındaki en yeni `claude.app/Contents/MacOS/claude`.

Claude komutu çalıştırmak için izin isteyince onay verin. "Successfully installed plugin" yazısı görününce uygulamayı kapatıp yeniden açın. Eklenti yeni oturumlarda kendiliğinden yüklenir.

Terminal kullanıyorsanız aynı işi tek komutla yapabilirsiniz:

```bash
claude plugin install etkilesimli-video --marketplace drsultanucaraltun/yzo-eklentiler
```

Kurulum Mac'te denendi.

## Kullanım

Claude Code'da senaryo belgesini verip "bu senaryonun Hazır mıyız bölümünden etkileşimli video yap" deyin. Seslendirme geldiğinde "seslendirme geldi, videoyu güncelle" demeniz yeterli.

Seslendirmeyi yapacak kişiye [SESLENDIRME-YONERGESI.md](SESLENDIRME-YONERGESI.md) dosyasını gönderin.

## Güncelleme

Yeni sürüm çıktığında:

```bash
claude plugin marketplace update yzo-eklentiler
```
```bash
claude plugin update etkilesimli-video@yzo-eklentiler
```

Ardından uygulamayı yeniden başlatın. Bu komutları da Claude'a çalıştırtabilirsiniz: "YZO eklentilerini güncelle" demeniz yeterli.

## Örnek

BTY 9.4.1 Hazır mıyız: https://drsultanucaraltun.github.io/egitsel-oyunlar/oyunlar/bty-941-hazir-miyiz/
