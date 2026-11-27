#!/usr/bin/env python3
"""Bayt aralığı (Range) destekli yerel sunucu: oynatıcıda videoyu ileri-geri sarmak için gerekir.
python -m http.server bunu desteklemez; video sarılmaz ve duraklar sınanamaz.

Kullanım:  python3 sunucu.py <port> <klasor>     ör.  python3 sunucu.py 8930 proje/oynatici
Sonra tarayıcıda: http://127.0.0.1:<port>/
"""
import http.server, os, re, sys


class H(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        rng = self.headers.get('Range')
        if not rng or os.path.isdir(path) or not os.path.exists(path):
            return super().send_head()
        m = re.match(r'bytes=(\d*)-(\d*)', rng)
        size = os.path.getsize(path)
        a = int(m.group(1)) if m and m.group(1) else 0
        b = int(m.group(2)) if m and m.group(2) else size - 1
        b = min(b, size - 1)
        f = open(path, 'rb'); f.seek(a)
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Range', 'bytes %d-%d/%d' % (a, b, size))
        self.send_header('Content-Length', str(b - a + 1))
        self.end_headers()
        self._kalan = b - a + 1
        return f

    def copyfile(self, src, dst):
        n = getattr(self, '_kalan', None)
        if n is None:
            return super().copyfile(src, dst)
        while n > 0:
            buf = src.read(min(65536, n))
            if not buf:
                break
            dst.write(buf); n -= len(buf)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(1)
    port = int(sys.argv[1]); os.chdir(sys.argv[2])
    print('http://127.0.0.1:%d/' % port)
    http.server.ThreadingHTTPServer(('127.0.0.1', port), H).serve_forever()
