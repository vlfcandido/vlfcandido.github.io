// A ilustração de livro em /trabalhos/criativo/: o cartão que entra no índice e a página do estudo "O vigia da noite".
// É estudo próprio: nunca apresentar como trabalho de cliente. As imagens são geradas com IA; por ordem do dono (11/12/2026) a página não
// cita isso, e por isso também não pode dizer nem sugerir que foi desenhado ou pintado à mão. Se perguntarem, a resposta é a verdade.
import type { PaginaMontada } from './paginas'

/** Endereço da página do estudo, a partir da raiz do site. */
export const HREF_DO_VIGIA = '/trabalhos/criativo/vigia-da-noite/'

/** O que se repete nas duas cenas do personagem, na ordem em que aparece na comparação. */
const DETALHES = [
  { id: 'rosto', nome: 'A cicatriz', alt: 'Rosto do vigia, com barba grisalha e a cicatriz na testa' },
  { id: 'chaves', nome: 'As chaves', alt: 'Duas chaves de ferro presas ao cinto do vigia' },
  { id: 'lanterna', nome: 'A lanterna', alt: 'Lanterna de ferro com a chama clara' },
] as const

const CENAS = [{ id: 'ronda', nome: 'Na ronda' }, { id: 'cripta', nome: 'Na cripta' }] as const

/** CSS do cartão de ilustração no índice de vídeo e arte. */
export const CSS_DA_ILUSTRACAO = `  .arte { margin-top: 24px; display: grid; grid-template-columns: minmax(0, 1.35fr) 1fr; gap: clamp(20px, 3.5vw, 40px); align-items: center; padding: 20px;
    border: 2px solid var(--linha); border-radius: 22px; background: #191c22; transition: border-color .2s; }
  .arte:hover { border-color: var(--azul); }
  .arte img { width: 100%; height: auto; display: block; border-radius: 12px; }
  .arte h3 { font-family: "Anton", Impact, sans-serif; font-weight: 400; text-transform: lowercase; font-size: 1.9rem; line-height: 1.05; margin-top: 10px; }
  @media (max-width: 640px) { .arte { grid-template-columns: 1fr; padding: 16px; } }
`

/**
 * Monta a seção de ilustração do índice, com o estudo em um cartão.
 *
 * @returns o HTML da seção.
 */
export function montarIlustracao(): string {
  return `  <section class="tipo" id="ilustracao">
    <h2 class="titulo-grade">Ilustração de livro</h2>
    <p class="tipo-linha">Personagem que continua o mesmo de uma página para a outra.</p>
    <article class="arte" id="vigia-da-noite">
      <a href="vigia-da-noite/" aria-label="Ver as ilustrações: O vigia da noite"><img src="vigia-da-noite/poster.jpg" alt="Cidade medieval antes do amanhecer, com uma janela acesa e um vigia de lanterna na ponte" width="1280" height="720" loading="lazy" decoding="async"></a>
      <div>
        <p class="marca"><span class="selo selo-exemplo">exemplo</span> ficção histórica · fantasia sombria</p>
        <h3>O vigia da noite</h3>
        <p class="peca-linha">Um personagem, duas cenas e a cidade dele, por volta de 1430, com o mesmo traço, a mesma paleta e a mesma luz.</p>
        <p class="acoes"><a href="vigia-da-noite/">Ver as ilustrações</a></p>
      </div>
    </article>
  </section>`
}

/**
 * Monta a página do estudo de ilustração.
 *
 * @returns o HTML inteiro da página.
 */
