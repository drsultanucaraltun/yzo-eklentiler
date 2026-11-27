#!/usr/bin/env python3
"""Tek parça seslendirme kaydını (bütün içerik bir WAV'da) cümle dosyalarına böler.

Adımlar:
  1) adala  <kayit.wav> <proje> [--bas SN] [--son SN] [--esik DB]
       Kaydı konuşma adalarına ayırır (sessizlikle ayrılmış parçalar). Çıktı:
       <proje>/kayit/adalar.json  ve dinleme/yazıya dökme için <proje>/kayit/ada/NNN.wav (16 kHz mono)
  2) yaziya <klasor> <cikti.json>
       Klasördeki bütün ses parçalarını TEK istekte yazıya döker (GEMINI_API_KEY ortamda olmalı; anahtarı
       yazdırmayın). Anahtar yoksa bu adım atlanır: adalar.json'daki sürelerle senaryodaki sırayı karşılaştırıp
       eşleme elle yapılır ve kullanıcıya dinletilerek doğrulanır.
  3) kes    <kayit.wav> <proje> <esle.json>
       esle.json: {"ana_02": [3], "ana_14": [15, 16], "e3_dogru_02": [50, "<", 203.87], "e3_dogru_03": [50, ">", 203.87]}
       Ada numaraları; bir adanın içinde iki cümle varsa "<" (bu ana kadar) ya da ">" (bu andan sonra) ve kayıttaki saniye.
       Özgün kayıttan (bit derinliği ve kanal korunarak) keser, 8 ms yumuşak giriş/çıkış ekler.
       Çıktı: <proje>/ses/<cümle>.wav; macOS'ta afconvert varsa <cümle>.m4a (AAC mono) da yazılır ve wav silinir.

Ek paket gerekmez. Kesimden sonra zamanla.py çalıştırılır.
"""
import array, base64, json, math, os, re, shutil, subprocess, sys, urllib.request, wave


def arg(ad, vars_=None):
    if ad in sys.argv:
        return sys.argv[sys.argv.index(ad) + 1]
    return vars_


def ornekler(w, bas, son):
    """WAV'dan [bas, son) aralığının ilk kanalını tamsayı listesi olarak döndürür (16/24/32 bit)."""
    sr, ch, sw = w.getframerate(), w.getnchannels(), w.getsampwidth()
    w.setpos(int(bas * sr))
    ham = w.readframes(int((son - bas) * sr))
    kare = ch * sw
    if sw == 2:
        a = array.array('h', ham)
        return a[::ch] if ch > 1 else a
    out = []
    for i in range(0, len(ham) - kare + 1, kare):
        b = ham[i:i + sw]
        v = int.from_bytes(b, 'little', signed=True)
        out.append(v >> (8 * (sw - 2)))   # 16 bit ölçeğine indir
    return out


