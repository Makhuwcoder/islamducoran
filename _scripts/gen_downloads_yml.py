#!/usr/bin/env python3
"""Écrit _data/downloads.yml (noms de fichiers prévisibles) pour les sourates listées.
Usage : python3 _scripts/gen_downloads_yml.py 1 35 114   |   ... all"""
import sys, yaml, re
bridge = yaml.safe_load(open('_data/verse_bridge.yml'))
args = sys.argv[1:] or ['all']
nums = list(range(1, 115)) if args == ['all'] else [int(a) for a in args]
rom = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX']
out = {}
for n in nums:
    blocs = []
    for i, b in enumerate(bridge[f's{n}'], 1):
        slug = b['url'].strip('/').split('/')[-1]
        blocs.append({'file': f'{slug}.pdf', 'label': f"Bloc {rom[i-1] if i <= len(rom) else i}", 'url': b['url']})
    out[f's{n}'] = {'texte': f's{n}-texte.pdf', 'etude': f's{n}-etude.pdf', 'blocs': blocs}
yaml.dump(out, open('_data/downloads.yml', 'w'), allow_unicode=True, sort_keys=False, default_flow_style=False)
print(len(out), 'sourates')
