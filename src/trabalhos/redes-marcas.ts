// As seis redes de marca inventada, em /trabalhos/redes/ (15/12/2026, pedido do dono: "cria mais uns 6 trabalhos, usa
// imagens de bancos gratuitos"). Os textos moram em redes-marcas.json, a mesma fonte que o gerador das artes lê
// (projetos-clientes/portfolio-exemplos/redes/). Fotos CC0. Nenhum número de alcance ou resultado entra aqui.
import type { PaginaMontada } from './paginas'
import { roteiro, SCRIPT_DAS_FICHAS, type Cena } from './redes'
import dados from './redes-marcas.json'

/** Um post da grade, com a arte, a legenda e o motivo de existir. */
interface PostDaGrade {
  id: string
  formato: string
  gancho: string
  objetivo: string
  legenda: string[]
  ficha?: string
}

/** Uma rede inteira: a ideia da grade, os nove posts, um carrossel e um roteiro de reel. */
export interface RedeDeMarca {
  id: string
  nome: string
  ramo: string
  titulo: string
  chamada: string
  ideia: string
  posts: PostDaGrade[]
  carrossel: { post: string; nome: string; telas: { t: string; s?: string }[] }
  reel: { post: string; duracao: string; cenas: Cena[] }
}

/** As seis redes, na ordem em que aparecem na categoria. */
export const REDES_DE_MARCA: readonly RedeDeMarca[] = dados as RedeDeMarca[]

/** Cores e letra da página de cada rede, para ela parecer da marca e não do portfólio. */
const TEMAS: Record<string, { abre: string; abreTinta: string; fundo: string; tinta: string; suave: string; acento: string; familia: string; google: string; peso: number; entre: string; barra: string }> = {
  'brasa-baixa': { abre: 'radial-gradient(90% 70% at 20% 110%, #b63a0c, #5a1c08 45%, #190d08 80%)', abreTinta: '#fff0dc', fundo: '#190d08', tinta: '#fff0dc', suave: '#d9b99a', acento: '#ff7a33', familia: '"Bricolage Grotesque"', google: 'Bricolage+Grotesque:wght@400;600;800', peso: 800, entre: '-.035em', barra: '#190d08' },
  'mare-mansa': { abre: 'linear-gradient(180deg, #0c4655, #17707f 70%, #2c8f98)', abreTinta: '#f3fbfa', fundo: '#e6f1f1', tinta: '#0c3743', suave: '#3f6670', acento: '#c9512d', familia: 'Newsreader', google: 'Newsreader:wght@400;600', peso: 600, entre: '-.025em', barra: '#0c4655' },
  'mata-miuda': { abre: 'linear-gradient(200deg, #2f5a3f, #1b3325 65%)', abreTinta: '#f2f1dc', fundo: '#dfe6cf', tinta: '#1b3325', suave: '#47604d', acento: '#8d431f', familia: '"Young Serif"', google: 'Young+Serif&family=Figtree:wght@400;600;700', peso: 400, entre: '-.02em', barra: '#1b3325' },
  eixo: { abre: 'linear-gradient(160deg, #dfe8ed, #b7c9d4)', abreTinta: '#1b222d', fundo: '#f3f6f8', tinta: '#1b222d', suave: '#4c5a68', acento: '#d92f14', familia: '"Red Hat Display"', google: 'Red+Hat+Display:wght@400;600;800', peso: 800, entre: '-.04em', barra: '#dfe8ed' },
  'pelo-solto': { abre: 'linear-gradient(170deg, #ffd466, #ffc02e)', abreTinta: '#33264a', fundo: '#fff', tinta: '#33264a', suave: '#665b78', acento: '#c93460', familia: '"Baloo 2"', google: 'Baloo+2:wght@500;600;800', peso: 800, entre: '-.02em', barra: '#ffd466' },
  'porta-azul': { abre: 'linear-gradient(165deg, #2358bd, #123a89 75%)', abreTinta: '#fffaf0', fundo: '#fff6dc', tinta: '#10265c', suave: '#4a5a85', acento: '#1746a2', familia: '"Schibsted Grotesk"', google: 'Schibsted+Grotesk:wght@400;600;800', peso: 800, entre: '-.04em', barra: '#1f52b4' },
}

