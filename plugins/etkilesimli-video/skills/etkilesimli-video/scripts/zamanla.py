#!/usr/bin/env python3
"""Senaryo + seslendirme kayıtları → film zamanları ve oynatıcı veri dosyası.

Kullanım:
    python3 zamanla.py <proje_klasoru> [--tahmin]

<proje_klasoru> içinde senaryo.json ve ses/ klasörü bulunur. Betik:
  1. ses/KAYIT-LISTESI.txt dosyasını yazar (seslendirme yapacak kişi için cümle listesi),
  2. her kaydın süresini ölçer (m4a/mp4/wav kendi başına; mp3 vb. için ffprobe ya da afinfo),
  3. cümleleri, durakları ve dalları sahnelere yerleştirir,
  4. zaman/film-zaman.js  → Motion filminde shared.js'in sonuna eklenecek W.SAHNE bloğu,
     zaman/sahne-sureleri.json → scenes.json'daki "dur" değerleri,
     zaman/zaman.json → bütün çizelge (denetim için),
     oynatici/veri.js → oynatıcının veri dosyası (index.html ve ileri.png yoksa kopyalanır).

--tahmin: kaydı olmayan cümlelerin süresi metin uzunluğundan tahmin edilir (kayıtlar gelince yeniden çalıştırın).

Dallarda ortak bölüm: iki dalda aynı cümle(ler) varsa ilk ortak cümleye "ortak": true yazılır; iki dalda o cümle
aynı anda başlar (kısa dala bekleme eklenir), filmde ortak görseller tek zamana bağlanır. "kayit": "<cümle adı>"
o cümlenin ayrıca okunmadığını, adı verilen kaydın kullanılacağını söyler.
"""
import json, os, re, shutil, struct, subprocess, sys, wave

AYAR = {"bas": 0.3, "ara": 0.2, "durakPayi": 0.5, "kuyruk": 0.5, "kam": 0.018,
        "harfSaniye": 13.0, "sesUzantisi": "m4a", "sinir": 300.0}
GECIS = {"secim": 1.0, "bul": 1.0, "tikla": 0.6}
UZANTILAR = ("m4a", "mp3", "wav", "aac", "ogg", "mp4")


# ---------- ses süresi ----------
def mp4_sure(yol):
    """MP4/M4A dosyasında moov > mvhd kutusundan süreyi okur."""
    with open(yol, "rb") as f:
        veri = f.read()

    def kutular(b, bas, son):
        i = bas
        while i + 8 <= son:
            boy, tur = struct.unpack(">I4s", b[i:i + 8])
            ust = 8
            if boy == 1:
                boy = struct.unpack(">Q", b[i + 8:i + 16])[0]; ust = 16
            elif boy == 0:
                boy = son - i
            if boy < ust:
                return
            yield tur, i + ust, i + boy
            i += boy

    for tur, a, b in kutular(veri, 0, len(veri)):
        if tur == b"moov":
            for t2, a2, b2 in kutular(veri, a, b):
                if t2 == b"mvhd":
                    v = veri[a2]
                    if v == 1:
                        olcek, sure = struct.unpack(">IQ", veri[a2 + 20:a2 + 32])
                    else:
                        olcek, sure = struct.unpack(">II", veri[a2 + 12:a2 + 20])
                    return sure / olcek if olcek else None
    return None


def ses_suresi(yol):
    uz = yol.rsplit(".", 1)[-1].lower()
    try:
        if uz in ("m4a", "mp4", "aac", "mov"):
            s = mp4_sure(yol)
            if s:
                return s
        if uz == "wav":
            with wave.open(yol) as w:
                return w.getnframes() / float(w.getframerate())
    except Exception:
        pass
    if shutil.which("ffprobe"):
        try:
            c = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", yol],
                               capture_output=True, text=True, timeout=30)
            return float(c.stdout.strip())
        except Exception:
            pass
    if shutil.which("afinfo"):
        try:
            c = subprocess.run(["afinfo", yol], capture_output=True, text=True, timeout=30)
            m = re.search(r"estimated duration:\s*([\d.]+)", c.stdout)
            if m:
                return float(m.group(1))
        except Exception:
            pass
    return None


# ---------- yardımcılar ----------
def r2(x):
    return round(x + 1e-9, 2)


def hata(m):
    print("HATA: " + m)
    sys.exit(1)


