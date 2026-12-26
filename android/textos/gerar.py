from pathlib import Path
import json
base=Path(__file__).resolve().parent
def docs():
 return {key:[title,'<time datetime="2026-12-26">Revisão de 26 de dezembro de 2026</time>'+(base/(key+'.html')).read_text(encoding='utf8')] for key,title in [('privacidade','Política de privacidade'),('termos','Termos de uso')]}
def codigo():
 return 'const cubeDocs='+json.dumps(docs(),ensure_ascii=False)+';\n'
