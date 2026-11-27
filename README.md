# YZO eklentileri

Yapay Zekâ Okulum (YZO) içerik ekibi için Claude Code eklentileri.

| Eklenti | Ne yapar |
|---|---|
| [etkilesimli-video](plugins/etkilesimli-video) | Senaryodaki bir bölümü duraklı, etkileşimli bir ders videosuna çevirir (Motion filmi, kayıt listesi, zamanlama, Articulate'e gömülen oynatıcı). |

## Gerekenler

- Claude Code: Claude masaüstü uygulamasının **Code** sekmesi ya da terminaldeki `claude` komutu. Ücretli bir Claude planı gerekir. claude.ai sohbetinde eklenti çalışmaz.
- Motion filmini dışa aktarmak (Export) için Claude masaüstü uygulaması.

## Kurulum (bir kez)

En kolayı: Claude Code'da yeni bir oturum açın ve şunu yazın:

> Terminalde `claude plugin install etkilesimli-video --marketplace drsultanucaraltun/yzo-eklentiler` komutunu çalıştır.

Claude komutu çalıştırınca uygulamayı kapatıp yeniden açın (ya da yeni bir oturum başlatın). Terminali kullanıyorsanız komutu kendiniz de yazabilirsiniz:

```bash
claude plugin install etkilesimli-video --marketplace drsultanucaraltun/yzo-eklentiler
```

## Kullanım

Claude Code'da senaryo belgesini verip "bu senaryonun Hazır mıyız bölümünden etkileşimli video yap" deyin. Seslendirme geldiğinde "seslendirme geldi, videoyu güncelle" demeniz yeterli.

Seslendirmeni yapacak kişiye [SESLENDIRME-YONERGESI.md](SESLENDIRME-YONERGESI.md) dosyasını gönderin.

## Güncelleme

Yeni sürüm çıktığında:

```bash
claude plugin marketplace update yzo-eklentiler
```
```bash
claude plugin update etkilesimli-video@yzo-eklentiler
```

Ardından uygulamayı yeniden başlatın. Bu iki komutu da Claude'a çalıştırtabilirsiniz.

## Örnek

BTY 9.4.1 Hazır mıyız: https://drsultanucaraltun.github.io/egitsel-oyunlar/oyunlar/bty-941-hazir-miyiz/
