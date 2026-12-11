// A página do planner "Casa em Obra" (marca inventada), em /trabalhos/arte/. O PDF e as imagens saem de
// projetos-clientes/portfolio-exemplos/planner-reforma/montar.py. Exemplo próprio: nunca apresentar como trabalho de cliente.
import type { PaginaMontada } from './paginas'

/** Endereço da página do planner, a partir da raiz do site. */
export const HREF_DO_PLANNER = '/trabalhos/arte/planner-casa-em-obra/'

/** As páginas do planner, na ordem, com o que cada uma resolve. */
const PAGINAS = [
  { id: 'combinados', nome: 'Combinados', linha: 'Cinco perguntas para a família responder antes de contratar.' },
  { id: 'dinheiro', nome: 'Dinheiro', linha: 'Orçado, pago e o que falta, com a primeira linha preenchida de exemplo.' },
  { id: 'medidas', nome: 'Medidas', linha: 'Malha em que cada quadrinho vale 25 cm, com a legenda do que desenhar.' },
  { id: 'ordem', nome: 'Ordem', linha: 'Doze serviços em doze semanas, para pintar à caneta.' },
  { id: 'gente', nome: 'Gente', linha: 'Uma ficha por profissional, com o pagamento amarrado ao serviço.' },
  { id: 'semana', nome: 'Semana', linha: 'Diário de cinco minutos, com lembrete da foto e da medida.' },
  { id: 'entrega', nome: 'Entrega', linha: 'A conferência de cada cômodo antes da última parcela.' },
] as const

/**
 * Monta a página do planner.
 *
 * @returns o HTML inteiro da página.
 */
