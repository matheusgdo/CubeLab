from legal import gerar
from pathlib import Path
import re,hashlib,base64
s=Path('../android/index.html').read_text()
def patch(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
patch('CubeLab v1.1.3 · Cosmos','CubeLab · Treinador CFOP')
patch("const web='http://127.0.0.1:8765/'","const web='https://cubelab.ablepaper512.chatgpt.site/'")
patch('Para entrar no notebook, use o iniciador local incluído no ZIP. O arquivo avulso funciona no modo convidado.','Abra o site oficial do CubeLab para entrar com Google.')
patch('O login salva seu nome no CubeLab. Os treinos continuam locais.','O login salva seu nome. Você escolhe quando combinar seus treinos com a nuvem.')
patch("if(working)return\n if(!allowed)", "if(working)return\n if(!navigator.onLine){msg='Conecte-se à internet para entrar.';display();return}\n if(!allowed)")
patch("globalThis.renderLogin?.()", """globalThis.renderLogin?.()
 const webOptions=document.createElement('div')
 webOptions.innerHTML='<button class="wide" id="webInstall">Instalar CubeLab</button><p id="webInfo" style="text-align:center"></p>'
 modal.querySelector('.acct').append(webOptions)
 window.webTools?.()""")
patch("async function read(table,order){","async function read(table,order,columns='*',filter=''){")
patch("'select=*&user_id=eq.'+encodeURIComponent(uid)","'select='+columns+filter+'&user_id=eq.'+encodeURIComponent(uid)")
patch("events=await read('attempts','attempt_id')","events=await readAttempts()")
patch("   const levels=await read(", """   async function readAttempts(){
    if(first)return read('attempts','attempt_id')
    const here=await histories(local),events=[],missing=[]
    for(const row of await read('attempts','attempt_id','attempt_id,user_id')){
     const id=row.attempt_id
     if(!/^[a-f0-9-]{36}$/i.test(id))throw Error('schema')
     if(here.has(id))events.push(here.get(id))
     else missing.push(id)
    }
    for(let i=0;i<missing.length;i+=50){
     const ids=missing.slice(i,i+50)
     const rows=await read('attempts','attempt_id','*','&attempt_id=in.('+ids.join(',')+')')
     if(rows.length!==ids.length)throw Error('changed')
     events.push(...rows)
    }
    return events
   }
   const levels=await read(""")
patch("async function run(manual=false,retries=1){","""let lastManual=0
 async function run(manual=false,retries=1){
  if(manual&&Date.now()-lastManual<1500)return
  if(manual&&enabled())lastManual=Date.now()""")
patch('</html>',"""<script>
;(()=>{
 let install=null,offline=false,status='Preparando treino offline…'
 const paint=()=>{
  const b=document.getElementById('webInstall'),t=document.getElementById('webInfo')
  if(!b||!t)return
  b.hidden=matchMedia('(display-mode: standalone)').matches||!!navigator.standalone
  b.style.display=b.hidden?'none':''
  t.textContent='CubeLab Web 1.1.3'+' · '+(offline?'Treino offline disponível':status)
  b.onclick=async()=>{
   if(install){const p=install;install=null;await p.prompt();return}
   t.textContent='Se disponível, use Instalar aplicativo ou Adicionar à tela inicial no menu do navegador. No iPhone, use Compartilhar no Safari.'
  }
 }
 window.webTools=paint
 addEventListener('beforeinstallprompt',event=>{event.preventDefault();install=event;paint()})
 if('serviceWorker' in navigator){
  const fail=()=>{status='Acesso offline indisponível neste navegador';paint()}
 const t=setTimeout(fail,15000)
 navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{clearTimeout(t);offline=true;paint()}).catch(e=>{clearTimeout(t);fail();console.warn('CubeLab offline',e.name,e.message)})
 }else{status='Treino online neste navegador'
 }
})()
</script></html>""")
hashes=' '.join("'sha256-"+base64.b64encode(hashlib.sha256(a.encode()).digest()).decode()+"'" for a in re.findall(r'<script[^>]*>(.*?)</script>',s,re.S))
assert hashes.count('sha256')==5
patch('<style>',f'''<meta name="application-name" content="cubelab-web-113"><meta name="description" content="Treine cruz, F2L, OLL e PLL com um cubo mágico 3D interativo."><link rel="manifest" href="/app.webmanifest"><link rel="icon" href="/icon-192.png"><link rel="apple-touch-icon" href="/icon-180.png">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src {hashes}; connect-src 'self' https://gkavcpiberiwixcqhyec.supabase.co; img-src 'self' data: blob: https://*.googleusercontent.com; style-src 'self' 'unsafe-inline'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'">
<style>''')
Path('dist/index.html').write_text(gerar(s),encoding='utf8')