def adala(kayit, proje):
    w = wave.open(kayit)
    sr, n = w.getframerate(), w.getnframes()
    bas = float(arg('--bas', 0)); son = float(arg('--son', n / sr)); esik = float(arg('--esik', -48))
    k = os.path.join(proje, 'kayit'); os.makedirs(os.path.join(k, 'ada'), exist_ok=True)
    # 10 ms çerçevelerle dB zarfı (parça parça okunur; uzun kayıtta bellek dostu)
    F = sr // 100; db = []; t = bas
    while t < son:
        x = ornekler(w, t, min(son, t + 30))
        for i in range(0, len(x) - F + 1, F):
            s = 0
            for v in x[i:i + F]: s += v * v
            db.append(10 * math.log10(s / F + 1) - 90.3)
        t += 30
    ada, i = [], 0
    while i < len(db):
        if db[i] > esik:
            j = i
            while j < len(db) and db[j] > esik: j += 1
            if ada and i - ada[-1][1] < 25: ada[-1][1] = j      # 0,25 sn'den kısa boşluk aynı ada
            else: ada.append([i, j])
            i = j
        else: i += 1
    ada = [[round(bas + a / 100, 2), round(bas + b / 100, 2)] for a, b in ada if b - a >= 8]
    json.dump(ada, open(os.path.join(k, 'adalar.json'), 'w'), indent=1)
    # 16 kHz mono parçalar (yalnız dinleme ve yazıya dökme için)
    for no, (a, b) in enumerate(ada):
        x = ornekler(w, max(0, a - 0.12), b + 0.12)
        adim = sr / 16000.0
        y = array.array('h', (max(-32768, min(32767, int(x[int(m * adim)]))) for m in range(int(len(x) / adim))))
        o = wave.open(os.path.join(k, 'ada', '%03d.wav' % no), 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(16000)
        o.writeframes(y.tobytes()); o.close()
    print('%d konuşma adası → %s' % (len(ada), os.path.join(k, 'adalar.json')))
    for no, (a, b) in enumerate(ada[:400]):
        once = a - ada[no - 1][1] if no else a - bas
        print('%3d %8.2f–%8.2f (%5.2f sn)  önce boşluk %.2f' % (no, a, b, b - a, once))


def yaziya(klasor, cikti):
    if not os.environ.get('GEMINI_API_KEY'):
        print('GEMINI_API_KEY yok: yazıya dökme atlandı. Eşlemeyi sıra ve sürelerle yapıp kullanıcıya dinletin.'); return
    turler = {'.wav': 'audio/wav', '.flac': 'audio/flac', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg'}
    dosyalar = sorted(f for f in os.listdir(klasor) if os.path.splitext(f)[1].lower() in turler)
    parts = [{'text': 'Aşağıda adlandırılmış Türkçe ses parçaları var. Her parçada söylenen her kelimeyi olduğu gibi yaz; '
                      'sayıları rakamla, ondalıkları virgülle yaz; noktalama kullan. Başında ya da sonunda kesik hece varsa [KESİK] yaz. '
                      'Yalnızca JSON ver: {"parça adı": "döküm", ...}.'}]
    for f in dosyalar:
        ad = os.path.splitext(f)[0]
        parts += [{'text': 'Parça %s:' % ad},
                  {'inlineData': {'mimeType': turler[os.path.splitext(f)[1].lower()], 'data': base64.b64encode(open(os.path.join(klasor, f), 'rb').read()).decode()}}]
    g = {'contents': [{'parts': parts}], 'generationConfig': {'temperature': 0, 'responseMimeType': 'application/json'}}
    r = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
                               data=json.dumps(g).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': os.environ['GEMINI_API_KEY']})
    d = json.loads(json.load(urllib.request.urlopen(r, timeout=900))['candidates'][0]['content']['parts'][0]['text'])
    if isinstance(d, list):   # model bazen liste döndürür
        m = {}
        for x in d:
            if isinstance(x, dict) and 'ad' in x: m[str(x['ad'])] = x.get('döküm') or x.get('dokum') or ''
            elif isinstance(x, dict): m.update(x)
        d = m
    # Model anahtarı "Parça ana_01:" biçiminde döndürebilir: önek ve iki nokta atılır
    d = {re.sub(r'^(parça|kayıt)\s+', '', str(k).split(':')[0].strip(), flags=re.I): v for k, v in d.items()}
    json.dump(d, open(cikti, 'w'), ensure_ascii=False, indent=1)
    for k in sorted(d): print('%-14s %s' % (k, d[k]))


def kes(kayit, proje, esle):
    A = json.load(open(os.path.join(proje, 'kayit', 'adalar.json')))
    E = json.load(open(esle))
    w = wave.open(kayit); sr, ch, sw = w.getframerate(), w.getnchannels(), w.getsampwidth()
    od = os.path.join(proje, 'ses'); os.makedirs(od, exist_ok=True)
    m4a = shutil.which('afconvert') is not None
    kare = ch * sw; n8 = int(0.008 * sr)
    for ad, ix in E.items():
        nolar = [i for i in ix if isinstance(i, int)]
        s, e = A[nolar[0]][0] - 0.08, A[nolar[-1]][1] + 0.15
        if '<' in ix: e = ix[ix.index('<') + 1]
        if '>' in ix: s = ix[ix.index('>') + 1]
        w.setpos(int(s * sr)); b = bytearray(w.readframes(int((e - s) * sr)))
        top = len(b) // kare
        for k in range(min(n8, top // 2)):
            for i in (k, top - 1 - k):
                for c in range(ch):
                    o = i * kare + c * sw
                    v = int.from_bytes(b[o:o + sw], 'little', signed=(sw > 1))
                    b[o:o + sw] = int(v * k / n8).to_bytes(sw, 'little', signed=(sw > 1))
        p = os.path.join(od, ad + '.wav')
        o = wave.open(p, 'wb'); o.setnchannels(ch); o.setsampwidth(sw); o.setframerate(sr); o.writeframes(bytes(b)); o.close()
        if m4a:
            subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac@44100', '-c', '1', '-b', '128000', p, p[:-4] + '.m4a'], check=True)
            os.remove(p)
    print('%d cümle dosyası → %s' % (len(E), od))


if __name__ == '__main__':
    if len(sys.argv) < 3: print(__doc__); sys.exit(1)
    k = sys.argv[1]
    if k == 'adala': adala(sys.argv[2], sys.argv[3])
    elif k == 'yaziya': yaziya(sys.argv[2], sys.argv[3])
    elif k == 'kes': kes(sys.argv[2], sys.argv[3], sys.argv[4])
    else: print(__doc__); sys.exit(1)
