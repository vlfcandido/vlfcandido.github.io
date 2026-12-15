"""Miniaturas dos cartões de /trabalhos/ (07/12/2026): o trabalho dentro de um aparelho desenhado.

Pedido do dono ("tem como melhorar todas as prévias do site"): a miniatura era o print da página inteira no
desktop, encolhida a ~215 px, com texto ilegível, corte na direita e um enquadramento diferente em cada cartão.
Agora toda miniatura sai daqui, com o mesmo tratamento da abertura da home:

- site, loja, sistema e protótipo: print do topo em 390 px (celular) dentro de um celular desenhado, que sobe do pé
  do quadro; o título da primeira dobra fica legível no tamanho do cartão;
- vídeo: o poster dentro de um player (16:9) ou de um celular (9:16), com o botão de play.

O fundo é transparente: quem pinta é o `--raso` do cartão, então a mesma imagem serve no tema claro e no escuro.
O bloco de sol de canto reto atrás do aparelho é a assinatura do site. O que importa fica nos 40% do meio, porque o
cartão recorta pelo centro (112 px de largura no celular, 216 px no PC).

As capas de 1000 x 625 (`public/trabalhos/img/<slug>.jpg`) não mudam: a home e a galeria usam elas dentro de uma
moldura de navegador própria.

Cada slug sai em dois formatos: `<slug>.webp` (480 x 300, porta e cartão no PC) e `<slug>-alto.webp` (112 x 260 em
2x, cartão no celular, onde a coluna da imagem é estreita e alta; o aparelho ocupa a coluna inteira e sangra pelo pé,
sem sobrar espaço em cima quando o texto do cartão é longo).

Uso (precisa do Playwright e do Pillow do pwenv, e do cwebp):
    ~/.local/share/patrimonio/pwenv/bin/python -I scripts/compor-miniaturas.py [slug ...]
Sem slug, refaz todas. Trabalho novo: uma linha em ALVOS e o comando com o slug dele.
"""
from __future__ import annotations

import base64
import os
import subprocess
import sys
import tempfile
from dataclasses import dataclass
from io import BytesIO
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DESTINO = RAIZ / "public/trabalhos/img/mini"
# PORTFOLIO_SITE troca a origem quando a página ainda não foi publicada (ex.: http://127.0.0.1:5288 servindo public/).
SITE = os.environ.get("PORTFOLIO_SITE", "https://vlfcandido.github.io")

# Tudo o que é do portfólio e não do trabalho: faixa de protótipo e de prévia, marca d'água, barra "Ver como",
# botão flutuante do WhatsApp e aviso de cookies.
ESCONDER = (
    ".byline,.wm,.dev,.fita,.proto,[data-marca-prototipo],#mais,.faixa-previa,.vv-cookie,.fala-fixa,.flutuante,.vc-faixa,.prova-ex,"
    "[class*='cookie' i],[id*='cookie' i],[class*='consent' i]{display:none!important}"
)
# O que fica fixo na metade de baixo da tela é botão flutuante ou barra de aviso: sai do print.
ESCONDER_FIXOS = """() => {
  for (const e of document.querySelectorAll('body *')) {
    const s = getComputedStyle(e)
    if (s.position !== 'fixed' && s.position !== 'sticky') continue
    if (e.getBoundingClientRect().top > innerHeight * 0.4) e.style.setProperty('display', 'none', 'important')
  }
}"""


# Telefone, e-mail e endereço não aparecem no print: o menor elemento com um deles fica invisível (o lugar continua).
APAGAR_CONTATO = r"""() => {
  const contato = /\(?\b\d{2}\)?\s?9?\d{4}[-\s]?\d{4}\b|\+\d{2}\s?\d|[\w.-]+@[\w-]+\.\w|\b(Rua|Av\.|Avenida|Alameda|Via|Viale|Piazza|Largo)\s+[A-ZÀ-Ú]/
  for (const e of document.querySelectorAll('body *')) {
    if (['SCRIPT', 'STYLE'].includes(e.tagName) || !contato.test(e.textContent || '')) continue
    if ([...e.children].some((c) => contato.test(c.textContent || ''))) continue
    e.style.setProperty('visibility', 'hidden', 'important')
  }
}"""