def main():
    arg = [a for a in sys.argv[1:] if not a.startswith("--")]
    tahmin = "--tahmin" in sys.argv
    if not arg:
        print(__doc__); sys.exit(1)
    proje = os.path.abspath(arg[0])
    yol = os.path.join(proje, "senaryo.json")
    if not os.path.exists(yol):
        hata("senaryo.json bulunamadı: " + yol)
    with open(yol, encoding="utf-8") as f:
        S = json.load(f)
    A = dict(AYAR); A.update(S.get("ayar", {}))
    ses_dir = os.path.join(proje, S.get("sesKlasoru", "ses").rstrip("/"))
    os.makedirs(ses_dir, exist_ok=True)

    # Bütün cümleleri sırayla topla (dallar ve yanlış tıklama sesleri dahil)
    cumleler, gorulen = [], set()

    def cumle_ekle(c, nerede):
        if "cumle" not in c or "metin" not in c:
            hata(nerede + ": her cümlenin \"cumle\" (dosya adı) ve \"metin\" alanı olmalı: " + json.dumps(c, ensure_ascii=False))
        if not re.match(r"^[a-z0-9_]+$", c["cumle"]):
            hata("Cümle adı yalnızca küçük harf, rakam ve _ içermeli: " + c["cumle"])
        if c["cumle"] in gorulen:
            hata("Aynı cümle adı iki kez kullanılmış: " + c["cumle"])
        gorulen.add(c["cumle"]); cumleler.append((c, nerede))

    sahne_idleri = set()
    for s in S["sahneler"]:
        if not re.match(r"^[a-z0-9-]+$", s.get("id", "")):
            hata("Sahne kimliği küçük harf, rakam ve - içermeli: " + str(s.get("id")))
        if s["id"] in sahne_idleri:
            hata("Aynı sahne kimliği iki kez: " + s["id"])
        sahne_idleri.add(s["id"])
        for k, o in enumerate(s["akis"]):
            if "cumle" in o:
                cumle_ekle(o, s["id"])
            elif "etkilesim" in o:
                e = o["etkilesim"]
                for dal in ("dogru", "yanlis"):
                    for c in (e.get("dallar") or {}).get(dal, []):
                        cumle_ekle(c, s["id"] + " / " + e["id"] + " " + dal)
                yg = e.get("yanlisGeriBildirim") or {}
                if yg.get("cumle"):
                    cumle_ekle({"cumle": yg["cumle"], "metin": yg.get("sesMetni") or yg.get("metin", "")}, s["id"] + " / " + e["id"] + " yanlış tıklama")
                if e.get("dallar") and k != len(s["akis"]) - 1:
                    hata(s["id"] + ": dallı (cevaba göre farklı seslendirilen) etkileşim sahnenin son öğesi olmalı (" + e["id"] + ").")
            else:
                hata(s["id"] + ": akıştaki her öğe \"cumle\" ya da \"etkilesim\" olmalı.")

    # Kayıt listesi
    with open(os.path.join(ses_dir, "KAYIT-LISTESI.txt"), "w", encoding="utf-8") as f:
        f.write("SESLENDİRME KAYIT LİSTESİ — " + S.get("baslik", "") + "\n")
        f.write("Her cümleyi ayrı bir dosya olarak kaydedin; dosya adı soldaki addır (ör. ana_01.m4a).\n")
        f.write("Baştaki ve sondaki sessizlik kısa olsun (0,3 sn'den az). Nefes, öksürük ve tık sesi bırakmayın.\n\n")
        for c, nerede in cumleler:
            if c.get("kayit"):
                f.write("%-16s [%s]\n    (%s ile aynı kayıt; ayrıca okunmaz)\n\n" % (c["cumle"], nerede, c["kayit"]))
            else:
                f.write("%-16s [%s]\n    %s\n\n" % (c["cumle"], nerede, c["metin"]))

    # Süreleri ölç
    dosya, sure, eksik, tahminli = {}, {}, [], []
    for c, _ in cumleler:
        ad = c["cumle"]
        if c.get("kayit"):
            continue   # başka bir cümlenin kaydını kullanır; aşağıda ondan alınır
        bulunan = None
        for uz in UZANTILAR:
            p = os.path.join(ses_dir, ad + "." + uz)
            if os.path.exists(p):
                bulunan = p; break
        if bulunan:
            d = ses_suresi(bulunan)
            if d is None:
                hata("Süre okunamadı: " + bulunan + " (m4a, wav ya da ffmpeg kuruluysa mp3 kullanın)")
            dosya[ad] = os.path.basename(bulunan); sure[ad] = d
        else:
            eksik.append(ad)
            dosya[ad] = ad + "." + A["sesUzantisi"]
            sure[ad] = len(c["metin"]) / A["harfSaniye"] + A.get("tahminSabit", 0.3)
            tahminli.append(ad)
    for c, nerede in cumleler:
        if c.get("kayit"):
            if c["kayit"] not in sure:
                hata(nerede + ": \"kayit\" bilinmeyen ya da kendisi başka kayda bağlı bir cümleyi gösteriyor: " + c["kayit"])
            dosya[c["cumle"]] = dosya[c["kayit"]]; sure[c["cumle"]] = sure[c["kayit"]]
    if eksik and not tahmin:
        print("Kaydı olmayan cümleler (%d): %s" % (len(eksik), ", ".join(eksik)))
        print("Kayıtları %s klasörüne koyun ya da süreleri tahmin etmek için --tahmin ile çalıştırın." % ses_dir)
        print("Kayıt listesi yazıldı: " + os.path.join(ses_dir, "KAYIT-LISTESI.txt"))
        sys.exit(2)

    # Çizelge
    film, sahneler_v, ses_v, etk_v, rapor = {}, [], [], [], []
    bas_genel = 0.0
    for s in S["sahneler"]:
        an, durak, t, son_bitis = {}, {}, s.get("bas", A["bas"]), 0.0
        for o in s["akis"]:
            if "cumle" in o:
                t += o.get("once", 0.0)
                an[o["cumle"]] = [t, t + sure[o["cumle"]]]
                ses_v.append([dosya[o["cumle"]], "ana", r2(bas_genel + t), o["metin"]])
                son_bitis = t + sure[o["cumle"]]
                t = son_bitis + A["ara"]
            else:
                e = o["etkilesim"]
                tur = e.get("tur")
                if tur not in GECIS:
                    hata(e.get("id", "?") + ": tür secim, tikla ya da bul olmalı.")
                d0 = max(t, son_bitis + A["durakPayi"]) + e.get("once", 0.0)
                d1 = d0 + e.get("gecis", GECIS[tur])
                durak[e["id"]] = [d0, d1]
                t = d1 + 0.3
                son_bitis = max(son_bitis, d1)
                v = {"id": e["id"], "tur": tur, "durak": r2(bas_genel + d0), "devam": r2(bas_genel + d1)}
                for k in ("dogru", "hak", "butonlar", "alanlar", "geriBildirim", "hakGostergesi"):
                    if k in e:
                        v[k] = e[k]
                if e.get("dallar"):
                    v["sesDali"] = {}
                    en_son = t
                    # "ortak": true ile işaretli ilk ortak cümle iki dalda aynı anda başlar
                    hedef = None
                    for dal in ("dogru", "yanlis"):
                        tb = d1
                        for c in e["dallar"].get(dal, []):
                            tb += c.get("once", 0.0)
                            if c.get("ortak"):
                                hedef = tb if hedef is None else max(hedef, tb)
                                break
                            tb += sure[c["cumle"]] + A["ara"]
                    for dal in ("dogru", "yanlis"):
                        grup = e["id"] + "_" + dal
                        v["sesDali"][dal] = grup
                        tb = d1   # cevap verilir verilmez dal seslendirmesi başlar
                        for c in e["dallar"].get(dal, []):
                            tb += c.get("once", 0.0)
                            if c.get("ortak") and hedef is not None:
                                # Kısa dal ortak cümleyi uzun süre bekleyecekse oynatıcı videoyu ileri atlatır
                                # (ortak cümleden 1 sn öncesine); atlanan aralıkta film yeni bir şey göstermemelidir.
                                if hedef - tb > 1.4:
                                    v.setdefault("atla", {})[dal] = [r2(bas_genel + tb + 0.2), r2(bas_genel + hedef - 1.0)]
                                tb = max(tb, hedef)
                            an[c["cumle"]] = [tb, tb + sure[c["cumle"]]]
                            ses_v.append([dosya[c["cumle"]], grup, r2(bas_genel + tb), c["metin"]])
                            son_bitis = max(son_bitis, tb + sure[c["cumle"]])
                            tb += sure[c["cumle"]] + A["ara"]
                        en_son = max(en_son, tb)
                    t = en_son
                yg = e.get("yanlisGeriBildirim")
                if yg:
                    yv = {k: yg[k] for k in ("x", "y", "metin") if k in yg}
                    if yg.get("cumle"):
                        yv["ses"] = dosya[yg["cumle"]]
                        yv["sesMetni"] = yg.get("sesMetni") or yg.get("metin", "")
                    v["yanlisGeriBildirim"] = yv
                if tur == "secim" and "butonlar" not in e:
                    print("UYARI: %s seçim etkileşiminde \"butonlar\" yok." % e["id"])
                if tur in ("tikla", "bul") and "alanlar" not in e:
                    print("UYARI: %s etkileşiminde \"alanlar\" yok." % e["id"])
                etk_v.append(v)
        dur = max(son_bitis + s.get("kuyruk", A["kuyruk"]), s.get("enAz", 0.0))
        kam = s.get("kam", A["kam"])
        film[s["id"]] = {"dur": r2(dur), "kam": kam,
                         "an": {k: [r2(a), r2(b)] for k, (a, b) in an.items()},
                         "durak": {k: [r2(a), r2(b)] for k, (a, b) in durak.items()}}
        bas_genel += r2(dur)
        bas_genel = r2(bas_genel)
        sahneler_v.append({"ad": s.get("ad", s["id"]), "son": bas_genel, "kam": kam})
        rapor.append((s["id"], r2(dur), bas_genel))

    # Yaz
    zd = os.path.join(proje, "zaman"); os.makedirs(zd, exist_ok=True)
    js = json.dumps(film, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(zd, "film-zaman.js"), "w", encoding="utf-8") as f:
        f.write("// === SESLENDİRME ZAMANLARI: zamanla.py üretti; elle değiştirmeyin, betiği yeniden çalıştırın ===\n")
        f.write("W.SAHNE = " + js + ";\n")
        f.write("// === SESLENDİRME ZAMANLARI SONU ===\n")
    with open(os.path.join(zd, "sahne-sureleri.json"), "w", encoding="utf-8") as f:
        json.dump({k: v["dur"] for k, v in film.items()}, f, ensure_ascii=False, indent=1)
    with open(os.path.join(zd, "zaman.json"), "w", encoding="utf-8") as f:
        json.dump({"sahneler": film, "toplam": bas_genel, "tahminli": tahminli}, f, ensure_ascii=False, indent=1)

    od = os.path.join(proje, "oynatici"); os.makedirs(od, exist_ok=True)
    kaynak = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "oynatici")
    for ad in ("index.html", "ileri.png"):
        if not os.path.exists(os.path.join(od, ad)) and os.path.exists(os.path.join(kaynak, ad)):
            shutil.copy(os.path.join(kaynak, ad), os.path.join(od, ad))

    # Kayıtları oynatıcının ses klasörüne kopyala (değişenleri)
    osd = os.path.join(od, "ses"); os.makedirs(osd, exist_ok=True)
    kopya = 0
    for ad, ds in dosya.items():
        k = os.path.join(ses_dir, ds); h = os.path.join(osd, ds)
        if os.path.exists(k) and (not os.path.exists(h) or os.path.getmtime(k) != os.path.getmtime(h) or os.path.getsize(k) != os.path.getsize(h)):
            shutil.copy2(k, h); kopya += 1

    def J(x):
        return json.dumps(x, ensure_ascii=False)
    satir = ["// zamanla.py üretti. Konumları değiştirmek için senaryo.json'u düzenleyip betiği yeniden çalıştırın.",
             "window.VERI = {",
             "  baslik: " + J(S.get("baslik", "Etkileşimli video")) + ",",
             "  video: " + J(S.get("video", "video.mp4")) + ",",
             "  sesKlasoru: \"ses/\","]
    if S.get("storylineDegiskeni"):
        satir.append("  storylineDegiskeni: " + J(S["storylineDegiskeni"]) + ",")
    satir.append("  sahneler: [\n" + ",\n".join("    " + J(x) for x in sahneler_v) + "\n  ],")
    satir.append("  ses: [\n" + ",\n".join("    " + J(x) for x in ses_v) + "\n  ],")
    satir.append("  etkilesimler: [\n" + ",\n".join("    " + J(x) for x in etk_v) + "\n  ]")
    satir.append("};")
    with open(os.path.join(od, "veri.js"), "w", encoding="utf-8") as f:
        f.write("\n".join(satir) + "\n")

    # Rapor
    print("Sahne süreleri (sn):")
    for sid, d, son in rapor:
        print("  %-24s %7.2f   bitiş %7.2f" % (sid, d, son))
    print("Toplam: %.2f sn (%d:%02d)" % (bas_genel, int(bas_genel) // 60, int(bas_genel) % 60))
    if bas_genel > A["sinir"]:
        print("UYARI: Toplam %.0f sn'yi aşıyor; Motion filmi açılmaz. Cümleleri kısaltın, 'once' boşluklarını azaltın ya da bölümü ikiye ayırın." % A["sinir"])
    if tahminli:
        print("Tahmini süreyle yerleştirilen %d cümle var (kayıt gelince yeniden çalıştırın): %s" % (len(tahminli), ", ".join(tahminli)))
    if kopya:
        print("%d kayıt oynatici/ses klasörüne kopyalandı." % kopya)
    print("Yazıldı: zaman/film-zaman.js, zaman/sahne-sureleri.json, zaman/zaman.json, oynatici/veri.js, %s/KAYIT-LISTESI.txt" % os.path.relpath(ses_dir, proje))


if __name__ == "__main__":
    main()
