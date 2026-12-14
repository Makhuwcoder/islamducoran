#!/usr/bin/env python3
"""Après `jekyll build` : génère PDF (Chrome headless) et EPUB (pandoc) dans _site/downloads/.
Lit _data/downloads.yml (sourates à produire)."""
import subprocess, sys, os, time, yaml, re, shutil, http.server, socketserver, threading, functools
from concurrent.futures import ThreadPoolExecutor
from bs4 import BeautifulSoup
SITE = '_site'; OUT = f'{SITE}/downloads'; PORT = 8123
os.makedirs(OUT, exist_ok=True)
dl = yaml.safe_load(open('_data/downloads.yml'))
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=SITE)
H.log_message = lambda *a, **k: None
class S(socketserver.ThreadingTCPServer): allow_reuse_address = True
srv = S(('127.0.0.1', PORT), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
chrome = shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
def pdf(path, fname):
    dst = f'{OUT}/{fname}'
    cmd = [chrome, '--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer',
           '--virtual-time-budget=10000', f'--print-to-pdf={dst}', f'http://127.0.0.1:{PORT}{path}']
    for _ in range(2):
        r = subprocess.run(cmd, capture_output=True, timeout=180)
        if os.path.exists(dst) and os.path.getsize(dst) > 2000: return True
    print('ECHEC PDF', path, r.stderr[-200:]); return False
jobs = []
for k, d in dl.items():
    n = k[1:]
    jobs += [(f'/sourate/{n}/', d['texte']), (f'/blocs/{n}/', d['etude'])]
    jobs += [(b['url'], b['file']) for b in d['blocs']]
t = time.time()
with ThreadPoolExecutor(3) as ex: res = list(ex.map(lambda j: pdf(*j), jobs))
print(f'{sum(res)}/{len(jobs)} PDF en {time.time()-t:.0f}s')
srv.shutdown()
if not all(res): sys.exit('PDF manquants : build en échec volontaire')
# ---- EPUB ----
parts = ['<h1>Le Kitāb</h1><p>Traduction française selon la méthode islamducoran.fr — racines arabes classiques, dit / non-dit, sans tafsīr et sans ḥadīth.</p>']
for k in dl:
    n = k[1:]; p = f'{SITE}/sourate/{n}/index.html'
    if not os.path.exists(p): continue
    soup = BeautifulSoup(open(p, encoding='utf-8'), 'html.parser')
    h1 = soup.select_one('h1.page-header__title'); body = soup.select_one('.etude-corps')
    if not body: continue
    for x in body.select('.verset__audio, .verset__bridge, .audio-block, script, style'): x.decompose()
    for a in body.find_all('a'):
        a.replace_with_children = None
        a.unwrap()
    parts.append(f'<h1 id="s{n}">{h1.get_text(strip=True) if h1 else "Sourate "+n}</h1>' + body.decode_contents())
open('/tmp/kitab.html', 'w', encoding='utf-8').write('<html lang="fr"><body>' + '\n'.join(parts) + '</body></html>')
open('/tmp/kitab.css', 'w').write('body{font-family:serif;line-height:1.5}.verset{margin:0 0 1.4em}.verset__arabe{direction:rtl;text-align:right;font-size:1.5em;line-height:2}.verset__ref{font-size:.75em;color:#6b4e0f}.verset__trl{display:block;font-style:italic}.verset__trad{display:block}')
subprocess.run(['pandoc', '/tmp/kitab.html', '-f', 'html', '-o', f'{OUT}/kitab.epub', '--toc', '--toc-depth=1', '--css=/tmp/kitab.css',
                '--metadata', 'title=Le Kitāb — traduction linguistique', '--metadata', 'author=islamducoran.fr', '--metadata', 'lang=fr'], check=True)
print('EPUB', os.path.getsize(f'{OUT}/kitab.epub'))
for f in sorted(os.listdir(OUT)): print(f, os.path.getsize(f'{OUT}/{f}'))
