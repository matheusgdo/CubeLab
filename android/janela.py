# -*- coding: utf-8 -*-
"""CubeLab 1.1.3 para notebook. Abra com Python 3."""
import http.client
import os
import socket
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

HOST = "127.0.0.1"
PORT = 8765
ADDRESS = "127.0.0.1:8765"
URL = "http://" + ADDRESS + "/"

class Server(ThreadingHTTPServer):
    allow_reuse_address = os.name != 'nt'
    def server_bind(self):
        if os.name == 'nt' and hasattr(socket, 'SO_EXCLUSIVEADDRUSE'):
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()

class Local(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass  # Não registrar URLs de retorno do login.

    def do_GET(self):
        try:
            valid = self.headers.get("Host") == ADDRESS and urlsplit(self.path).path == "/"
        except ValueError:
            valid = False
        if not valid:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(HTML)))
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Referrer-Policy", "no-referrer")
        self.end_headers()
        if self.command == "GET":
            self.wfile.write(HTML)

    do_HEAD = do_GET

def check():
    conn = http.client.HTTPConnection(HOST, PORT, timeout=4)
    try:
        conn.request("GET", "/")
        response = conn.getresponse()
        return response.status == 200 and response.read(len(HTML)+1) == HTML
    except (OSError, http.client.HTTPException):
        return False
    finally:
        conn.close()

def main():
    import tkinter as tk
    from tkinter import messagebox
    root = tk.Tk()
    root.withdraw()
    root.title("CubeLab 1.1.3")
    root.configure(bg="#101018")
    def launch():
        try:
            if webbrowser.open(URL):
                return
        except Exception:
            pass
        messagebox.showinfo("CubeLab", "Abra no seu navegador preferido\n"+URL)
    try:
        server = Server((HOST, PORT), Local)
    except OSError as err:
        if check():
            launch()
        else:
            messagebox.showerror("CubeLab", "Porta 8765 indisponível. Se a versão anterior estiver aberta, encerre-a com Ctrl+C na janela dela. Depois abra o CubeLab de novo.\n\n"+str(err))
        root.destroy()
        return
    with server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            if not check():
                messagebox.showerror("CubeLab", "O servidor local não respondeu. Feche a janela e tente novamente.")
                return
            def label(text,size,color):
                tk.Label(root, text=text, font=("Segoe UI",size), bg="#101018", fg=color).pack(pady=4)
            label("CubeLab   ·   1.1.3",19,"#ffda96")
            label("●   Servidor local ativo",11,"#9ae6ce")
            label("Mantenha esta janela aberta durante o treino.",10,"#eeeefa")
            entry=tk.Entry(root,justify="center",relief="flat",width=28,font=("Consolas",11),fg="#dedbea",readonlybackground="#101018")
            entry.insert(0,URL)
            entry.configure(state="readonly")
            entry.pack(padx=28,pady=8)
            for title,action,color in [("Abrir no navegador",launch,"#ffda96"),("Encerrar servidor",root.destroy,"#d3d2e0")]:
                tk.Button(root,text=title,command=action,relief="flat",width=24,bg=color,fg="#101018",font=("Segoe UI",11)).pack(pady=7,padx=28)
            root.deiconify()
            root.after(150,launch)
            root.mainloop()
        finally:
            server.shutdown()

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        if os.name != 'nt':
            raise
        import ctypes
        ctypes.windll.user32.MessageBoxW(0,"Confira se o Python 3 inclui Tcl/Tk.\n"+str(exc),"CubeLab",16)
