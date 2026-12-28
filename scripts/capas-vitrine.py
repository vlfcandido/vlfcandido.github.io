"""Gera as capas de /trabalhos/ e da home em public/trabalhos/img/vitrine/ (28/12/2026).

Uso: ``python scripts/capas-vitrine.py``. Parte das imagens que já estão em public/. Cada trabalho sai em duas
larguras: ``<slug>.webp`` (a cheia) e ``<slug>-p.webp`` (celular). Vídeo usa o quadro de verdade do poster, e não a
capa bege antiga. Vídeo em pé sai em 720 x 1280 e ocupa duas linhas da grade.
"""
from pathlib import Path

from PIL import Image

IMG = Path("public/trabalhos/img")
VIDEO = Path("public/trabalhos/criativo")
SAIDA = IMG / "vitrine"
# Fontes melhores do que img/<slug>.jpg.
TROCAS = {
    "imob-global": IMG / "capa/imob.webp", "limey-atacado": IMG / "capa/limey.webp",
    "documentario-rio-saara": VIDEO / "documentario-rio-saara/poster.jpg", "tutorial-petshop": VIDEO / "tutorial-petshop/poster.jpg",
    "quadro-da-praca": VIDEO / "quadro-da-praca/poster.jpg", "viveras-residencia": VIDEO / "viveras-residencia/poster.jpg",
    "seu-buscador": IMG / "seu-buscador-quadro.jpg",
    "viveras-life": IMG / "capa/cat-ux.webp",
}
EM_PE = ("anuncio-app-lembrina", "reel-sainte-chapelle", "chips-croqui", "suporte-grudo", "tm-engenharia",
         "assinatura-padaria", "reels-pilates", "anuncio-temagente")
# Capas em que o corte 16:10 comeria o desenho: entram inteiras, com a cor da borda em volta.
INTEIRAS = ("marca-segunda-bola",)


def encaixar(im: Image.Image, largura: int, altura: int, inteira: bool) -> Image.Image:
    """Leva a imagem ao tamanho pedido, cortando a partir do topo ou completando com a cor do canto."""
    if inteira:
        r = min(largura / im.width, altura / im.height)
        menor = im.resize((round(im.width * r), round(im.height * r)), Image.Resampling.LANCZOS)
        fundo = Image.new("RGB", (largura, altura), im.getpixel((2, 2)))
        fundo.paste(menor, ((largura - menor.width) // 2, (altura - menor.height) // 2))
        return fundo
    r = max(largura / im.width, altura / im.height)
    maior = im.resize((max(largura, round(im.width * r)), max(altura, round(im.height * r))), Image.Resampling.LANCZOS)
    x = (maior.width - largura) // 2
    return maior.crop((x, 0, x + largura, altura))


def main() -> None:
    """Grava todas as capas."""
    SAIDA.mkdir(exist_ok=True)
    slugs = {p.stem for p in IMG.glob("*.jpg") if not p.stem.endswith(("-detalhe", "-quadro"))} | set(TROCAS) | set(EM_PE)
    for slug in sorted(slugs):
        em_pe = slug in EM_PE
        fonte = VIDEO / slug / "poster.jpg" if em_pe else TROCAS.get(slug, IMG / f"{slug}.jpg")
        im = Image.open(fonte).convert("RGB")
        tamanhos = ((720, 1280, ""), (450, 800, "-p")) if em_pe else ((1000, 625, ""), (560, 350, "-p"))
        for largura, altura, sufixo in tamanhos:
            encaixar(im, largura, altura, slug in INTEIRAS).save(SAIDA / f"{slug}{sufixo}.webp", quality=80, method=6)
    print(len(slugs), "capas em", SAIDA)


if __name__ == "__main__":
    main()
