"""Optional local server for Anatomy in 30 Hours. Run: python serve.py  (then open http://localhost:8765)
The app also works by simply double-clicking index.html."""
import functools, http.server, os, pathlib

port = int(os.environ.get("PORT", "8765"))
root = pathlib.Path(__file__).resolve().parent
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root))
print(f"Serving {root} at http://localhost:{port}")
http.server.ThreadingHTTPServer(("127.0.0.1", port), handler).serve_forever()
