from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
import webbrowser
class Local(BaseHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  if self.headers.get('Host')!='127.0.0.1:8765' or urlsplit(self.path).path!='/':
   return self.send_error(404)
  data=Path(__file__).with_name('index.html').read_bytes()
  self.send_response(200)
  self.send_header('Content-Type','text/html; charset=utf-8')
  self.send_header('Content-Length',str(len(data)))
  self.send_header('X-Frame-Options','DENY')
  self.send_header('Cache-Control','no-store')
  self.send_header('Referrer-Policy','no-referrer')
  self.end_headers()
  self.wfile.write(data)
if __name__=='__main__':
 with ThreadingHTTPServer(('127.0.0.1',8765),Local) as server:
  print('CubeLab · http://127.0.0.1:8765/ · Mantenha aberto durante o login. Ctrl+C para sair.')
  webbrowser.open('http://127.0.0.1:8765/')
  try:server.serve_forever()
  except KeyboardInterrupt:pass
