#!/usr/bin/env python3
"""Après `jekyll build` : génère PDF (Chrome headless) et EPUB (pandoc) dans _site/downloads/.
Lit _data/downloads.yml (sourates à produire)."""
import subprocess, sys, os, time, yaml, re, shutil, http.server, socketserver, threading, functools
from concurrent.futures import ThreadPoolExecutor
from bs4 import BeautifulSoup
SITE = '_site'; OUT = f'{SITE}/downloads'; PORT = 8123
os.makedirs(OUT, exist_ok=True)
dl = yaml.safe_load(open('_data/downloads.yml'))
ET = yaml.safe_load(open('_data/etude_downloads.yml')) if os.path.exists('_data/etude_downloads.yml') else []
ET = [e['slug'] if isinstance(e, dict) else e for e in (ET or [])]
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=SITE)
H.log_message = lambda *a, **k: None
class S(socketserver.ThreadingTCPServer): allow_reuse_address = True
srv = S(('127.0.0.1', PORT), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
chrome = shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
import pikepdf
LOCAL = f'http://127.0.0.1:{PORT}'; PUBLIC = 'https://islamducoran.fr'
def fix_links(dst):
    """Les liens générés pointent vers le serveur local : on les réécrit vers le site public."""
    with pikepdf.open(dst, allow_overwriting_input=True) as pdf:
        n = 0
        for pg in pdf.pages:
            for a in pg.get('/Annots', []):
                A = a.get('/A')
                if A is not None and '/URI' in A and str(A.URI).startswith(LOCAL):
                    A.URI = pikepdf.String(PUBLIC + str(A.URI)[len(LOCAL):]); n += 1
        if n: pdf.save(dst)
def pdf(path, fname):
    dst = f'{OUT}/{fname}'
    cmd = [chrome, '--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer',
           '--virtual-time-budget=10000', f'--print-to-pdf={dst}', f'http://127.0.0.1:{PORT}{path}']
    for _ in range(3):
        r = subprocess.run(cmd, capture_output=True, timeout=420)
        if os.path.exists(dst) and os.path.getsize(dst) > 2000:
            fix_links(dst); return True
    print('ECHEC PDF', path, r.stderr[-200:]); return False
jobs = []
for k, d in dl.items():
    n = k[1:]
    jobs += [(f'/sourate/{n}/', d['texte']), (f'/blocs/{n}/', d['etude'])]
    jobs += [(b['url'], b['file']) for b in d['blocs']]
jobs += [(f'/etudes/{sl}/', f'etude-{sl}.pdf') for sl in ET]
t = time.time()
with ThreadPoolExecutor(4) as ex: res = list(ex.map(lambda j: pdf(*j), jobs))
print(f'{sum(res)}/{len(jobs)} PDF en {time.time()-t:.0f}s')
srv.shutdown()
if not all(res): sys.exit('PDF manquants : build en échec volontaire')
# ---- EPUB ----
import glob
LOGO = 'assets/img/logo-kitab-clair.jpg'
parts = ["""<section class="titre"><img src="logo.jpg" alt="Islam du Coran" /><h1 class="livre">Le Kitāb</h1>
<p class="sous">Traduction linguistique du Coran</p>
<p class="meta">Méthode islamducoran.fr — racines arabes classiques · dit / non-dit<br/>sans tafsīr, sans ḥadīth</p>
<p class="meta">islamducoran.fr</p></section>""",
"""<h1 id="presentation" class="partie">Présentation</h1>
<p>Ce Kitāb réunit la traduction française des sourates selon la méthode islamducoran.fr : lexicographie arabe classique, lecture par les racines, distinction du dit et du non-dit, sans recours au tafsīr ni au ḥadīth.</p>
<p>Chaque verset est présenté en trois temps : le texte arabe, sa translittération, puis la traduction française. Les notes lexicales et les études détaillées se trouvent sur le site, à l'adresse <em>islamducoran.fr</em>.</p>
<p class="barae">Cette traduction n'est pas prescriptive. Elle est révisable à la lumière du texte. L'unique garant de la compréhension est Allaah.</p>"""]
for k in dl:
    n = k[1:]; p = f'{SITE}/sourate/{n}/index.html'
    if not os.path.exists(p): continue
    soup = BeautifulSoup(open(p, encoding='utf-8'), 'html.parser')
    h1 = soup.select_one('h1.page-header__title'); body = soup.select_one('.etude-corps')
    if not body: continue
    for x in body.select('.verset__audio, .verset__bridge, .verset__notes, .audio-block, script, style'): x.decompose()
    for a in body.find_all('a'): a.unwrap()
    title = h1.get_text(strip=True) if h1 else f'Sourate {n}'
    parts.append(f'<h1 id="s{n}" class="sourate">{title}</h1>' + body.decode_contents())
open('/tmp/kitab.html', 'w', encoding='utf-8').write('<html lang="fr"><body>' + '\n'.join(parts) + '</body></html>')
shutil.copy(LOGO, '/tmp/logo.jpg')
fonts = glob.glob('/usr/share/fonts/**/Amiri-Regular.ttf', recursive=True)
ff = ''; embed = []
if fonts:
    shutil.copy(fonts[0], '/tmp/arabic.ttf'); embed = ['--epub-embed-font=/tmp/arabic.ttf']
    ff = "@font-face{font-family:'KitabArabe';src:url('../fonts/arabic.ttf');}"
open('/tmp/kitab.css', 'w').write(ff + """
body{font-family:Georgia,"Times New Roman",serif;line-height:1.55;margin:0 4%;color:#221808}
h1{font-weight:600;line-height:1.25}
h1.sourate{font-size:1.5em;text-align:center;color:#6b4e0f;border-bottom:1px solid #a07820;padding-bottom:.4em;margin:1.2em 0 1.2em}
h1.partie{font-size:1.4em;text-align:center;color:#6b4e0f}
section.titre{text-align:center;margin-top:8%}
section.titre img{width:75%;max-width:420px;border-radius:8px}
h1.livre{font-size:2.2em;margin:.8em 0 .1em}
p.sous{font-style:italic;font-size:1.1em;margin:0 0 1em}
p.meta{font-size:.85em;color:#555;margin:.2em 0}
p.barae{font-style:italic;text-align:center;margin-top:2em;color:#6b4e0f}
.verset{margin:0 0 1.5em;padding-bottom:1em;border-bottom:1px solid #d8cdb0;page-break-inside:avoid}
.verset__ref{display:block;font-size:.72em;letter-spacing:.08em;color:#6b4e0f;font-weight:bold;margin-bottom:.3em}
.verset__arabe{direction:rtl;text-align:right;font-family:'KitabArabe','Amiri',serif;font-size:1.55em;line-height:2;margin:.2em 0 .3em}
.verset__trl{display:block;font-style:italic;font-size:.92em;color:#444;margin-bottom:.3em}
.verset__trad{display:block;font-size:1em}
""")
subprocess.run(['pandoc', '/tmp/kitab.html', '-f', 'html', '-o', f'{OUT}/kitab.epub', '--toc', '--toc-depth=1', '--split-level=1',
                '--css=/tmp/kitab.css', '--epub-cover-image=/tmp/logo.jpg', '--resource-path=/tmp', *embed,
                '--metadata', 'title=Le Kitāb — traduction linguistique', '--metadata', 'author=islamducoran.fr',
                '--metadata', 'lang=fr', '--metadata', 'publisher=islamducoran.fr'], check=True)
print('EPUB', os.path.getsize(f'{OUT}/kitab.epub'), 'police arabe:', bool(fonts))
for f in sorted(os.listdir(OUT)): print(f, os.path.getsize(f'{OUT}/{f}'))

# ---- EPUB des études ----
extra_css = """
.callout{margin:1em 0;padding:.6em .9em;border-left:3px solid #a07820;background:#f3ead8;page-break-inside:avoid}
.callout__label{display:block;font-size:.72em;letter-spacing:.08em;text-transform:uppercase;font-weight:bold;color:#6b4e0f;margin-bottom:.3em}
.callout p{margin:.3em 0}
h2{font-size:1.25em;color:#6b4e0f;border-bottom:1px solid #d8cdb0;padding-bottom:.2em;margin-top:1.6em}
h3{font-size:1.08em;color:#4a3418}
table{border-collapse:collapse;width:100%;font-size:.88em;margin:1em 0}
th,td{border:1px solid #cdbf9f;padding:.3em .5em;text-align:left;vertical-align:top}
th{background:#eadfc6}
.declaration{border:1px solid #cdbf9f;padding:.6em .9em;font-size:.9em;margin:1em 0}
.declaration__label{display:block;font-size:.72em;letter-spacing:.08em;text-transform:uppercase;font-weight:bold;color:#6b4e0f}
h1.etude{font-size:1.6em;text-align:center;color:#6b4e0f;margin:1em 0 .2em}
p.sous{text-align:center}
"""
def to_public(soup):
    for a in soup.find_all('a', href=True):
        h = a['href']
        if h.startswith('/'): a['href'] = PUBLIC + h
        elif h.startswith('#'): a.unwrap()
for sl in ET:
    p = f'{SITE}/etudes/{sl}/index.html'
    if not os.path.exists(p): print('étude introuvable', sl); continue
    soup = BeautifulSoup(open(p, encoding='utf-8'), 'html.parser')
    h1 = soup.select_one('h1.page-header__title'); sub = soup.select_one('.page-header__subtitle'); body = soup.select_one('.etude-corps')
    if not body: continue
    for x in body.select('.verset__audio, .verset__bridge, .verset__notes, .audio-block, script, style, .no-print'): x.decompose()
    for x in body.find_all(id=True): del x['id']
    to_public(body)
    title = h1.get_text(strip=True) if h1 else sl
    cat = soup.select_one('.page-header__categorie')
    head = (f'<h1 class="etude">{title}</h1>' + (f'<p class="sous">{sub.get_text(strip=True)}</p>' if sub else '') +
            f'<p class="meta" style="text-align:center">{cat.get_text(strip=True) if cat else ""} — Dit / Non-dit / Inférence · Sans tafsīr · Sans ḥadīth</p>')
    foot = f'<hr/><p class="meta">Version en ligne : <a href="{PUBLIC}/etudes/{sl}/">islamducoran.fr/etudes/{sl}/</a></p>'
    open('/tmp/etude.html', 'w', encoding='utf-8').write('<html lang="fr"><body>' + head + body.decode_contents() + foot + '</body></html>')
    open('/tmp/etude.css', 'w').write(open('/tmp/kitab.css').read() + extra_css)
    subprocess.run(['pandoc', '/tmp/etude.html', '-f', 'html', '-o', f'{OUT}/etude-{sl}.epub', '--toc', '--toc-depth=2',
                    '--css=/tmp/etude.css', '--epub-cover-image=/tmp/logo.jpg', *embed,
                    '--metadata', f'title={title}', '--metadata', 'author=islamducoran.fr',
                    '--metadata', 'lang=fr', '--metadata', 'publisher=islamducoran.fr'], check=True)
    print('EPUB étude', sl, os.path.getsize(f'{OUT}/etude-{sl}.epub'))
for f in sorted(os.listdir(OUT)):
    if f.startswith('etude-'): print(f, os.path.getsize(f'{OUT}/{f}'))
