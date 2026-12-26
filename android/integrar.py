from textos.gerar import codigo
from pathlib import Path
s=Path('index.html').read_text().split('<script data-lib="supabase">')[0]
import re
for tag,ext in [('style','css'),('script','js')]:
 pattern='<'+tag+' data-cosmos>.*?</'+tag+'>'
 s=re.sub(pattern,lambda _: '<'+tag+' data-cosmos>'+Path('auth/cosmos.'+ext).read_text()+'</'+tag+'>',s,flags=re.S)
s+='<script data-lib="supabase">'+Path('auth/sdk.min.js').read_text().replace('</script',r'<\/script')+'</script>\n<script data-lib="conta">'+codigo()+Path('auth/privacy.js').read_text()+'\n'+Path('auth/sync.js').read_text()+'\n'+Path('auth/conta.js').read_text()+'</script></html>\n'

def change(before,after):
 global s
 assert s.count(before)==1, before
 s=s.replace(before,after)

Path('index.html').write_text(s)
change('<script>', '<script data-native>'+Path('auth/android-bridge.js').read_text()+'</script>\n<script>')
change("prompt('cubelab:oauth',data.url)", "cubeNative('oauth',data.url)")
change("prompt('cubelab:export')","cubeNative('export',raw)")
for cmd in ('import','restart'):
 change("prompt('cubelab:"+cmd+"')","cubeNative('"+cmd+"')")
Path('app/src/main/assets/index.html').write_text(s)
