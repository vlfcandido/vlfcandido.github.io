// A página da apresentação "Maré Fria" (marca inventada), em /trabalhos/arte/. O PowerPoint e as imagens saem de
// projetos-clientes/portfolio-exemplos/apresentacao-mare-fria/montar.py. Exemplo próprio: nunca apresentar como trabalho de cliente.
import type { PaginaMontada } from './paginas'

/** Endereço da página da apresentação, a partir da raiz do site. */
export const HREF_DA_APRESENTACAO = '/trabalhos/arte/apresentacao-mare-fria/'

/** O que cada slide diz, na ordem. Vira o texto alternativo da imagem. */
const SLIDES = [
  'Capa: Maré Fria, com o mar cheio e peixes',
  'De cada 10 quilos que sobem no barco, 3 perdem preço no caminho',
  'O dia do pescador em quatro paradas sobre a linha da maré: 4h, 5h, 11h e 13h',
  'A caixa térmica com sensor na tampa, gelo em placa e código da viagem',
  'O aluguel custa menos de um terço da perda: R$ 38 contra R$ 126 por saída',
  'No teste, o peixe ficou abaixo de 5 graus a viagem inteira',
  'O plano: 30, 120 e 300 caixas, um porto de cada vez',
  'O pedido: R$ 180 mil, divididos em caixas, câmaras de gelo e equipe',
] as const

/**
 * Monta a página da apresentação.
 *
 * @returns o HTML inteiro da página.
 */
export function montarPaginaDaApresentacao(): string {
  const descricao = 'Apresentação para investidores em PowerPoint, com 8 slides editáveis: gráficos, formas e cores do tema. Exemplo com marca e números inventados, para baixar e abrir.'
  const url = `https://vlfcandido.github.io${HREF_DA_APRESENTACAO}`
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Maré Fria · apresentação em PowerPoint · Vinicius Candido</title>
<meta name="description" content="${descricao}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="Maré Fria, apresentação em PowerPoint">
<meta property="og:description" content="${descricao}">
<meta property="og:image" content="${url}poster.jpg">
<meta name="theme-color" content="#e6f1f3">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<style>
  :root { --tinta: #0b2730; --mar: #0e3b48; --gelo: #e6f1f3; --boia: #f0603a; --espuma: #9ccbd3; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--gelo); color: var(--tinta); font-family: Arial, Helvetica, sans-serif; font-size: 1.08rem; line-height: 1.55; }
  a { color: inherit; text-underline-offset: 5px; }
  a:focus-visible, .tira:focus-visible { outline: 3px solid var(--boia); outline-offset: 4px; }
  img { display: block; }
  h1, h2 { font-family: Georgia, serif; font-weight: 700; letter-spacing: -.015em; text-wrap: balance; }
  .topo { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 14px clamp(20px, 5vw, 64px); font-weight: 700; font-size: 1rem; }
  .topo a { display: inline-flex; align-items: center; min-height: 44px; }
  .abre { max-width: 1180px; margin: 0 auto; padding: clamp(28px, 6vw, 84px) clamp(20px, 5vw, 64px) clamp(36px, 5vw, 64px); display: grid; grid-template-columns: 1.15fr 1fr; gap: clamp(24px, 5vw, 72px); align-items: end; }
  h1 { font-size: clamp(2.6rem, 6vw, 5rem); line-height: .98; }
  .abre .nota { margin-top: 12px; font-size: .98rem; color: #3d5a64; }
  .botoes { margin-top: 24px; display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; }
  .btn { display: inline-flex; align-items: center; min-height: 52px; padding: 0 24px; border-radius: 6px; background: var(--mar); color: #fff; text-decoration: none; font-weight: 700; }
  /* Os oito slides lado a lado, sem espaço: a linha da maré passa de um para o outro. */
  .tira { overflow-x: auto; scrollbar-color: var(--boia) var(--mar); background: var(--mar); }
  .tira img { height: clamp(220px, 40vw, 506px); width: auto; max-width: none; }
  .dica { max-width: 1180px; margin: 0 auto; padding: 14px clamp(20px, 5vw, 64px) 0; font-size: .98rem; color: #3d5a64; }
  .todos { background: var(--mar); color: #fff; margin-top: clamp(56px, 9vw, 112px); padding: clamp(48px, 7vw, 92px) clamp(20px, 5vw, 64px); }
  .todos > div { max-width: 1180px; margin: 0 auto; }
  h2 { font-size: clamp(1.9rem, 4vw, 3.1rem); line-height: 1.05; }
  .linha { max-width: 60ch; margin-top: 14px; }
  .todos .linha { color: #d3e6ea; }
  .slides { list-style: none; margin-top: 34px; display: grid; grid-template-columns: 1fr 1fr; gap: clamp(12px, 2vw, 24px); }
  .slides img { width: 100%; height: auto; }
  .fim { max-width: 1180px; margin: 0 auto; padding: clamp(48px, 7vw, 92px) clamp(20px, 5vw, 64px); }
  .volta { display: inline-flex; align-items: center; min-height: 48px; margin-top: 16px; font-weight: 700; }
  @media (max-width: 760px) { .abre, .slides { grid-template-columns: 1fr; } }
</style>
</head>
<body>
<!-- Página montada por src/trabalhos/apresentacao.ts (npm run trabalhos). -->
<header class="topo">
  <a href="/trabalhos/arte/">← Arte e design</a>
  <span>exemplo</span>
</header>
<main>
  <div class="abre">
    <h1>Oito slides, uma maré só</h1>
    <div>
      <p>Apresentação para investidores de uma empresa que aluga caixa com gelo a pescadores. O mar desce no problema e sobe no pedido, sem quebrar de um slide para o outro.</p>
      <p class="nota">Maré Fria é uma marca inventada, e os números também. Fiz para mostrar como trabalho, e não para um cliente.</p>
      <p class="botoes"><a class="btn" href="mare-fria.pptx" download>Baixar o PowerPoint</a><a href="mare-fria.pdf">Ver em PDF</a></p>
    </div>
  </div>
  <div class="tira" tabindex="0" role="group" aria-label="Os oito slides lado a lado, role para o lado"><img src="tira.webp" width="7200" height="506" fetchpriority="high" alt="Os oito slides encostados um no outro, com a linha da maré passando de um para o outro"></div>
  <p class="dica">Role para o lado e siga a linha da maré.</p>
  <section class="todos">
    <div>
      <h2>Tudo editável, sem imagem colada</h2>
      <p class="linha">Os gráficos abrem a planilha, os desenhos são formas do PowerPoint e as cores vêm do tema. Trocar a marca é trocar o tema. Cada slide leva uma nota com o que falar.</p>
      <ul class="slides">
${SLIDES.map((s, i) => `        <li><img src="slide-${i + 1}.webp" width="1400" height="788" loading="lazy" decoding="async" alt="${s}"></li>`).join('\n')}
      </ul>
    </div>
  </section>
  <section class="fim">
    <h2>Com a sua história</h2>
    <p class="linha">Você manda o texto, os números ou um áudio contando a ideia. Eu organizo a ordem, corto o que sobra e devolvo o arquivo para você editar.</p>
    <a class="volta" href="/trabalhos/arte/">Ver Arte e design</a>
  </section>
</main>
</body>
</html>
`
}

/**
 * A página da apresentação, para o gerador gravar junto com as outras.
 *
 * @returns o caminho e o HTML.
 */
export function montarPaginasDaApresentacao(): PaginaMontada[] {
  return [{ arquivo: `public${HREF_DA_APRESENTACAO}index.html`, html: montarPaginaDaApresentacao() }]
}
