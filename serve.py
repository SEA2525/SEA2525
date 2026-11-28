"""
SEA Local Dev Server — with HTTP Range Request support for smooth video streaming.
Run: python serve.py
Then open: http://localhost:8080
"""
import http.server
import os
import sys

class RangeHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """HTTP request handler with byte-range support for video streaming."""

    def send_head(self):
        path = self.translate_path(self.path)
        f = None
        if os.path.isdir(path):
            return super().send_head()

        try:
            f = open(path, 'rb')
        except OSError:
            self.send_error(404, "File not found")
            return None

        file_size = os.path.getsize(path)
        ctype = self.guess_type(path)

        # Handle Range request
        range_header = self.headers.get('Range')
        if range_header:
            try:
                ranges = range_header.strip().replace('bytes=', '')
                start_str, end_str = ranges.split('-')
                start = int(start_str) if start_str else 0
                end   = int(end_str)   if end_str   else file_size - 1
                end   = min(end, file_size - 1)
                length = end - start + 1

                f.seek(start)
                self.send_response(206)
                self.send_header('Content-Type', ctype)
                self.send_header('Content-Length', str(length))
                self.send_header('Content-Range', f'bytes {start}-{end}/{file_size}')
                self.send_header('Accept-Ranges', 'bytes')
                self.send_header('Cache-Control', 'public, max-age=3600')
                self.end_headers()
                return f
            except Exception:
                f.seek(0)

        # Normal full response
        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(file_size))
        self.send_header('Accept-Ranges', 'bytes')
        if ctype.startswith(('video/', 'image/')):
            self.send_header('Cache-Control', 'public, max-age=3600')
        else:
            self.send_header('Cache-Control', 'no-cache')
        self.end_headers()
        return f

    def log_message(self, fmt, *args):
        # Clean minimal logging
        status = args[1] if len(args) > 1 else '?'
        path   = args[0].split(' ')[1] if args else '?'
        name   = os.path.basename(path.split('?')[0]) or '/'
        print(f"  {status}  {name}")


PORT = 8080
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ui'))
print(f"\n  🌊 SEA Dev Server running at  http://localhost:{PORT}")
print(f"  ✅ Range Requests: ENABLED  (video streaming works!)")
print(f"  📁 Serving from: {os.getcwd()}")
print(f"  Press Ctrl+C to stop.\n")

with http.server.ThreadingHTTPServer(('', PORT), RangeHTTPRequestHandler) as httpd:
    httpd.serve_forever()