@dataclass(frozen=True)
class Alvo:
    """Uma miniatura: de onde vem a imagem e em que aparelho ela entra."""

    slug: str
    #: URL da página (print do topo em 390 px) ou caminho de imagem a partir da raiz do repositório.
    fonte: str
    #: `celular` (print ou poster em pé) ou `player` (poster deitado, 16:9).
    formato: str = "celular"
    #: CSS a mais para esconder o que não pode aparecer (telefone, e-mail, endereço).
    esconder: str = ""
    #: Vídeo: desenha o botão de play.
    video: bool = False
    #: Desce a página antes do print, em px, quando o topo é só cabeçalho.
    rolar: int = 0


def _pagina(href: str) -> str:
    """Endereço publicado de uma página do próprio site."""
    return f"{SITE}{href}"


def _poster(slug: str) -> str:
    """Poster do vídeo de uma peça de /trabalhos/criativo/."""
    return f"public/trabalhos/criativo/{slug}/poster.jpg"


ALVOS: tuple[Alvo, ...] = (
    # Atendimento com IA
    Alvo("seu-buscador", _poster("seu-buscador"), "player", video=True),
    Alvo("pet-shop-whatsapp-ia-exemplo", _pagina("/trabalhos/pet-shop-whatsapp-ia-exemplo/")),
    Alvo("tutorial-petshop", _poster("tutorial-petshop"), "player", video=True),
    Alvo("anuncio-temagente", _poster("anuncio-temagente"), video=True),
    # Loja e catálogo
    Alvo("limey-atacado", "https://limeyatacado.com/"),
    Alvo("loja-woocommerce-exemplo", _pagina("/trabalhos/loja-woocommerce-exemplo/")),
    Alvo("catalogo-whatsapp-exemplo", _pagina("/trabalhos/catalogo-whatsapp-exemplo/")),
    Alvo("consignacao-veiculos-exemplo", _pagina("/trabalhos/consignacao-veiculos-exemplo/")),
    # Sistema e painel
    Alvo("atletica-associados-exemplo", _pagina("/trabalhos/atletica-associados-exemplo/")),
    Alvo("consultorio-exemplo", _pagina("/trabalhos/consultorio-exemplo/")),
    Alvo("escritorio-arquitetura-exemplo", _pagina("/trabalhos/escritorio-arquitetura-exemplo/")),
    Alvo("sistema-gestao-exemplo", _pagina("/trabalhos/sistema-gestao-exemplo/")),
    # Site e página
    Alvo("ana-penteado", "https://anapenteado-site.vlfcandido.workers.dev/"),
    # A faixa de endereço e telefone, logo abaixo do topo, sai inteira.
    Alvo("rocha-fernandes", "https://gruporochafernandes.adv.br/", esconder=".faixa{display:none!important}"),
    Alvo("viveras-life-site", "https://viveras-previa.vlfcandido.workers.dev/"),
    Alvo("stylehome-impianti", "https://stylehome-previa.vlfcandido.workers.dev/"),
    Alvo("landing-nutricionista-exemplo", "https://prototipos.vlfcandido.workers.dev/nutricionista/?_i=1"),
    Alvo("plataforma-psicologia-exemplo", "https://prototipos.vlfcandido.workers.dev/psicologia/?_i=1"),
    Alvo("site-contabilidade-exemplo", _pagina("/trabalhos/site-contabilidade-exemplo/")),
    Alvo("liga-varzea", _pagina("/trabalhos/liga-varzea/")),
    Alvo("plataforma-astrologia-exemplo", _pagina("/trabalhos/plataforma-astrologia-exemplo/")),
    # 09/12/2026: protótipos de 08/12 que entraram no portfólio, já sem a marca dada pelo cliente.
    Alvo("crm-imobiliaria-exemplo", _pagina("/trabalhos/crm-imobiliaria-exemplo/")),
    Alvo("app-motorista-exemplo", _pagina("/trabalhos/app-motorista-exemplo/")),
    Alvo("app-condominio-exemplo", _pagina("/trabalhos/app-condominio-exemplo/")),
    Alvo("app-videos-ia-exemplo", _pagina("/trabalhos/app-videos-ia-exemplo/")),
    Alvo("portal-veiculos-exemplo", _pagina("/trabalhos/portal-veiculos-exemplo/")),
    Alvo("landing-advocacia-exemplo", _pagina("/trabalhos/landing-advocacia-exemplo/")),
    Alvo("app-arquivos-exemplo", _pagina("/trabalhos/app-arquivos-exemplo/")),
    Alvo("loja-cosmeticos-exemplo", _pagina("/trabalhos/loja-cosmeticos-exemplo/")),
    # 15/12/2026: protótipos de marca inventada.
    Alvo("landing-pintura-exemplo", _pagina("/trabalhos/landing-pintura-exemplo/")),
    Alvo("site-neurologista-exemplo", _pagina("/trabalhos/site-neurologista-exemplo/")),
    Alvo("site-consultoria-imagem-exemplo", _pagina("/trabalhos/site-consultoria-imagem-exemplo/")),
    Alvo("loja-moda-exemplo", _pagina("/trabalhos/loja-moda-exemplo/")),
    Alvo("cardapio-digital-exemplo", _pagina("/trabalhos/cardapio-digital-exemplo/")),
    Alvo("sistema-fretes-exemplo", _pagina("/trabalhos/sistema-fretes-exemplo/")),
    Alvo("sistema-ingressos-exemplo", _pagina("/trabalhos/sistema-ingressos-exemplo/")),
    Alvo("plataforma-nautica-exemplo", _pagina("/trabalhos/plataforma-nautica-exemplo/")),
    Alvo("plataforma-ead-exemplo", _pagina("/trabalhos/plataforma-ead-exemplo/")),
    Alvo("portal-imobiliario-exemplo", _pagina("/trabalhos/portal-imobiliario-exemplo/")),
    Alvo("jogos-sessao-exemplo", _pagina("/trabalhos/jogos-sessao-exemplo/")),
    # UI/UX. O Acervo sai da capa, que já tem a tarja nos nomes dos familiares (docs/categorias.md).
    Alvo("imob-global", "https://imob-global-prototipo.pages.dev/"),
    Alvo("viveras-life", _poster("viveras-life"), "player", video=True),
    Alvo("acervo-da-familia", "public/trabalhos/img/acervo-da-familia.jpg", "player", video=True),
    # Vídeo e arte (as três da porta e as que entram nas categorias)
    Alvo("reel-sainte-chapelle", _poster("reel-sainte-chapelle"), video=True),
    Alvo("casa-norte", _poster("casa-norte"), "player", video=True),
    Alvo("assinatura-padaria", _poster("assinatura-padaria"), video=True),
    Alvo("reels-pilates", _poster("reels-pilates"), video=True),
    Alvo("anuncio-app-lembrina", _poster("anuncio-app-lembrina"), video=True),
    Alvo("documentario-rio-saara", _poster("documentario-rio-saara"), "player", video=True),
)