export function montarPaginaDoVigia(): string {
  const descricao = 'Estudo de ilustração para livro de ficção histórica com fantasia sombria: um personagem em duas cenas e a cidade dele, por volta de 1430. Estudo próprio, com direção e acabamento meus.'
  const url = `https://vlfcandido.github.io${HREF_DO_VIGIA}`
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>O vigia da noite · ilustração de livro · Vinicius Candido</title>
<meta name="description" content="${descricao}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="O vigia da noite, estudo de ilustração de livro">
<meta property="og:description" content="${descricao}">
<meta property="og:image" content="${url}poster.jpg">
<meta name="theme-color" content="#12151a">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Spectral:wght@400;600&display=swap">
<style>
  :root { --carvao: #12151a; --osso: #e6dfd1; --cinza: #a9adb3; --azul: #8fb2cb; --brasa: #e08d4c; --fio: rgba(230,223,209,.2); }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--carvao); color: var(--osso); font-family: "Spectral", Georgia, serif; font-size: 1.1rem; line-height: 1.6; }
  a { color: inherit; text-decoration-color: var(--brasa); text-underline-offset: 5px; }
  a:focus-visible { outline: 3px solid var(--brasa); outline-offset: 4px; }
  img { display: block; width: 100%; height: auto; }
  h1, h2, h3, figcaption { font-family: "IM Fell English", Georgia, serif; font-weight: 400; }
  .topo { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 14px clamp(20px, 5vw, 64px); font-size: 1rem; }
  .topo a { display: inline-flex; align-items: center; min-height: 44px; }
  .topo span { color: var(--cinza); }
  .cidade img { height: min(82vh, 62vw); min-height: 260px; object-fit: cover; object-position: 50% 52%; }
  main > section, .abre { max-width: 1160px; margin: 0 auto; padding-left: clamp(20px, 5vw, 64px); padding-right: clamp(20px, 5vw, 64px); }
  .abre { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(20px, 5vw, 72px); align-items: end; padding-top: clamp(32px, 5vw, 60px); }
  h1 { font-size: clamp(3rem, 8vw, 6.2rem); line-height: .92; letter-spacing: -.015em; text-wrap: balance; }
  .abre p + p { margin-top: 14px; color: var(--cinza); font-size: 1rem; }
  h2 { font-size: clamp(2rem, 4.4vw, 3.2rem); line-height: 1.05; text-wrap: balance; }
  .texto { max-width: 60ch; margin-top: 16px; }
  .pranchas { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(14px, 2.4vw, 32px); margin-top: clamp(48px, 8vw, 104px); }
  .pranchas figure:last-child { margin-top: clamp(0px, 8vw, 104px); }
  figcaption { margin-top: 12px; font-style: italic; font-size: 1.2rem; color: var(--cinza); }
  .mesmo { margin-top: clamp(64px, 10vw, 136px); }
  .pares { margin-top: 34px; display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(14px, 2.4vw, 32px); }
  .pares h3 { font-size: 1.5rem; margin-bottom: 12px; }
  .par { display: grid; gap: 3px; }
  .par p { display: grid; }
  .par img, .par span { grid-area: 1 / 1; }
  .par span { align-self: end; justify-self: end; padding: 3px 12px 4px; background: var(--carvao); font-size: .95rem; }
  .duas { margin-top: clamp(64px, 10vw, 136px); display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 6vw, 88px); }
  .duas ul { list-style: none; margin-top: 18px; }
  .duas li { padding: 11px 0; border-top: 1px solid var(--fio); }
  .tintas { margin-top: clamp(64px, 10vw, 136px); }
  .tintas ul { list-style: none; margin-top: 30px; display: grid; grid-template-columns: 5fr 3fr 2fr 1fr; }
  .tintas li { min-width: 0; font-size: 1rem; }
  .tintas i { display: block; height: 112px; }
  .tintas li b { display: block; padding-top: 10px; font-weight: 600; }
  .fim { margin-top: clamp(64px, 10vw, 136px); padding-bottom: clamp(56px, 8vw, 104px); }
  .fim .volta { display: inline-flex; align-items: center; min-height: 48px; margin-top: 22px; font-weight: 600; }
  @media (max-width: 720px) {
    body { font-size: 1.05rem; }
    .abre, .duas { grid-template-columns: 1fr; }
    .pranchas { grid-template-columns: 1fr; gap: 32px; }
    .pranchas figure:last-child { margin-top: 0; }
    .pares { grid-template-columns: 1fr; gap: 30px; }
    .par { grid-template-columns: 1fr 1fr; }
    .par h3 { grid-column: 1 / -1; }
    .tintas ul { grid-template-columns: 1fr 1fr; gap: 22px 12px; }
    .tintas i { height: 72px; }
  }
</style>
</head>
<body>
<!-- Página montada por src/trabalhos/ilustracao.ts (npm run trabalhos). Não edite à mão. -->
<header class="topo">
  <a href="/trabalhos/criativo/#ilustracao">← Vídeo e arte</a>
  <span>exemplo</span>
</header>
<main>
  <div class="cidade"><img src="cidade.webp" srcset="cidade-1000.webp 1000w, cidade.webp 2000w" sizes="100vw" width="2000" height="1497" fetchpriority="high" alt="Cidade murada à beira do rio antes do amanhecer: a torre da igreja em obra, mariposas subindo em coluna, uma única janela acesa e o vigia cruzando a ponte com a lanterna"></div>
  <div class="abre">
    <h1>O vigia da noite</h1>
    <div>
      <p>Um personagem, duas cenas e a cidade dele, por volta de 1430. Um estudo de ilustração para livro de ficção histórica com fantasia sombria.</p>
      <p>É um estudo por minha conta, para mostrar o estilo, e não trabalho de cliente. A direção e o acabamento são meus.</p>
    </div>
  </div>
  <section class="pranchas" aria-label="As duas cenas do personagem">
    <figure><img src="vigia.webp" width="1200" height="1604" loading="lazy" decoding="async" alt="O vigia de corpo inteiro na rua de pedra, com gibão azul acolchoado, capuz escuro, chaves no cinto e a lanterna erguida, cercado de mariposas"><figcaption>De corpo inteiro, no meio da ronda.</figcaption></figure>
    <figure><img src="cripta.webp" width="1200" height="1604" loading="lazy" decoding="async" alt="O mesmo vigia ajoelhado na beira de uma escada que desce para a cripta, com a lanterna pousada na pedra"><figcaption>Na entrada da cripta, sem coragem de descer.</figcaption></figure>
  </section>
  <section class="mesmo">
    <h2>É o mesmo homem</h2>
    <p class="texto">O leitor precisa reconhecer o personagem em qualquer página. Por isso ele nasce numa imagem de referência, e toda cena nova parte dela. Compare:</p>
    <div class="pares">
${DETALHES.map((d) => `      <div class="par">
        <h3>${d.nome}</h3>
${CENAS.map((c) => `        <p><img src="${d.id}-${c.id}.webp" width="520" height="520" loading="lazy" decoding="async" alt="${d.alt}, ${c.nome.toLowerCase()}"><span>${c.nome}</span></p>`).join('\n')}
      </div>`).join('\n')}
    </div>
  </section>
  <section class="duas">
    <div>
      <h2>O que é história</h2>
      <ul>
        <li>O gibão acolchoado, o capuz com capa curta e a espada na bainha de couro.</li>
        <li>As casas de madeira aparente, com telhado de ardósia e de palha.</li>
        <li>A torre da igreja em obra, com andaime e guindaste de roda.</li>
      </ul>
    </div>
    <div>
      <h2>O que é fantasia</h2>
      <ul>
        <li>A chama da lanterna, que é clara e fria.</li>
        <li>As mariposas que sobem em coluna sobre a cidade.</li>
        <li>O que espera no fim da escada. Isso fica para o texto.</li>
      </ul>
    </div>
  </section>
  <section class="tintas">
    <h2>Quatro cores, e uma delas rara</h2>
    <p class="texto">A cor de brasa aparece pouco, para puxar o olho: na janela acesa, na vela da cripta e nas folhas caídas.</p>
    <ul>
      <li><i style="background:#2b3038"></i><b>Carvão</b></li>
      <li><i style="background:#3f6280"></i><b>Azul-ferro</b></li>
      <li><i style="background:#d9d3c6"></i><b>Osso</b></li>
      <li><i style="background:#e08d4c"></i><b>Brasa</b></li>
    </ul>
  </section>
  <section class="fim">
    <h2>Com o seu livro</h2>
    <p class="texto">Primeiro acertamos a época, o lugar, as cores e a luz. Depois você aprova o personagem de referência. Só então vêm as cenas, e todas partem dele.</p>
    <a class="volta" href="/trabalhos/criativo/">Ver as outras peças</a>
  </section>
</main>
</body>
</html>
`
}

/**
 * As páginas de ilustração, para o gerador gravar junto com as de vídeo.
 *
 * @returns o caminho e o HTML de cada página.
 */
export function montarPaginasDeIlustracao(): PaginaMontada[] {
  return [{ arquivo: `public${HREF_DO_VIGIA}index.html`, html: montarPaginaDoVigia() }]
}
