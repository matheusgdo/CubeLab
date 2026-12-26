from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'),args=['--no-sandbox'])
 for f in ('index.html','app/src/main/assets/index.html'):
  for w,h in [(320,640),(360,740),(800,390),(1366,768)]:
   p=b.new_page(viewport=dict(width=w,height=h),has_touch=True)
   p.set_default_timeout(4000)
   errors=[]
   p.on('pageerror',lambda e:errors.append(str(e)))
   p.context.set_offline(True)
   p.goto(Path(f).resolve().as_uri())
   p.tap('#accountD')
   for title in ['Política de privacidade','Termos de uso']:
    p.get_by_role('button',name=title,exact=True).tap()
    assert p.locator('#modal>h2').inner_text()==title
    assert p.evaluate('modal.scrollWidth<=modal.clientWidth+1')
    assert p.locator('.clText h2').count()>=6
    p.tap('#clReturn')
    assert p.locator('#clDocs').count()==1
   assert not errors,errors
   p.close()
   print('OK',f,w,flush=True)