# Quadro de 480 x 300 (o tamanho da miniatura), desenhado em 2x. Medidas pensadas para o recorte do cartão:
# o aparelho ocupa o meio (de 144 a 336 px), que é o que aparece no cartão estreito do celular.
MOLDE = """<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;background:transparent}
body{position:relative;width:480px;height:300px;overflow:hidden;font-family:Inter,system-ui,sans-serif}
.sol{position:absolute;background:#13b5a8}
.aparelho{position:absolute;box-sizing:border-box;background:#17150f;
  box-shadow:inset 0 0 0 1px #3a362d,0 0 0 1px rgba(247,244,238,.10),0 18px 30px -12px rgba(0,0,0,.55)}
.tela{position:relative;width:100%;height:100%;overflow:hidden}
.tela img{display:block;width:100%}
.celular{left:144px;top:22px;width:192px;height:420px;padding:6px;border-radius:32px}
.celular .tela{border-radius:26px;background:var(--topo)}
.status{position:relative;display:flex;align-items:center;justify-content:space-between;height:20px;
  padding:0 15px 0 19px;background:var(--topo);color:var(--letra);font-weight:600;font-size:8px}
.ilha{position:absolute;left:50%;top:5px;width:48px;height:12px;margin-left:-24px;border-radius:99px;background:#000}
.sinais{display:inline-flex;align-items:flex-end;gap:1px;height:6px}
.sinais i{display:block;width:2px;background:currentColor;border-radius:1px}
.sinais i:nth-child(1){height:3px}.sinais i:nth-child(2){height:4.5px}.sinais i:nth-child(3){height:6px}
.player{left:96px;top:66px;width:288px;height:168px;padding:5px;border-radius:12px}
.player .tela{border-radius:8px;background:#000}
.player .tela img{height:100%;object-fit:cover}
.play{position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;
  background:#13b5a8;box-shadow:0 4px 12px rgba(0,0,0,.35)}
.play::after{content:"";position:absolute;left:13px;top:10px;border-style:solid;border-width:7px 0 7px 11px;
  border-color:transparent transparent transparent #17150f}
</style><body>{corpo}</body>"""


