"""Shared set-up for the checks: serves game/ on a local port, opens it in a headless browser,
and gives a few helpers for driving the game through its debug hook.

Environment:
  AGRIPPA_GAME    folder to serve (default: <repo>/game)
  AGRIPPA_CHROME  path to a Chrome or Chromium to use (default: Playwright's own Chromium)
  AGRIPPA_GPU=1   run in a visible window on the real GPU instead of headless software rendering
"""
import asyncio, functools, http.server, os, socketserver, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright

REPO = Path(__file__).resolve().parents[2]
GAME = Path(os.environ.get('AGRIPPA_GAME', REPO / 'game'))
OUT = Path(__file__).resolve().parent / 'out'
SOFT = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']


class _Quiet(http.server.SimpleHTTPRequestHandler):
    """Static files, with byte ranges. Without ranges a browser cannot seek in a recording, and the game seeks to each line."""

    def log_message(self, *a): pass

    def send_head(self):
        rng = self.headers.get('Range'); path = self.translate_path(self.path)
        if not rng or not os.path.isfile(path): return super().send_head()
        size = os.path.getsize(path); a, _, b = rng.replace('bytes=', '').partition('-')
        start = int(a) if a else max(0, size - int(b)); end = min(int(b), size - 1) if a and b else size - 1
        if start >= size: self.send_error(416); return None
        f = open(path, 'rb'); f.seek(start); self._left = end - start + 1
        self.send_response(206); self.send_header('Content-Type', self.guess_type(path)); self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}'); self.send_header('Content-Length', str(self._left)); self.end_headers(); return f

    def copyfile(self, src, out):
        left = getattr(self, '_left', None)
        if left is None: return super().copyfile(src, out)
        while left > 0:
            buf = src.read(min(65536, left))
            if not buf: break
            out.write(buf); left -= len(buf)
        self._left = None


def serve():
    """Serve the game folder on a free port; returns the base URL."""
    handler = functools.partial(_Quiet, directory=str(GAME))
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), handler); srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{srv.server_address[1]}/'


class Game:
    """One browser page with the game in it."""

    def __init__(self): self.errors = []

    async def __aenter__(self):
        OUT.mkdir(exist_ok=True)
        self._pw = await async_playwright().start(); gpu = os.environ.get('AGRIPPA_GPU') == '1'
        opts = dict(headless=not gpu, args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--disable-features=CalculateNativeWinOcclusion'] + ([] if gpu else SOFT))
        if os.environ.get('AGRIPPA_CHROME'): opts['executable_path'] = os.environ['AGRIPPA_CHROME']
        self.browser = await self._pw.chromium.launch(**opts)
        self.ctx = await self.browser.new_context(viewport={'width': 1300, 'height': 800}); self.page = await self.ctx.new_page()
        # in software rendering the page can take a minute to build its scene before the load event (52 s on a Windows laptop)
        self.page.set_default_navigation_timeout(240000); self.page.set_default_timeout(240000)
        self.page.on('pageerror', lambda e: self.errors.append(str(e)[:400]))
        self.base = serve(); return self

    async def __aexit__(self, *a):
        await self.browser.close(); await self._pw.stop()

    async def open(self, begin=True, query='nointro'):
        """Load the title screen (skipping the opening) and, unless begin is False, start a new night. query is the address's ?-part, e.g. 'level=valencia&at=quarry'."""
        await self.page.goto(self.base + 'index.html?' + query); await self.page.wait_for_function('window.G && G.SAVE', timeout=90000); await self.wait(3000)
        if begin: await self.page.click('#begin'); await self.wait(2500); await self.skip_talk()

    async def wait(self, ms): await self.page.wait_for_timeout(ms)

    async def ev(self, code):
        """Run code inside the game's own scope and return its value. Use single quotes inside code."""
        return await self.page.evaluate('c => G.ev(c)', code)

    async def skip_talk(self, tries=12):
        for _ in range(tries):
            if await self.page.evaluate('G.dlgOn()'): await self.page.evaluate('G.advance()')
            await self.wait(200)

    async def go(self, place, x, z):
        """Travel to a place and hold the player at (x, z). x and z are code, so 'PRX+8' works."""
        await self.ev('window.__pin = null')
        for _ in range(6):
            await self.ev(f"travel('{place}', {x}, {z}, 0)"); await self.wait(2600)
            if await self.ev(f"place.key === '{place}' && !trans.on"): break
        await self.ev(f"window.__pin = [{x}, {z}]; if(!window.__pinT) window.__pinT = setInterval(() => {{ if(window.__pin) player.pos.set(__pin[0], 0, __pin[1]); }}, 16)")

    async def look(self, mode, yaw, pitch=0, zoom=None):
        """mode 'iso' or 'fp'. Turns the player and, in the overhead view, sets the zoom."""
        await self.ev("if(!window.__yaw){ window.__yaw = {v:0}; Object.defineProperty(player, 'yaw', { get:() => __yaw.v, set(){}, configurable:true }); }")
        await self.ev(f"if(view !== '{mode}') toggleView(); __yaw.v = {yaw}; pitch = {pitch};" + (f" isoZoom = {zoom}; setIso();" if zoom and mode == 'iso' else ''))
        await self.wait(1400)

    async def shot(self, name):
        path = OUT / f'{name}.png'; await self.page.screenshot(path=str(path)); return path


def run(main):
    """Run an async check and exit non-zero if it returns False."""
    ok = asyncio.run(main()); sys.exit(0 if ok is not False else 1)
