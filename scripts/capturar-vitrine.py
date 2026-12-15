"""Imagens da vitrine da capa (15/12/2026): os trabalhos e os protótipos escolhidos a dedo, em tela grande.

Pedido do dono: "veja por tela se os projetos da primeira página tão bonitos, se dá pra trocar por outros mais
chamativos". Antes o protótipo aparecia num celular pequeno no meio de um quadro vazio; agora a própria tela ocupa o
cartão. Saída em public/trabalhos/img/capa/<slug>.webp, 960 x 600.

Uso: ~/.local/share/patrimonio/pwenv/bin/python -I scripts/capturar-vitrine.py [slug ...]
"""
from __future__ import annotations

import base64
import subprocess
import sys
import tempfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DESTINO = RAIZ / "public/trabalhos/img/capa"
SITE = "https://vlfcandido.github.io/trabalhos"
PROTOTIPOS = "https://prototipos.vlfcandido.workers.dev"
IMOB = "https://imob-global-prototipo.pages.dev/"
LIMEY = "https://limeyatacado.com/"
NAVEGADOR = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36"
)

# Faixa de exemplo, marca d'água, aviso de cookies e botões flutuantes não são do trabalho: saem do print.
ESCONDER = (
    ".byline,.wm,.dev,.proto,#mais,.faixa-previa,.vv-cookie,.fala-fixa,.flutuante,.vc-faixa,.prova-ex,"
    "[class*='cookie' i],[id*='cookie' i],[class*='consent' i]{display:none!important}"
    "html{scrollbar-gutter:auto!important}::-webkit-scrollbar{display:none!important}"
)

#: Protótipos que saem do topo da própria página, em 1280 x 800.
PAGINAS = {
    "pet-shop-whatsapp-ia-exemplo": f"{SITE}/pet-shop-whatsapp-ia-exemplo/",
    "atletica-associados-exemplo": f"{SITE}/atletica-associados-exemplo/",
    "app-videos-ia-exemplo": f"{SITE}/app-videos-ia-exemplo/",
    "app-motorista-exemplo": f"{SITE}/app-motorista-exemplo/",
    "landing-nutricionista-exemplo": f"{PROTOTIPOS}/nutricionista/?_i=1",
    "portal-veiculos-exemplo": f"{SITE}/portal-veiculos-exemplo/",
}

#: Imagens que já estão no repositório e só mudam de tamanho: (origem, recorte vertical de 0 a 1).
PRONTAS = {
    "documentario": ("public/trabalhos/criativo/documentario-rio-saara/poster.jpg", 0.5),
    "vigia": ("public/trabalhos/img/vigia-na-ronda.jpg", 0.5),
}