# Quadro alto do cartão no celular: 112 x 260, o aparelho na largura da coluna, preso no topo e sangrando pelo pé.
MOLDE_ALTO = """<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;background:transparent}
body{position:relative;width:112px;height:260px;overflow:hidden;font-family:Inter,system-ui,sans-serif}
.sol{position:absolute;left:0;top:44px;width:56px;bottom:0;background:#13b5a8}
.aparelho{position:absolute;left:9px;top:10px;width:96px;height:320px;box-sizing:border-box;padding:4px;border-radius:18px;
  background:#17150f;box-shadow:inset 0 0 0 1px #3a362d,0 0 0 1px rgba(247,244,238,.10),0 10px 18px -8px rgba(0,0,0,.55)}
.tela{position:relative;width:100%;height:100%;overflow:hidden;border-radius:14px;background:var(--topo)}
.tela img{display:block;width:100%}
.status{position:relative;display:flex;align-items:center;justify-content:space-between;height:12px;padding:0 8px 0 10px;
  background:var(--topo);color:var(--letra);font-weight:600;font-size:4.5px}
.ilha{position:absolute;left:50%;top:3px;width:26px;height:7px;margin-left:-13px;border-radius:99px;background:#000}
.deitado{margin-top:26px}
.play{position:absolute;left:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#13b5a8;
  box-shadow:0 2px 6px rgba(0,0,0,.35)}
.play::after{content:"";position:absolute;left:7.5px;top:5.5px;border-style:solid;border-width:4.5px 0 4.5px 7px;
  border-color:transparent transparent transparent #17150f}
</style><body>{corpo}</body>"""


def _corpo_alto(alvo: Alvo, png: bytes) -> str:
    """HTML do quadro alto: o aparelho na largura da coluna do cartão no celular, sobre o bloco de sol."""
    topo, letra = ("#000", "#f7f4ee") if alvo.video else _cor_do_topo(png)
    deitado = alvo.formato == "player"
    imagem = f'<img src="{_data_uri(png)}" alt=""{' class="deitado"' if deitado else ""}>'
    # O play fica no meio do vídeo: no poster deitado, logo abaixo da barra; no em pé, na altura que aparece.
    play = f'<span class="play" style="top:{12 + 26 + 25 if deitado else 120}px"></span>' if alvo.video else ""
    status = '<div class="status"><span>9:41</span><span class="ilha"></span><span></span></div>'
    return (
        f'<div class="sol"></div><div class="aparelho" style="--topo:{topo};--letra:{letra}">'
        f'<div class="tela">{status}{imagem}{play}</div></div>'
    )


def _data_uri(png: bytes) -> str:
    """Imagem embutida no HTML do molde."""
    return "data:image/png;base64," + base64.b64encode(png).decode()


