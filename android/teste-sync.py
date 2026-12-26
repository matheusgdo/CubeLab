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
tables={'progress':[],'days':[],'attempts':[]}
writes=[];errors=[];accept=False;conflict=False
def mock(r):
 global conflict
 u=urlsplit(r.request.url);path=u.path;q=parse_qs(u.query)
 method=r.request.method
 if path.endswith('/user'): data=user
 elif path.endswith('cubelab_profiles'):data=[dict(display_name='Teste')]
 else:
  table=path.split('_')[-1]
  rows=tables[table]
  assert r.request.headers['authorization']=='Bearer '+token
  if method=='GET':
   assert q['user_id']==['eq.'+uid]
   off=int(q['offset'][0]);data=rows[off:off+int(q['limit'][0])]
  elif method=='POST':
   data=r.request.post_data_json
   for x in data:
    assert 'user_id' not in x
    keys={'progress':['module','case_id'],'days':['day_number'],'attempts':['attempt_id']}[table]
    assert not any(all(y[k]==x[k] for k in keys) for y in rows)
    x.update(user_id=uid,revision=1)
    rows.append(x)
   writes.append(table)
  elif method=='PATCH':
   data=[x for x in rows if all('eq.'+str(x[k])==v[0] for k,v in q.items())]
   if conflict:
    conflict=False
    data[0]['revision']+=1;data=[]
   for x in data:x.update(**r.request.post_data_json,revision=x['revision']+1)
   writes.append(table)
  else: raise ValueError(method)
 r.fulfill(json=data,headers={'Access-Control-Allow-Origin':'*'})
def wait(p):
 try:p.wait_for_function("syncStatus.textContent.startsWith('Sincronizado') && !syncNow.disabled")
 except:
  print(p.evaluate('syncStatus.textContent'),errors,writes)
  raise
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'),args=['--no-sandbox'])
 def device(android):
  p=b.new_page(viewport={'width':360,'height':740})
  p.set_default_timeout(7500)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('dialog',lambda d:d.accept() if accept else d.dismiss())
  p.route('https://*.supabase.co/**',mock)
  start='https://appassets.androidplatform.net/index.html' if android else 'http://127.0.0.1:8765/'
  if android:p.route(start,lambda r:r.fulfill(path='app/src/main/assets/index.html',content_type='text/html'))
  p.goto(start);p.evaluate("s=>localStorage.setItem('cubelab.auth.v1',JSON.stringify(s))",session)
  p.evaluate("""i=>{
   recordF(i,3);logDay();setOLL(fullOLL[42],2);enrollOLL(fullOLL[42],2);setOLL(fullPLL[0],3)
   localStorage.setItem(recKey,JSON.stringify([{date:1700000000000,ms:1000,i:0,count:2,help:0}]))
   localStorage.setItem(physicalKey,JSON.stringify([{date:1700000000010+i,ms:1010,i,help:0}]))
   localStorage.setItem(crossLogKey,JSON.stringify([{key:1,date:1700000000000,ms:1500,depth:1,cost:1,line:"R",help:false,bottom:3,front:4}]))
  }""",int(android))
  p.reload();p.click('#accountD');p.wait_for_selector('#syncNow')
  return p
 a=device(False);d=device(True)
 a.click('#syncNow');a.wait_for_selector('#cNo')
 assert a.is_hidden('#editA')
 assert a.locator('#cCounts b').all_text_contents()==['3','0','3']
 assert a.evaluate("cosmosAsk.scrollWidth<=cosmosAsk.clientWidth")
 a.keyboard.press('Escape');a.wait_for_function("syncStatus.textContent.includes('desativada')");assert not writes
 accept=True;a.click('#syncNow');a.click('#cGo');wait(a);d.click('#syncNow')
 d.wait_for_selector('#cGo')
 assert d.locator('#cCounts b').all_text_contents()==['3','3','4']
 d.click('#cGo');wait(d)
 a.click('#syncNow');wait(a)
 assert len(tables['attempts'])==4 and len(tables['progress'])==4 and len(tables['days'])==1
 for p in [a,d]:
  assert p.evaluate("statusF(0)===3&&statusF(1)===3&&physicalRows.length===2&&attempts.length===1&&crossRows.length===1&&!!scheduleOLL[43]")
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
 print('OK combinação, confirmação, deduplicação, F2L, OLL, PLL, revisão e três históricos')
 before=len(writes);a.click('#syncNow');wait(a);assert len(writes)==before
 conflict=True
 d.context.set_offline(True);d.evaluate('recordF(0,1)');d.wait_for_timeout(2300)
 assert len(writes)==before
 d.context.set_offline(False);wait(d)
 a.click('#syncNow');wait(a);assert a.evaluate("statusF(0)") == 1
 print('OK offline, reenvio automático, conflito de revisão e redução intencional')
 a.click('#syncRestore')
 with a.expect_navigation():a.click('#cGo')
 assert a.evaluate("statusF(1)===0 && statusF(0)===3 && !localStorage.getItem('cubelab.sync.4')")
 a.wait_for_load_state('networkidle');b.close()
 assert not errors,errors
 print('OK recuperação da cópia inicial e pausa')
server.shutdown()
