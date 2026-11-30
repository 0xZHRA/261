"""Ephemeral ThreadingHTTPServer bound to 127.0.0.1:0 for local portal verification."""

from __future__ import annotations

import functools
import mimetypes
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Optional


mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("application/json", ".json")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("font/woff2", ".woff2")


class _QuietHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".svg": "image/svg+xml",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
    }

    def __init__(self, *args, directory: str, verbose: bool = False, **kwargs):
        self._verbose = verbose
        super().__init__(*args, directory=directory, **kwargs)

    def log_message(self, format: str, *args) -> None:
        if self._verbose:
            super().log_message(format, *args)

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


class _ReusableThreadingHTTPServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True


class PortalHTTPServer:
    """Serves a local directory on 127.0.0.1:<ephemeral_port> with clean shutdown."""

    def __init__(self, root_dir: Path, verbose: bool = False):
        self.root_dir = Path(root_dir).resolve()
        if not (self.root_dir / "index.html").is_file():
            raise FileNotFoundError(f"Portal directory missing index.html: {self.root_dir}")
        self.verbose = verbose
        self._httpd: Optional[_ReusableThreadingHTTPServer] = None
        self._thread: Optional[threading.Thread] = None
        self.port: int = 0
        self.base_url: str = ""

    def start(self) -> str:
        handler_cls = functools.partial(
            _QuietHandler, directory=str(self.root_dir), verbose=self.verbose
        )
        self._httpd = _ReusableThreadingHTTPServer(("127.0.0.1", 0), handler_cls)
        self.port = int(self._httpd.server_address[1])
        self.base_url = f"http://127.0.0.1:{self.port}/index.html"
        self._thread = threading.Thread(
            target=self._httpd.serve_forever, name="coe202-e2e-httpd", daemon=True
        )
        self._thread.start()
        return self.base_url

    def stop(self) -> None:
        if self._httpd is not None:
            try:
                self._httpd.shutdown()
            finally:
                self._httpd.server_close()
                self._httpd = None
        if self._thread is not None:
            self._thread.join(timeout=3.0)
            self._thread = None

    def __enter__(self) -> "PortalHTTPServer":
        self.start()
        return self

    def __exit__(self, exc_type, exc, tb) -> None:
        self.stop()
