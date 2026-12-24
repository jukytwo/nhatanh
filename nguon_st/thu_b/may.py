import http.server, threading, functools
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def mo(d='/home/claude/st', cong=8872):
    http.server.ThreadingHTTPServer.allow_reuse_address=True
    s=http.server.ThreadingHTTPServer(('127.0.0.1',cong),functools.partial(H,directory=d))
    threading.Thread(target=s.serve_forever,daemon=True).start(); return s