def _gravar(png: Path, slug: str, corte: float = 0.0) -> None:
    """Recorta em 16:10, reduz para 960 x 600 e grava em WebP."""
    from PIL import Image

    imagem = Image.open(png).convert("RGB")
    largura, altura = imagem.size
    if largura / altura > 1.6:
        nova = int(altura * 1.6)
        imagem = imagem.crop(((largura - nova) // 2, 0, (largura - nova) // 2 + nova, altura))
    else:
        nova = int(largura / 1.6)
        topo = int((altura - nova) * corte)
        imagem = imagem.crop((0, topo, largura, topo + nova))
    with tempfile.TemporaryDirectory() as tmp:
        saida = Path(tmp) / "i.png"
        imagem.resize((960, 600), Image.Resampling.LANCZOS).save(saida)
        destino = DESTINO / f"{slug}.webp"
        subprocess.run(["cwebp", "-quiet", "-q", "80", str(saida), "-o", str(destino)], check=True)
    print(f"{slug}.webp ({destino.stat().st_size // 1024} KB)")


def _abrir(navegador, url: str, largura: int, altura: int, celular: bool = False):
    """Abre a página já sem faixa de exemplo, cookies e flutuantes."""
    contexto = navegador.new_context(
        viewport={"width": largura, "height": altura}, device_scale_factor=2, is_mobile=celular, has_touch=celular,
        locale="pt-BR", user_agent=None if celular else NAVEGADOR,
    )
    pagina = contexto.new_page()
    pagina.goto(url, wait_until="load", timeout=60000)
    pagina.add_style_tag(content=ESCONDER)
    pagina.wait_for_timeout(3500)
    return contexto, pagina


def _limey(navegador, tmp: Path) -> Path:
    """A grade de categorias da loja: dez fotos de moda numa tela só."""
    contexto, pagina = _abrir(navegador, LIMEY, 1280, 800)
    pagina.evaluate(
        """() => {
          for (const e of document.querySelectorAll('body *')) {
            const s = getComputedStyle(e), r = e.getBoundingClientRect()
            if (s.position === 'fixed' && (r.top > innerHeight * 0.4 || r.width < 120)) e.style.setProperty('display', 'none', 'important')
          }
          const t = [...document.querySelectorAll('h1,h2,h3')].find((h) => /^categorias$/i.test(h.textContent.trim()))
          scrollTo(0, t.getBoundingClientRect().top + scrollY - 130)
        }"""
    )
    pagina.wait_for_timeout(2500)
    saida = tmp / "limey.png"
    pagina.screenshot(path=str(saida))
    contexto.close()
    return saida


def _imob(navegador, tmp: Path) -> Path:
    """Três telas do aplicativo lado a lado, no azul da marca."""
    contexto, pagina = _abrir(navegador, IMOB, 390, 844, celular=True)
    telas = [pagina.screenshot()]
    pagina.get_by_text("Encontrar um imóvel").first.click()
    pagina.wait_for_timeout(2500)
    telas.append(pagina.screenshot())
    pagina.evaluate("scrollTo(0, 420)")
    pagina.wait_for_timeout(1500)
    telas.append(pagina.screenshot())
    contexto.close()
    uris = ["data:image/png;base64," + base64.b64encode(t).decode() for t in telas]
    ordem = [(uris[1], "left:70px;top:120px"), (uris[2], "right:70px;top:120px"), (uris[0], "left:330px;top:42px")]
    aparelhos = "".join(f'<div style="{pos}"><img src="{uri}"></div>' for uri, pos in ordem)
    quadro = navegador.new_page(viewport={"width": 960, "height": 600}, device_scale_factor=2)
    quadro.set_content(
        "<style>body{margin:0;width:960px;height:600px;overflow:hidden;position:relative;"
        "background:radial-gradient(70% 90% at 50% 30%,#17345f,#071226)}"
        "div{position:absolute;width:300px;height:650px;box-sizing:border-box;padding:8px;border-radius:40px;background:#05080f;"
        "box-shadow:0 0 0 1px #40577c,0 30px 60px -20px #000}img{width:100%;border-radius:32px;display:block}</style>" + aparelhos
    )
    quadro.wait_for_timeout(400)
    saida = tmp / "imob.png"
    quadro.screenshot(path=str(saida))
    quadro.close()
    return saida


def main(pedidos: list[str]) -> None:
    """Gera as imagens pedidas (ou todas)."""
    from playwright.sync_api import sync_playwright

    quer = lambda slug: not pedidos or slug in pedidos  # noqa: E731
    with sync_playwright() as p, tempfile.TemporaryDirectory() as pasta:
        tmp = Path(pasta)
        navegador = p.chromium.launch()
        if quer("limey"):
            _gravar(_limey(navegador, tmp), "limey")
        if quer("imob"):
            _gravar(_imob(navegador, tmp), "imob")
        for slug, url in PAGINAS.items():
            if not quer(slug):
                continue
            contexto, pagina = _abrir(navegador, url, 1280, 800)
            saida = tmp / f"{slug}.png"
            # Botão flutuante e barra de aviso: o que é fixo na metade de baixo da tela sai.
            pagina.evaluate(
                "() => { for (const e of document.querySelectorAll('body *')) if (getComputedStyle(e).position === 'fixed'"
                " && e.getBoundingClientRect().top > innerHeight * 0.4) e.style.setProperty('display', 'none', 'important') }"
            )
            pagina.screenshot(path=str(saida))
            contexto.close()
            _gravar(saida, slug)
        navegador.close()
    for slug, (origem, corte) in PRONTAS.items():
        if quer(slug):
            _gravar(RAIZ / origem, slug, corte)


if __name__ == "__main__":
    main(sys.argv[1:])
