#!/usr/bin/env python3
"""Serve the bundled reference on loopback only, using Python's standard library."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import subprocess
import sys

parser = argparse.ArgumentParser()
parser.add_argument('--port', type=int, default=8765)
parser.add_argument('--no-open', action='store_true')
args = parser.parse_args()
root = Path(__file__).resolve().parent
handler = partial(SimpleHTTPRequestHandler, directory=str(root))
try:
    server = ThreadingHTTPServer(('127.0.0.1', args.port), handler)
except OSError:
    server = ThreadingHTTPServer(('127.0.0.1', 0), handler)
url = f'http://127.0.0.1:{server.server_port}/'
print(f'Python Reference: {url}\nKeep this window open. Press Ctrl+C to stop.', flush=True)
if not args.no_open:
    if sys.platform == 'darwin':
        subprocess.run(['open', '-a', 'Google Chrome', url], check=False)
    else:
        import webbrowser
        webbrowser.open(url)
try:
    server.serve_forever()
except KeyboardInterrupt:
    print('\nReference server stopped.')
finally:
    server.server_close()
