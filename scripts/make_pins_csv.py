"""Crea el CSV de subida masiva de Pinterest (scripts/pinterest-pines.csv).

Reparte los pines en el tiempo: 2 al día (8:00 y 19:00 hora de España),
primero la versión A de todas las guías y luego la B.
Uso: python3 scripts/make_pins_csv.py 2026-10-25
"""
import csv
import json
import sys
from datetime import datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://teletrabajocomodo.com'
data = json.loads((ROOT / 'scripts' / 'pins.json').read_text())
start = datetime.strptime(sys.argv[1] if len(sys.argv) > 1 else '2026-10-25', '%Y-%m-%d')
# Hora de España en invierno (CET) = UTC+1 -> 8:00 y 19:00 son 07:00 y 18:00 UTC
slots = [timedelta(hours=7), timedelta(hours=18)]
keywords = {
    'Escritorios elevables': 'escritorio elevable, escritorio de pie, standing desk, oficina en casa',
    'Sillas ergonómicas': 'silla ergonómica, silla de oficina, teletrabajo, oficina en casa',
    'Ergonomía y postura': 'ergonomía, postura correcta, teletrabajo, dolor de espalda',
    'Oficina en casa': 'oficina en casa, home office, teletrabajo, ideas escritorio',
}
rows = []
order = [(d, 'a') for d in data] + [(d, 'b') for d in data]
for i, (d, v) in enumerate(order):
    when = start + timedelta(days=i // 2) + slots[i % 2]
    title = d[v]['title'] if v == 'b' else d['a']['title']
    rows.append({
        'Title': title[:100],
        'Media URL': f"{SITE}/pins/{d['slug']}-{v}.jpg",
        'Pinterest board': d['board'],
        'Thumbnail': '',
        'Description': d['desc'][:500],
        'Link': f"{SITE}/{d['slug']}",
        'Publish date': when.strftime('%Y-%m-%dT%H:%M:%S'),
        'Keywords': keywords[d['board']],
    })
out = ROOT / 'scripts' / 'pinterest-pines.csv'
with out.open('w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    w.writeheader()
    w.writerows(rows)
print(out, len(rows), rows[0]['Publish date'], '->', rows[-1]['Publish date'])
