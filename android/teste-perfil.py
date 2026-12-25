import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True,executable_path=os.getenv('CHROME_BIN'),args=['--no-sandbox'])
 for w,h in [(360,740),(320,640),(385,830),(800,390),(801,650),(1024,700),(1366,768)]:
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=True)
  p.set_default_timeout(2600);errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(Path('index.html').resolve().as_uri())
  def tap(id):p.locator('#'+id).tap()

  assert p.evaluate("accountD.getBoundingClientRect().left>=statD.getBoundingClientRect().right-1")
  p.evaluate('recordF(1,3)')
  tap('accountD')

  tap('editA');tap('saveA');assert p.inner_text('#errorA')
  p.fill('#nameA','Theus')
  p.set_input_files('#fileA','CubeLab-Logo.png')
  p.wait_for_selector('#avatarA img')
  tap('saveA');p.reload();tap('accountD')
  assert p.inner_text('#whoA')=='Theus' and p.locator('#avatarA img').count()==1
  assert p.evaluate('modal.scrollWidth<=modal.clientWidth && !cubeBackup().includes("Theus")')

  tap('editA');tap('removeA');tap('saveA')
  assert p.inner_text('#avatarA')=='T'
  p.once('dialog',lambda d:d.accept());tap('guestA')
  assert p.evaluate('statusF(1)===3 && readCard()===null')
  tap('backupA');assert p.locator('#copyOut').is_visible()
  p.keyboard.press('Escape');tap('statD');assert p.locator('#virtualD').is_visible()
  assert not errors,errors
  print(w,'OK',flush=True);p.close()
