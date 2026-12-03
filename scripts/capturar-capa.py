"""Capturas das telas da capa (03/12/2026): quatro trabalhos, 1600 px de largura, altura até 2.000 px.

A moldura da abertura e os cartões da faixa panorâmica precisam de imagem mais alta que o quadro; os prints
antigos do repo são 16:10 e ficariam moles em 2x.

Uso: uv run --with playwright python -I scripts/capturar-capa.py [base]
Padrão de base: http://127.0.0.1:4599
"""
from __future__ import annotations

import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

CHROME = str(
    Path.home()
    / "Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/"
    "Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"
)
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4599"
DESTINO = Path("public/trabalhos/img/capa")
LARGURA, TETO = 1600, 2000
ALVOS = [
    (f"{BASE}/trabalhos/pet-shop-whatsapp-ia-exemplo/", "pelo-solto.jpg"),
    ("https://limeyatacado.com/", "limey-atacado.jpg"),
    (f"{BASE}/trabalhos/criativo/match5/", "match5.jpg"),
    (f"{BASE}/trabalhos/criativo/acervo-da-familia/", "acervo-da-familia.jpg"),
]

DESTINO.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    navegador = p.chromium.launch(executable_path=CHROME)
    for url, nome in ALVOS:
        contexto = navegador.new_context(viewport={"width": LARGURA, "height": 1000})
        pagina = contexto.new_page()
        try:
            pagina.goto(url, wait_until="networkidle", timeout=45000)
        except Exception as erro:  # rede do cliente ou página lenta: segue para a próxima
            print(f"falhou {nome}: {erro}")
            contexto.close()
            continue
        pagina.wait_for_timeout(800)
        altura = min(pagina.evaluate("document.documentElement.scrollHeight"), TETO)
        pagina.screenshot(
            path=str(DESTINO / nome),
            clip={"x": 0, "y": 0, "width": LARGURA, "height": altura},
            type="jpeg",
            quality=78,
        )
        print(f"{nome}: {LARGURA}x{altura}")
        contexto.close()
    navegador.close()
