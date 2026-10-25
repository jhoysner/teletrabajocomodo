"""Genera las imágenes verticales (1000 x 1500) de Pinterest a partir de scripts/pins.json.

Uso: con `public/` servido en http://localhost:4174, ejecutar
    python3 scripts/make_pins.py
Las imágenes se guardan en public/pins/<slug>-a.jpg y <slug>-b.jpg.
"""
import asyncio
import io
import json
import sys
from html import escape
from pathlib import Path

from PIL import Image
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
BASE = 'http://localhost:4174'
OUT = ROOT / 'public' / 'pins'

CSS = """
@font-face { font-family: 'Archivo'; src: url('/fonts/archivo.woff2') format('woff2-variations'); font-weight: 100 900; font-stretch: 62% 125%; }
* { box-sizing: border-box; margin: 0; }
body { width: 1000px; height: 1500px; font-family: 'Archivo', Arial, sans-serif; color: #18283A; overflow: hidden; }
.pin { width: 1000px; height: 1500px; display: flex; flex-direction: column; background: #EEF2F4; }
.top { padding: 80px 72px 56px; }
.kicker { display: inline-block; font-weight: 700; font-size: 34px; letter-spacing: 0.01em; padding: 8px 18px; border-radius: 6px; }
h1 { font-weight: 800; font-stretch: 72%; font-size: 104px; line-height: 0.98; letter-spacing: -0.01em; margin-top: 30px; }
.art { flex: 1; display: grid; place-items: center; padding: 0 40px; }
.art img { width: 920px; max-height: 640px; object-fit: contain; border-radius: 14px; background: #EEF2F4; }
.ruler { height: 46px; background: #F2C230 repeating-linear-gradient(90deg, transparent 0 24px, rgba(24,40,58,.55) 24px 26px) bottom / 100% 22px no-repeat; border-top: 3px solid #18283A; }
.foot { display: flex; align-items: center; justify-content: space-between; padding: 30px 72px 40px; background: #18283A; color: #fff; font-size: 36px; font-weight: 700; }
.foot .cta { color: #F2C230; }
.logo { display: flex; align-items: center; gap: 16px; }
/* Variante A: cabecera azul */
.a .top { background: #18283A; color: #fff; }
.a .kicker { background: #F2C230; color: #18283A; }
/* Variante B: cabecera amarilla con dato clave */
.b .top { background: #F2C230; }
.b .kicker { background: #18283A; color: #F2C230; }
.b h1 { font-size: 112px; }
"""

LOGO = '<svg width="44" height="44" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#F2C230"/><path d="M6 22h20" stroke="#18283A" stroke-width="2.5" stroke-linecap="round"/><path d="M9 22v-4M13 22v-6M17 22v-4M21 22v-6M25 22v-4" stroke="#18283A" stroke-width="2" stroke-linecap="round"/><path d="M8 11h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>'


def html(variant: str, kicker: str, title: str, img: str) -> str:
    cta = 'Guía completa' if variant == 'a' else 'Ver la guía'
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head>
<body><div class="pin {variant}">
  <div class="top"><span class="kicker">{escape(kicker)}</span><h1>{escape(title)}</h1></div>
  <div class="art"><img src="{img}"></div>
  <div class="ruler"></div>
  <div class="foot"><span class="logo">{LOGO}teletrabajocomodo.com</span><span class="cta">{cta}</span></div>
</div></body></html>"""


async def main(only=None):
    data = json.loads((ROOT / 'scripts' / 'pins.json').read_text())
    OUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={'width': 1000, 'height': 1500})
        # Página en blanco con el mismo origen, para cargar fuentes e ilustraciones locales
        await page.route(BASE + '/__pin', lambda r: r.fulfill(body='<!doctype html><html></html>', content_type='text/html'))
        await page.goto(BASE + '/__pin')
        for item in data:
            if only and item['slug'] not in only:
                continue
            for v in ('a', 'b'):
                await page.set_content(html(v, item[v]['kicker'], item[v]['title'], BASE + item['img']), wait_until='networkidle')
                await page.evaluate('document.fonts.ready')
                # Ajusta el tamaño del título si ocupa demasiado
                await page.evaluate("""() => { const h = document.querySelector('h1'); let s = parseFloat(getComputedStyle(h).fontSize);
                  while (h.getBoundingClientRect().height > 430 && s > 60) { s -= 4; h.style.fontSize = s + 'px'; } }""")
                png = await page.screenshot(type='png')
                Image.open(io.BytesIO(png)).convert('RGB').save(OUT / f"{item['slug']}-{v}.jpg", 'JPEG', quality=86, optimize=True, progressive=True)
                print('ok', item['slug'], v)
        await browser.close()


if __name__ == '__main__':
    asyncio.run(main(sys.argv[1:] or None))