/** Endereço da página de uma rede, a partir da raiz do site. */
export function hrefDaRede(id: string): string {
  return `/trabalhos/redes/${id}/`
}

/** Texto alternativo de uma tela do carrossel: o que está escrito nela. */
function altDaTela(t: { t: string; s?: string }, i: number): string {
  return `Tela ${i + 1}: ${t.t.replace(/[.?!]$/, '')}${/\?$/.test(t.t) ? '?' : '.'}${t.s ? ` ${t.s}` : ''}`
}

/** A ficha de um post, que abre por cima da página com a arte e a legenda inteira. */
function ficha(r: RedeDeMarca, p: PostDaGrade): string {
  const extra = p.id === r.reel.post ? '<p class="vai"><a href="#roteiro" data-fecha>Ler o roteiro deste reel</a></p>'
    : p.id === r.carrossel.post ? '<p class="vai"><a href="#carrossel" data-fecha>Ver as 5 telas</a></p>' : ''
  return `<dialog id="post-${p.id}" aria-labelledby="t-${p.id}"><div class="ficha"><img src="${p.id}.webp" width="720" height="960" loading="lazy" decoding="async" alt="Arte do post: ${p.gancho}"><div class="ficha-texto">
<form method="dialog"><button class="fecha">Fechar</button></form>
<h3 id="t-${p.id}">${p.gancho}</h3>
<p class="obj">${p.formato}${p.id === r.reel.post ? ` de ${r.reel.duracao}` : ''}. ${p.objetivo}</p>
<div class="legenda">${p.legenda.map((l) => `<p>${l}</p>`).join('')}</div>${extra}
</div></div></dialog>`
}

/**
 * Monta a página de uma rede.
 *
 * @param r a rede de marca inventada.
 * @returns o HTML inteiro da página.
 */
