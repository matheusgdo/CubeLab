import runpy, sys, threading, http.client, tempfile, subprocess
from pathlib import Path
from unittest.mock import patch,MagicMock
with tempfile.TemporaryDirectory() as folder:
 file=Path(folder)/'CubeLab.pyw'
 subprocess.run([sys.executable,'empacotar.py',str(file)],check=True)
 suite=runpy.run_path(str(file))
 assert suite['HTML']==Path('index.html').read_bytes()
 def simulate():
  assert suite['check']()
  c=http.client.HTTPConnection('127.0.0.1',8765,timeout=5)
  c.request("GET","/?code=teste")
  res=c.getresponse()
  assert res.status==200 and res.read()==suite['HTML']
  c.request("GET","/iniciar.py");assert c.getresponse().status==404
  c.close()
  suite['main']()
 with patch('tkinter.Tk') as w,patch('tkinter.Label'),patch('tkinter.Button'),patch('tkinter.Entry'),patch('webbrowser.open',return_value=True) as launch:
  w.return_value.mainloop.side_effect=simulate
  w.return_value.after.side_effect=lambda ms,f:f()
  suite['main']()
  assert launch.call_count==2
 assert not suite['check']()
 print('OK servidor, HTML, callback, segunda abertura e encerramento com janela simulada')
