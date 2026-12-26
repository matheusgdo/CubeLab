from pathlib import Path
import sys
sys.path.insert(0,str(Path('../android').resolve()))
from textos.gerar import docs
pages=docs()
links='<div class="clLinks">'+''.join(f'<a href="/{k}.html">{v[0]}</a>' for k,v in pages.items())+'</div>'
def gerar(s):
 s=s.replace('<meta charset="utf-8">','<head>\n<meta charset="utf-8"><meta name="google-site-verification" content="z-_kEVSennGqOwtaAeH75d2tH5gZ_npOcIBiLTCAFtw" />',1).replace('</style>','</style>\n</head>\n<body>',1).replace('</html>','</body>\n</html>')
 s=s.replace('<div id="casesD"></div>','<div id="casesD"></div>'+links)
 for key,(title,body) in pages.items():
  nav=links.replace(f'<a href="/{key}.html">{title}</a>','')
  page=f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · CubeLab</title><link rel="icon" href="/icon-192.png">
<style>
*{{box-sizing:border-box}}html{{color-scheme:dark;background:#090910}}body{{margin:0;color:#e0dfec;font:17px/1.68 system-ui;background:radial-gradient(ellipse 750px 460px at 58% 0,#24213d,transparent)}}
main{{margin:auto;max-width:740px;padding:clamp(20px,5vw,46px) 6% 70px;padding-inline:min(6vw,38px)}}a,h2{{color:#ffdb98}}a{{text-underline-offset:4px}}.home{{display:inline-flex;align-items:center;gap:12px;font-weight:bold;text-decoration:none}}img{{border-radius:10px}}h1,h2{{line-height:1.15;text-wrap:balance}}h1{{font-size:clamp(2rem,6vw,3.2rem);letter-spacing:-.04em;color:#fffaf1;margin:44px 0 12px}}time{{font-size:14px;color:#9fe6d4}}h2{{margin:34px 0 10px;font-size:1.28rem}}p{{margin:.6em 0}}.intro{{font-size:1.18em;border-bottom:1px solid #ffffff26;padding:12px 0 26px;color:#fffaf1}}nav,.clLinks{{display:flex;flex-wrap:wrap;gap:18px}}nav{{margin-top:36px;padding-top:22px;border-top:1px solid #ffffff26}}nav a{{padding-block:10px}}
</style></head><body><main><a class="home" href="/"><img alt="" src="/icon-192.png" width="40" height="40">CubeLab</a>
<h1>{title}</h1>{body}<nav>{nav}<a href="/LICENCAS.txt">Licenças</a><a href="/">Voltar ao CubeLab</a></nav></main></body></html>'''
  Path('dist/'+key+'.html').write_text(page,encoding='utf8')
 return s
