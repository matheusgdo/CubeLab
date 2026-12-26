from pathlib import Path
from html.parser import HTMLParser
import hashlib,base64,subprocess,re
dist=Path('dist')
s=(dist/'index.html').read_text(encoding='utf8')
assert '<head>' in s and 'google-site-verification' in s.split('</head>')[0]
f=dist/'google53032526345026d4.html'
assert f.read_text().strip()=='google-site-verification: '+f.name
scripts=re.findall(r'<script[^>]*>(.*?)</script>',s,re.S)
assert len(scripts)==5
for script in scripts:
 assert 'sha256-'+base64.b64encode(hashlib.sha256(script.encode()).digest()).decode() in s
 subprocess.run(['node','--check'],input=script.encode(),check=True)
class Links(HTMLParser):
 def handle_starttag(self,name,attributes):
  for key,u in attributes:
   if key in ('src','href') and u and u.startswith('/'):assert (dist/u[1:]).exists(),u
for file in dist.glob('*.html'):Links().feed(file.read_text(encoding='utf8'))
for page in ['privacidade','termos']:
 assert f'href="/{page}.html"' in s
 assert (Path('../android/textos')/(page+'.html')).read_text(encoding='utf8') in (dist/(page+'.html')).read_text(encoding='utf8')
 assert page+'.html' in (dist/'sw.js').read_text()
print('OK · páginas, links, scripts, CSP, cache e verificação do Google')
