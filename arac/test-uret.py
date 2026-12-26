# test/index.html dosyasını kökteki index.html'den üretir (fark: başlık, test kapısı, TEST bandı). Çalıştır: python3 arac/test-uret.py
import os
k=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
s=open(k+'/index.html',encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,a
    s=s.replace(a,b)
r('<meta charset="UTF-8">\n','<meta charset="UTF-8">\n<script src="https://azataslan065-png.github.io/uygulama-merkezi/test-kapisi.js" data-uygulama="azataslan065-png-cizim-atolyesi cizim-atolyesi"></script><!-- (2026-12-05) Uygulama Merkezi test erişim kapısı -->\n')
r('<title>Çizim Atölyesi</title>','<title>TEST · Çizim Atölyesi</title>')
i=s.rindex('</body>')
s=s[:i]+'''<!-- TEST SÜRÜMÜ (2026-11-30): ayrı veritabanı (test/), gerçek veriye dokunmaz -->
<div id="testBandi" style="position:fixed;left:50%;top:calc(2px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147482000;pointer-events:none;background:#f59e0b;color:#1a1200;font:800 10px/1 system-ui,sans-serif;letter-spacing:.06em;padding:4px 10px;border-radius:999px;opacity:.92">TEST SÜRÜMÜ</div>
'''+s[i:]
open(k+'/test/index.html','w',encoding='utf8').write(s)