def _cor_do_topo(png: bytes) -> tuple[str, str]:
    """Cor da primeira linha do print (pinta a barra de status) e a cor de letra que contrasta com ela."""
    from PIL import Image

    imagem = Image.open(BytesIO(png)).convert("RGB")
    r, g, b = imagem.getpixel((imagem.width // 2, 1))
    luz = 0.2126 * r + 0.7152 * g + 0.0722 * b
    return f"rgb({r},{g},{b})", ("#17150f" if luz > 150 else "#f7f4ee")


def _png(caminho: Path) -> bytes:
    """Lê uma imagem do repositório e devolve em PNG."""
    from PIL import Image

    saida = BytesIO()
    Image.open(caminho).convert("RGB").save(saida, "PNG")
    return saida.getvalue()


def _print_celular(navegador, alvo: Alvo) -> bytes:
    """Print do topo da página em 390 x 844, 2x, sem o que é do portfólio."""
    contexto = navegador.new_context(
        viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True
    )
    pagina = contexto.new_page()
    try:
        pagina.goto(alvo.fonte, wait_until="networkidle", timeout=60000)
        pagina.add_style_tag(content=ESCONDER + alvo.esconder)
        pagina.evaluate(ESCONDER_FIXOS)
        pagina.evaluate(APAGAR_CONTATO)
        if alvo.rolar:
            pagina.evaluate(f"window.scrollTo(0, {alvo.rolar})")
        pagina.wait_for_timeout(2200)
        return pagina.screenshot()
    finally:
        contexto.close()


def _corpo(alvo: Alvo, png: bytes) -> str:
    """HTML do quadro: o bloco de sol e o aparelho com a imagem."""
    imagem = f'<img src="{_data_uri(png)}" alt="">'
    play = '<span class="play"></span>' if alvo.video else ""
    if alvo.formato == "player":
        sol = '<div class="sol" style="left:76px;top:96px;width:250px;height:166px"></div>'
        return f'{sol}<div class="aparelho player"><div class="tela">{imagem}{play}</div></div>'
    topo, letra = ("#000", "#f7f4ee") if alvo.video else _cor_do_topo(png)
    sol = '<div class="sol" style="left:110px;top:70px;width:190px;bottom:0"></div>'
    status = (
        '<div class="status"><span>9:41</span><span class="ilha"></span>'
        '<span class="sinais"><i></i><i></i><i></i></span></div>'
    )
    classe = "celular video" if alvo.video else "celular"
    return (
        f'{sol}<div class="aparelho {classe}" style="--topo:{topo};--letra:{letra}">'
        f'<div class="tela">{status}{imagem}{play}</div></div>'
    )


def compor(alvos: list[Alvo]) -> None:
    """Gera a miniatura de cada alvo em public/trabalhos/img/mini/<slug>.webp (480 x 300, fundo transparente)."""
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
        navegador = p.chromium.launch()
        quadro = navegador.new_page(viewport={"width": 480, "height": 300}, device_scale_factor=2)
        quadro_alto = navegador.new_page(viewport={"width": 112, "height": 260}, device_scale_factor=2)
        for alvo in alvos:
            try:
                if alvo.fonte.startswith("http"):
                    png = _print_celular(navegador, alvo)
                else:
                    png = _png(RAIZ / alvo.fonte)
            except Exception as erro:  # site fora do ar: segue para o próximo e avisa
                print(f"falhou {alvo.slug}: {erro}")
                continue
            quadro.set_content(MOLDE.replace("{corpo}", _corpo(alvo, png)))
            quadro.wait_for_timeout(150)
            bruto = Path(tmp) / f"{alvo.slug}.png"
            quadro.screenshot(path=str(bruto), omit_background=True)
            destino = DESTINO / f"{alvo.slug}.webp"
            subprocess.run(
                ["cwebp", "-quiet", "-resize", "480", "300", "-q", "80", "-alpha_q", "90", str(bruto), "-o", str(destino)],
                check=True,
            )
            quadro_alto.set_content(MOLDE_ALTO.replace("{corpo}", _corpo_alto(alvo, png)))
            quadro_alto.wait_for_timeout(150)
            bruto_alto = Path(tmp) / f"{alvo.slug}-alto.png"
            quadro_alto.screenshot(path=str(bruto_alto), omit_background=True)
            destino_alto = DESTINO / f"{alvo.slug}-alto.webp"
            subprocess.run(
                ["cwebp", "-quiet", "-q", "80", "-alpha_q", "90", str(bruto_alto), "-o", str(destino_alto)], check=True
            )
            print(f"{alvo.slug}.webp ({destino.stat().st_size // 1024} KB) e -alto ({destino_alto.stat().st_size // 1024} KB)")
        navegador.close()


def main(argv: list[str]) -> None:
    """Escolhe os alvos pelo slug (ou todos) e compõe."""
    pedidos = set(argv)
    desconhecidos = pedidos - {a.slug for a in ALVOS}
    if desconhecidos:
        raise SystemExit(f"slug fora de ALVOS: {', '.join(sorted(desconhecidos))}")
    compor([a for a in ALVOS if not pedidos or a.slug in pedidos])


if __name__ == "__main__":
    main(sys.argv[1:])