export function montarPaginaDoPlanner(): string {
  const descricao = 'Planner de reforma em PDF, com 8 páginas para imprimir ou usar no tablet. Exemplo de diagramação com marca inventada: capa, tabelas, cronograma, fichas e abas que funcionam como links.'
  const url = `https://vlfcandido.github.io${HREF_DO_PLANNER}`
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Casa em Obra · planner de reforma em PDF · Vinicius Candido</title>
<meta name="description" content="${descricao}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="Casa em Obra, planner de reforma em PDF">
<meta property="og:description" content="${descricao}">
<meta property="og:image" content="${url}poster.jpg">
<meta name="theme-color" content="#f4b916">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;600&display=swap">
<style>
  :root { --tinta: #1d2a2f; --suave: #55625f; --parede: #dcdbd2; --trena: #f4b916; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: var(--parede); color: var(--tinta); font-family: "Barlow", system-ui, sans-serif; font-size: 1.1rem; line-height: 1.55; padding-left: 30px; }
  /* A trena da borda, igual à do planner: corre a página inteira. */
  body::before { content: ""; position: fixed; left: 0; top: 0; bottom: 0; width: 30px; z-index: 2; background:
    repeating-linear-gradient(180deg, var(--tinta) 0 2px, transparent 2px 80px) 0 0 / 22px 100% no-repeat,
    repeating-linear-gradient(180deg, var(--tinta) 0 1.5px, transparent 1.5px 8px) 0 0 / 9px 100% no-repeat, var(--trena); }
  a { color: inherit; }
  a:focus-visible { outline: 3px solid var(--tinta); outline-offset: 4px; }
  img { display: block; width: 100%; height: auto; }
  h1, h2, h3 { font-family: "Barlow Condensed", Impact, sans-serif; font-weight: 700; line-height: .98; text-wrap: balance; }
  .topo { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 14px clamp(18px, 4vw, 56px); font-weight: 600; font-size: 1rem; }
  .topo a { display: inline-flex; align-items: center; min-height: 44px; text-underline-offset: 5px; }
  main { max-width: 1180px; margin: 0 auto; padding: clamp(16px, 3vw, 40px) clamp(18px, 4vw, 56px) 80px; }
  .abre { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: clamp(28px, 6vw, 84px); align-items: center; }
  .folha { box-shadow: 0 1px 0 rgba(29,42,47,.2), 0 26px 50px -28px rgba(29,42,47,.65); }
  h1 { font-size: clamp(3rem, 7.4vw, 6.2rem); line-height: .88; }
  .abre p { margin-top: 20px; max-width: 46ch; }
  .abre .nota { color: var(--suave); font-size: 1rem; margin-top: 12px; }
  .btn { display: inline-flex; align-items: center; min-height: 54px; margin-top: 28px; padding: 0 26px; background: var(--tinta); color: #fff; text-decoration: none; font-weight: 600; }
  h2 { font-size: clamp(2.1rem, 4.6vw, 3.6rem); margin-top: clamp(64px, 10vw, 128px); }
  .linha { max-width: 60ch; margin-top: 12px; }
  .paginas { list-style: none; margin-top: 34px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(26px, 4vw, 48px) clamp(16px, 2.6vw, 32px); }
  .paginas h3 { font-size: 1.6rem; margin-top: 16px; }
  .paginas p { margin-top: 4px; color: var(--suave); font-size: 1rem; }
  /* Sete folhas: três em cima e quatro embaixo, sem folha sozinha. */
  @media (min-width: 761px) { .paginas { grid-template-columns: repeat(12, minmax(0, 1fr)); } .paginas li { grid-column: span 3; } .paginas li:nth-child(-n + 3) { grid-column: span 4; } }
  .volta { display: inline-flex; align-items: center; min-height: 48px; margin-top: 18px; font-weight: 600; text-underline-offset: 5px; }
  @media (max-width: 760px) {
    body { padding-left: 20px; } body::before { width: 20px; background-size: 15px 100%, 7px 100%, auto; }
    .abre { grid-template-columns: 1fr; } .abre > :first-child { order: 2; }
    .paginas { grid-template-columns: 1fr 1fr; } .paginas li:last-child:nth-child(odd) { grid-column: 1 / -1; }
  }
</style>
</head>
<body>
<!-- Página montada por src/trabalhos/planner.ts (npm run trabalhos). -->
<header class="topo">
  <a href="/trabalhos/arte/">← Arte e design</a>
  <span>exemplo</span>
</header>
<main>
  <div class="abre">
    <a class="folha" href="planner-casa-em-obra.pdf" aria-label="Abrir o PDF do planner"><img src="capa.webp" width="1000" height="1414" fetchpriority="high" alt="Capa do planner Casa em Obra: planta de um apartamento com anotações à caneta e uma trena na borda"></a>
    <div>
      <h1>A reforma no papel, antes da poeira</h1>
      <p>Um planner de obra de oito páginas, em A4. Serve para imprimir e escrever, ou para abrir no tablet: as abas da trena, na borda, levam direto a cada parte.</p>
      <p class="nota">Casa em Obra é uma marca inventada. Fiz o texto, o desenho e a diagramação para mostrar como trabalho, e não para um cliente.</p>
      <a class="btn" href="planner-casa-em-obra.pdf">Abrir o PDF de 8 páginas</a>
    </div>
  </div>
  <h2>Cada página resolve uma conversa da obra</h2>
  <p class="linha">A ordem é a da reforma: combinar, orçar, medir, marcar as semanas, contratar, acompanhar e conferir.</p>
  <ul class="paginas">
${PAGINAS.map((p) => `    <li><img class="folha" src="${p.id}.webp" width="1000" height="1414" loading="lazy" decoding="async" alt="Página ${p.nome} do planner"><div><h3>${p.nome}</h3><p>${p.linha}</p></div></li>`).join('\n')}
  </ul>
  <h2>Com o seu conteúdo</h2>
  <p class="linha">Vale para planner, e-book, apostila e catálogo. Você manda o texto como estiver. Eu organizo a leitura, desenho as páginas e entrego o PDF para impressão e para tela.</p>
  <a class="volta" href="/trabalhos/arte/">Ver Arte e design</a>
</main>
</body>
</html>
`
}

/**
 * A página do planner, para o gerador gravar junto com as outras.
 *
 * @returns o caminho e o HTML.
 */
export function montarPaginasDoPlanner(): PaginaMontada[] {
  return [{ arquivo: `public${HREF_DO_PLANNER}index.html`, html: montarPaginaDoPlanner() }]
}
