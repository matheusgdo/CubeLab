import json,time,threading,os,base64
from urllib.parse import urlsplit,parse_qs
from iniciar import ThreadingHTTPServer,Local
from playwright.sync_api import sync_playwright
def b64(x):return base64.urlsafe_b64encode(json.dumps(x).encode()).decode().rstrip('=')
uid='00000000-0000-4000-8000-000000000001'
user=dict(id=uid,email='local@example.invalid',app_metadata={'provider':'google'},user_metadata={'full_name':'Perfil de teste'},aud='authenticated',created_at='2026-01-01T00:00:00Z')
token=b64({'alg':'HS256'})+'.'+b64({'sub':uid,'exp':int(time.time())+3600})+'.YWJj'
session=dict(access_token=token,refresh_token='dummy',expires_in=3600,expires_at=int(time.time())+3600,token_type='bearer',user=user)
server=ThreadingHTTPServer(('127.0.0.1',8765),Local)
threading.Thread(target=server.serve_forever,daemon=True).start()
calls=[];errors=[];allow=False
def mock(r):
 path=urlsplit(r.request.url).path
 if path.endswith('/user'):data=user
 elif path.endswith('cubelab_profiles'):data=[dict(display_name='Teste')]
 elif path.endswith('cubelab_delete_self'):
  assert r.request.post_data_json==dict(expected_user=uid,confirmation='EXCLUIR')
  calls.append(path)
  if len(calls)%2:return r.fulfill(status=403,json={'message':'recent_login_required'})
  data=True
 elif path.endswith('logout'):data={}
 else: raise ValueError(path)
 r.fulfill(json=data)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'),args=['--no-sandbox'])
 for android in [False,True]:
  allow=False
  p=b.new_page(viewport={'width':360,'height':740})
  p.set_default_timeout(4500)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('dialog',lambda d:d.accept() if allow else d.dismiss())
  p.route('https://*.supabase.co/**',mock)
  start='https://appassets.androidplatform.net/index.html' if android else 'http://127.0.0.1:8765/'
  if android:
   p.route(start,lambda r:r.fulfill(path='app/src/main/assets/index.html',content_type='text/html'))
   p.add_init_script("""addEventListener('load',()=>{const c=window.ch=new MessageChannel();c.port1.onmessage=e=>window.operation=JSON.parse(e.data).op;window.postMessage('CubeLab.Android.1',location.origin,[c.port2])})""")
  p.goto(start);p.evaluate("s=>{recordF(1,3);localStorage.setItem('cubelab.auth.v1',JSON.stringify(s))}",session)
  p.reload();p.click('#accountD');p.wait_for_selector('#privacyA')
  p.context.set_offline(True);p.wait_for_function("syncLabel.textContent==='Sem conexão' && syncNow.disabled")
  p.context.set_offline(False);p.wait_for_function("!syncNow.disabled")
  p.click('#privacyA');p.fill('#eraseWord','nao')
  assert p.is_disabled('#eraseNow')
  p.fill('#eraseWord','EXCLUIR');p.click('#eraseNow')
  p.click('#cNo');assert len(calls)==2*int(android)
  allow=True;p.click('#eraseNow');p.click('#cGo');p.wait_for_function("eraseInfo.textContent.includes('novamente')")
  assert p.evaluate("statusF(1)===3")
  p.fill('#eraseWord','EXCLUIR')
  p.click('#eraseNow');p.click('#cGo');p.wait_for_selector('#cGo:has-text("Concluir")')
  if android:
   p.click('#cGo');p.wait_for_function("window.operation==='restart'")
  else:
   with p.expect_navigation():p.click('#cGo')
  assert p.evaluate("!localStorage.getItem('cubelab.auth.v1') && !Object.keys(cubeState()).length")
  assert len(calls)==2+2*int(android) and not errors,errors
  print('OK estado offline, cancelamento, login vencido e exclusão simulada',start)
  p.close()
server.shutdown()
