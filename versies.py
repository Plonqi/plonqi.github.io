#!/usr/bin/env python3
"""Zet achter elk eigen script en elke stijl in de pagina's een code van de inhoud (?v=...).

Browsers bewaren bestanden tien minuten. Zonder die code krijgt iemand na een wijziging
de nieuwe pagina met een oud script, en dan doet niets het meer.
Draai dit voor elke commit: python3 versies.py
"""
import hashlib, pathlib, re

basis = pathlib.Path(__file__).parent
for pagina in [*basis.glob('*.html'), *basis.glob('*/index.html')]:
    def code(m):
        naam = m[2]
        bestand = basis / naam[1:] if naam.startswith('/') else pagina.parent / naam
        return f'{m[1]}{naam}?v={hashlib.sha256(bestand.read_bytes()).hexdigest()[:8]}{m[3]}'
    oud = pagina.read_text()
    nieuw = re.sub(r'''((?:src|href)=["'])(?!https?:)([^"'?]+\.(?:js|css))(?:\?v=\w+)?(["'])''', code, oud)
    if nieuw != oud:
        pagina.write_text(nieuw)
        print('bijgewerkt:', pagina.relative_to(basis))