export function montarRede(r: RedeDeMarca): string {
  const t = TEMAS[r.id]
  const url = `https://vlfcandido.github.io${hrefDaRede(r.id)}`
  const descricao = `${r.titulo}: Instagram de ${r.nome}, ${r.ramo.toLowerCase()} inventada, com nove posts, legendas prontas, um carrossel e um roteiro de reel.`
  const reel = r.posts.find((p) => p.id === r.reel.post)!
  const outras = REDES_DE_MARCA.filter((o) => o.id !== r.id)
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${r.nome} · Instagram de marca inventada · Vinicius Candido</title>
<meta name="description" content="${descricao}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${r.nome}. ${r.titulo}">
<meta property="og:description" content="${descricao}">
<meta property="og:image" content="${url}poster.jpg">
<meta name="theme-color" content="${t.barra}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${t.google}&display=swap">
<style>
  :root { --fundo: ${t.fundo}; --tinta: ${t.tinta}; --suave: ${t.suave}; --acento: ${t.acento}; --linha: color-mix(in srgb, var(--tinta) 24%, transparent); --lado: clamp(18px, 4.5vw, 64px); }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  body { background: var(--fundo); color: var(--tinta); font: 400 1.125rem/1.5 ${r.id === 'mata-miuda' ? 'Figtree' : t.familia}, system-ui, sans-serif; }
  a { color: inherit; text-underline-offset: 5px; }
  button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; text-align: left; }
  :focus-visible { outline: 3px solid var(--acento); outline-offset: 3px; }
  img { display: block; width: 100%; height: auto; }
  h1, h2, h3 { font-family: ${t.familia}, system-ui, sans-serif; font-weight: ${t.peso}; letter-spacing: ${t.entre}; text-wrap: balance; }
  h1 { font-size: clamp(2.7rem, 5.8vw, 5.2rem); line-height: .98; }
  h2 { font-size: clamp(2rem, 3.8vw, 3.2rem); line-height: 1.04; }
  .miolo { max-width: 1240px; margin: 0 auto; padding-inline: var(--lado); }
  section { padding-top: clamp(60px, 8vw, 112px); }
  .linha { max-width: 58ch; margin-top: 14px; color: var(--suave); text-wrap: pretty; }
  /* Abertura: a grade inteira, do jeito que aparece no perfil. */
  .abre { background: ${t.abre}; color: ${t.abreTinta}; }
  .topo { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-block: 14px; font-weight: 600; }
  .topo a { display: inline-flex; align-items: center; min-height: 44px; }
  .abre-grade { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 560px); gap: clamp(32px, 6vw, 96px); align-items: center; padding-block: clamp(16px, 2vw, 32px) clamp(48px, 6vw, 88px); }
  .marca { font-weight: 600; font-size: 1.25rem; margin-bottom: 18px; }
  .abre-texto > p:not(.marca) { max-width: 42ch; margin-top: 20px; text-wrap: pretty; }
  .abre .nota { font-size: 1rem; opacity: .86; }
  .abre .dica { font-weight: 600; }
  .grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; list-style: none; }
  .grade button { display: block; width: 100%; overflow: hidden; }
  .grade button:focus-visible { outline-color: #fff; outline-offset: -5px; }
  @media (hover: hover) { .grade img { transition: filter .2s; } .grade:hover button:not(:hover) img { filter: brightness(.62); } }
  /* Uma fileira da grade de ponta a ponta, para a ligação entre os posts ficar à vista. */
  .fileira { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: clamp(28px, 4vw, 48px); }
  /* Carrossel */
  .telas { list-style: none; display: flex; overflow-x: auto; scroll-snap-type: x proximity; margin-top: 28px; padding-inline: max(var(--lado), calc((100% - 1240px) / 2 + var(--lado))); scroll-padding-inline: max(var(--lado), calc((100% - 1240px) / 2 + var(--lado))); scrollbar-width: thin; scrollbar-color: color-mix(in srgb, currentColor 35%, transparent) transparent; }
  .telas li { flex: 0 0 min(66vw, 340px); scroll-snap-align: start; }
  /* Roteiro */
  .roteiro-corpo { display: grid; grid-template-columns: minmax(0, 320px) minmax(0, 1fr); gap: clamp(24px, 5vw, 72px); margin-top: 32px; align-items: start; }
  .cenas { list-style: none; } .cenas li { display: grid; grid-template-columns: 104px minmax(0, 1fr); gap: 16px; padding: 16px 0; border-top: 2px solid var(--linha); }
  .tempo { font-weight: 600; font-variant-numeric: tabular-nums; } .fala { font: ${t.peso} 1.375rem/1.25 ${t.familia}, sans-serif; letter-spacing: -.015em; margin-top: 6px; } .na-tela { color: var(--suave); margin-top: 6px; font-size: 1rem; }
  /* Fim */
  .fim { padding-bottom: 72px; }
  .outras { list-style: none; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; margin-top: 26px; }
  .outras a { display: block; text-decoration: none; font-weight: 600; } .outras img { margin-bottom: 8px; } .outras a:hover span { text-decoration: underline; text-underline-offset: 4px; }
  .volta { display: inline-flex; align-items: center; min-height: 48px; margin-top: 22px; font-weight: 600; } .credito { margin-top: 10px; font-size: 1rem; color: var(--suave); }
  /* Ficha do post */
  dialog { margin: auto; width: min(960px, calc(100vw - 32px)); max-height: calc(100dvh - 32px); border: 0; background: var(--fundo); color: var(--tinta); overflow: auto; overscroll-behavior: contain; }
  dialog::backdrop { background: rgba(12,14,18,.8); }
  .ficha { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); align-items: start; } .ficha > img { position: sticky; top: 0; }
  .ficha-texto { padding: 14px clamp(20px, 3vw, 36px) 30px; } .ficha form { display: flex; justify-content: flex-end; }
  .fecha { min-height: 44px; font-weight: 600; text-decoration: underline; text-underline-offset: 5px; }
  .ficha h3 { font-size: 2.1rem; line-height: 1.04; margin-top: 4px; } .obj { color: var(--suave); margin-top: 12px; }
  .legenda { margin-top: 20px; padding-top: 20px; border-top: 2px solid var(--linha); } .legenda p + p { margin-top: 12px; } .vai { margin-top: 20px; font-weight: 600; }
  @media (max-width: 860px) {
    .abre-grade { grid-template-columns: 1fr; gap: 28px; }
    .grade { margin-inline: calc(var(--lado) * -1); }
    /* A grade já vai de ponta a ponta aqui: repetir a fileira embaixo não mostra nada novo. */
    .fileira { display: none; }
    .roteiro-corpo { grid-template-columns: 1fr; } .roteiro-corpo > img { display: none; } .cenas li { grid-template-columns: 84px minmax(0, 1fr); gap: 12px; }
    .outras { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 20px; } .outras li:last-child { grid-column: 1 / -1; }
    .ficha { grid-template-columns: 1fr; } .ficha > img { position: static; width: min(62%, 240px); margin: 20px 0 0 20px; } .ficha form { position: absolute; top: 12px; right: 20px; }
  }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
