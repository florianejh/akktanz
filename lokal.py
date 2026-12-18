import webbrowser
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial

handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).resolve().parent))
try:
    httpd = ThreadingHTTPServer(("127.0.0.1", 8726), handler)
except OSError:
    httpd = ThreadingHTTPServer(("127.0.0.1", 0), handler)
with httpd as server:
    # Die Merkliste bleibt am selben Origin erhalten, wenn der Standardport frei ist.
    url = f"http://127.0.0.1:{server.server_port}/"
    print("Tanzarchiv", url, "  Zum Beenden dieses Fenster schliessen.")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
