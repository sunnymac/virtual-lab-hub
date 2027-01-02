"""Loopback preview of public files, at / and under the project prefix."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = {'index.html', '404.html', 'style.css', 'logo.svg', 'social.svg', 'social.png',
          'assets', 'labs', 'dashboard', 'search', 'faculty', 'LICENSE', 'THIRD_PARTY_NOTICES.md'}


class Preview(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        parts = unquote(urlsplit(path).path).replace('\\', '/').strip('/').split('/')
        if parts[0] == 'virtual-lab-hub':
            parts.pop(0)
        if not parts or parts == ['']:
            return str(ROOT)
        target = ROOT.joinpath(*parts).resolve()
        if (parts[0] not in PUBLIC or any(p.startswith('.') or ':' in p for p in parts)
                or not target.is_relative_to(ROOT)):
            return str(ROOT / 'not-a-public-file')
        return str(target)

    def list_directory(self, path):
        self.send_error(404)


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    with ThreadingHTTPServer(('127.0.0.1', port), Preview) as server:
        print('http://127.0.0.1:%d/virtual-lab-hub/' % port, flush=True)
        server.serve_forever()