</style>
</head>
<body>
<!-- Página montada por src/trabalhos/redes-marcas.ts (npm run trabalhos). -->
<div class="abre"><div class="miolo">
  <header class="topo"><a href="/trabalhos/redes/">← Redes sociais</a><span>exemplo</span></header>
  <div class="abre-grade">
    <div class="abre-texto">
      <p class="marca">${r.nome}</p>
      <h1>${r.titulo}</h1>
      <p>${r.chamada}</p>
      <p class="dica">Toque em um post para ler a legenda.</p>
      <p class="nota">Marca inventada, feita para mostrar o trabalho.</p>
    </div>
    <ul class="grade" aria-label="Os nove posts, do mais novo para o mais antigo">
${r.posts.map((p) => `      <li><button type="button" data-post="${p.id}"><img src="${p.id}.webp" width="720" height="960" alt="${p.gancho}. ${p.formato}."></button></li>`).join('\n')}
    </ul>
  </div>
</div></div>
<main>
  <section id="ideia">
    <div class="miolo"><h2>O que liga um post no outro</h2><p class="linha">${r.ideia}</p></div>
    <div class="fileira" aria-hidden="true">${r.posts.slice(3, 6).map((p) => `<img src="${p.id}.webp" width="720" height="960" loading="lazy" decoding="async" alt="">`).join('')}</div>
  </section>
  <section id="carrossel">
    <div class="miolo"><h2>${r.carrossel.nome}</h2><p class="linha">O carrossel é feito para ser salvo. Uma dúvida por tela, e a última pede para guardar.</p></div>
    <ul class="telas" tabindex="0" aria-label="Telas do carrossel">${r.carrossel.telas.map((x, i) => `<li><img src="${i ? `t${i + 1}` : r.carrossel.post}.webp" width="720" height="960" loading="lazy" decoding="async" alt="${altDaTela(x, i)}"></li>`).join('')}</ul>
  </section>
  <section class="miolo" id="roteiro">
    <h2>O roteiro do reel, pronto para gravar</h2>
    <p class="linha">São ${r.reel.duracao.replace(' s', ' segundos')}, gravados com o celular. Cada cena diz o que filmar, o que falar e o que escrever na tela.</p>
    <div class="roteiro-corpo"><img src="${reel.id}.webp" width="720" height="960" loading="lazy" decoding="async" alt="Capa do reel: ${reel.gancho}">${roteiro(r.reel.cenas)}</div>
  </section>
  <section class="miolo fim">
    <h2>Outras redes</h2>
    <ul class="outras">${outras.map((o) => `<li><a href="${hrefDaRede(o.id)}"><img src="/trabalhos/img/mini/redes-${o.id}.webp" width="480" height="300" loading="lazy" decoding="async" alt=""><span>${o.nome}</span></a></li>`).join('')}</ul>
    <a class="volta" href="/trabalhos/redes/">Ver todas as redes</a>
    <p class="credito">Fotos de banco gratuito, com licença livre. No seu perfil entram as suas.</p>
  </section>
</main>
${r.posts.map((p) => ficha(r, p)).join('\n')}
<script>${SCRIPT_DAS_FICHAS}</script>
</body>
</html>
`
}

/**
 * As páginas das seis redes, para o gerador gravar junto com as outras.
 *
 * @returns o caminho e o HTML de cada uma.
 */
export function montarPaginasDasRedesDeMarca(): PaginaMontada[] {
  return REDES_DE_MARCA.map((r) => ({ arquivo: `public${hrefDaRede(r.id)}index.html`, html: montarRede(r) }))
}
