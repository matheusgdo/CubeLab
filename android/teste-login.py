import json,time,threading,os,base64
from urllib.parse import urlsplit,parse_qs
from iniciar import ThreadingHTTPServer,Local
from playwright.sync_api import sync_playwright
def b64(x):return base64.urlsafe_b64encode(json.dumps(x).encode()).decode().rstrip('=')
uid='00000000-0000-4000-8000-000000000001'
user=dict(id=uid,email='local@example.invalid',app_metadata={'provider':'google'},user_metadata={'full_name':'Perfil de teste'},aud='authenticated',created_at='2026-01-01T00:00:00Z')
token=b64({'alg':'HS256'})+'.'+b64({'sub':uid,'exp':int(time.time())+3600})+'.YWJj'
server=ThreadingHTTPServer(('127.0.0.1',8765),Local)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'),args=['--no-sandbox'])
 for android in [False,True]:
  p=b.new_page(viewport={'width':360,'height':740})
  p.set_default_timeout(4200);errors=[];rows=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('console',lambda m:print(m.text[:80]) if m.type=='error' else None)
  start='https://appassets.androidplatform.net/index.html' if android else 'http://127.0.0.1:8765/'
  callback='com.matheusgdo.cubelab.preview://login-callback/' if android else start
  if android:
   p.route(start,lambda r:r.fulfill(path='app/src/main/assets/index.html',content_type='text/html'))
   p.add_init_script("""window.prompt=()=>{throw Error('prompt indevido')};
   window.addEventListener('load',()=>{
     const ch=window.testChannel=new MessageChannel()
     ch.port1.onmessage=e=>{
       const {op,value}=JSON.parse(e.data)
       window.operation=op
       if(op==='oauth')window.oauthURL=value
       if(op==='export')window.backupJSON=value
     }
     window.postMessage('CubeLab.Android.1',location.origin,[ch.port2])
   })""")
  active=False
  def mock(r):
   u=urlsplit(r.request.url);path=u.path
   if path.endswith('authorize'):
    assert parse_qs(u.query)['redirect_to']==[callback]
    return r.fulfill(status=302,headers={'Location':start+'?code=abc123'})
   if path.endswith('settings'):data={'external':{'google':active}}
   elif path.endswith('token'):
    assert len(r.request.post_data_json['code_verifier'])>40
    data=dict(access_token=token,refresh_token='dummy',expires_in=3600,token_type='bearer',user=user)
   elif path.endswith('/user'): data=user
   elif path.endswith('cubelab_profiles'):
    if r.request.method=='POST':rows.append(r.request.post_data_json)
    data=rows
   elif path.endswith('logout'):data={}
   else:raise Exception(path)
   r.fulfill(json=data,headers={'Access-Control-Allow-Origin':'*'})
  p.route('https://*.supabase.co/**',mock)
  p.goto(start);p.click('#accountD');p.click('#loginA')
  p.wait_for_function("cloudMsg.textContent.includes('desativado')")
  active=True;p.click('#loginA')
  if android:
   p.wait_for_function('!!window.oauthURL')
   assert parse_qs(urlsplit(p.evaluate("window.oauthURL")).query)['redirect_to']==[callback]
   args=parse_qs(urlsplit(p.evaluate("window.oauthURL")).query)
   assert args['code_challenge_method']==['s256'] and args['code_challenge'] and args['provider']==['google']
   p.reload() # Retorno após recriar a página
   p.click('#accountD')
   p.evaluate("url=>window.cubeLoginReturn(url)",callback+'?code=abc123')
  p.wait_for_function("document.querySelector('#whoA')?.textContent==='Perfil de teste' && !loginA.disabled")
  assert rows==[{'display_name':'Perfil de teste'}]
  assert 'dummy' not in p.evaluate('cubeBackup()')
  if android:
   p.evaluate("""recordF(1,3);logDay();rememberCase(1);localStorage.setItem(localCardKey,JSON.stringify({name:'Privado'}))""")
   p.click('#backupA');p.click('#copyOut')
   p.wait_for_function("window.operation==='export'")
   raw=p.evaluate('backupJSON')
   assert all(x not in raw for x in ['dummy','Privado',token,'cubelab.auth','local@example.invalid'])
   assert json.loads(raw)['data']==p.evaluate('cubeState()')
   p.click('#copyIn');p.wait_for_function("window.operation==='import'")
   p.evaluate("recordF(1,1)")
   before=p.evaluate('cubeState()')
   allow=False
   def dialog(d):
    if d.type=='confirm' and allow:d.accept()
    else:d.dismiss()
   p.on('dialog',dialog)
   p.evaluate("v=>{window.pendingRestore=cubeRestore(v)}",raw)
   p.click('#cNo')
   assert not p.evaluate('window.pendingRestore')
   for bad in ['bad',json.dumps(dict(format='CubeLab-1',created=123,data={'cubelab.auth.v1':1}))]:
    assert p.evaluate('v=>cubeRestore(v)',bad) is False
    assert p.evaluate('cubeState()')==before
   allow=True
   assert p.evaluate("cubeRestore('x'.repeat(4194305))") is False
   p.evaluate("v=>{window.pendingRestore=cubeRestore(v)}",chr(65279)+raw)
   p.click('#cGo')
   assert p.evaluate('window.pendingRestore')
   p.wait_for_function("window.operation==='restart'")
   assert p.evaluate('cubeState()')==json.loads(raw)['data']
   assert 'Privado' in p.evaluate('localStorage.getItem(localCardKey)')
   print('OK backup, cancelamento, validação, restauração e perfil')
  p.reload();p.click('#accountD')
  p.wait_for_function("whoA.textContent==='Perfil de teste' && !loginA.disabled")
  p.click('#loginA')
  p.wait_for_function("whoA.textContent==='Privado'" if android else "whoA.textContent==='Convidado'")
  assert not errors and len(rows)==1,errors
  print('OK',start);p.close()
server.shutdown()
