// Monta o HTML de /trabalhos/ e de cada página de categoria (02/12/2026).
// 28/12/2026, dono: "deixar só a trabalhos, que tem as categorias". /trabalhos/ mostra os trabalhos, e os tipos viraram a
// barra do topo; cada tipo segue no endereço próprio, porque as propostas apontam para ele. Antes: nove portas.
// A fonte é src/trabalhos/categorias.ts; `npm run trabalhos` grava o resultado em public/trabalhos/ e o teste
// reprova página escrita à mão que saia do que este módulo monta. Antes: public/trabalhos/index.html era escrito à
// mão, com o estilo dentro e os 22 cartões, e o teste só conferia nome e link de cada peça.
// O cabeçalho e o rodapé repetem os do site (Cabecalho.tsx e Rodape.tsx) em HTML puro, porque estas páginas não
// carregam o React. Só funções puras: nada roda ao importar.
import { SECOES } from '../components/Cabecalho'
import { links } from '../conteudo'
import { NOME_TRABALHOS, PECAS } from '../home/conteudo'
import { SITE } from '../lib/site'
import { linkWhatsapp } from '../lib/whatsapp'
import {
  CATEGORIAS, CATEGORIAS_COM_PAGINA, quantosAVista, ROTULO_DA_ORIGEM,
  avaliacoesDaCategoria, composicaoDaCategoria, contagemDaPorta, type Categoria, type Trabalho,
} from './categorias'
import { VITRINE, capaEmPe, pecaDaVitrine } from './vitrine'

/** Origem pública do site, para o endereço canônico e a imagem de compartilhamento. */
const ORIGEM = `https://${SITE}`

/** Uma página montada: onde ela mora em public/ e o HTML inteiro. */
export interface PaginaMontada {
  /** Caminho do arquivo a partir da raiz do repositório. */
  arquivo: string
  html: string
}

/** Escapa um texto para dentro de HTML (conteúdo ou atributo entre aspas). */
function esc(texto: string): string {
  return texto.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c)
}

const ICONE_WHATSAPP = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 4.8 5-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.2.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.2 3.6 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3z"/></svg>`
const SETA_EXTERNA = `<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 3.5h6.5V10M12.5 3.5 4 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`

/** Script do tema, antes da pintura (o mesmo do index.html do site, com a chave "tema"); sem escolha, escuro (08/12/2026). */
const SCRIPT_TEMA = `// Tema salvo aplicado antes da pintura, igual ao index.html do site (mesma chave "tema").
try{var t=localStorage.getItem('tema');if(t!=='claro')t='escuro';{document.documentElement.dataset.tema=t;document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=t==='escuro'?'#10162a':'#f7f4ee'})}}catch(e){}
`

/** Menu recolhível do celular e botão de tema. */
const SCRIPT_MENU = `// Menu recolhível do celular e botão de tema, iguais aos do site (Cabecalho.tsx e BotaoTema.tsx).
(function(){
  var b=document.querySelector('.cab-menu'),n=document.getElementById('cab-nav');
  function abrir(v){b.setAttribute('aria-expanded',v?'true':'false');n.dataset.aberto=v?'true':'false';b.querySelector('path').setAttribute('d',v?'M5 5l10 10M15 5L5 15':'M3 6h14M3 10h14M3 14h14')}
  b.addEventListener('click',function(){abrir(b.getAttribute('aria-expanded')!=='true')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){abrir(false);b.focus()}});
  var t=document.querySelector('.cab-tema'),r=document.documentElement;
  var LUA='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor"/>';
  var SOL='<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g>';
  function atual(){var d=r.dataset.tema;if(d==='claro'||d==='escuro')return d;return 'escuro'}
  function pintar(){var e=atual()==='escuro';t.querySelector('svg').innerHTML=e?SOL:LUA;var l=e?'Usar tema claro':'Usar tema escuro';t.setAttribute('aria-label',l);t.title=l}
  t.addEventListener('click',function(){var novo=atual()==='escuro'?'claro':'escuro';r.dataset.tema=novo;document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=novo==='escuro'?'#10162a':'#f7f4ee'});try{localStorage.setItem('tema',novo)}catch(e){}pintar()});
  pintar();
})();
`

/** Medição de visitas: Clarity (com o nome da página) e Cloudflare, como nas outras páginas estáticas. */
const CLARITY = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","yvd0mxjdrs");`
const CLOUDFLARE = `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "5cf570991ace4598819c22a1718848e0"}'></script>`

/** O que muda na cabeça de cada página. */
interface Cabeca {
  titulo: string
  descricao: string
  /** Caminho público da página, com barra no começo e no fim. */
  caminho: string
  /** Caminho público da imagem de compartilhamento (1200 x 630). */
  imagem: string
  altDaImagem: string
}

/**
 * Monta a cabeça da página: título, descrição, endereço canônico, Open Graph, tema, fontes e a folha de estilo.
 * O JSON-LD não entra aqui: o plugin de SEO o escreve no build, lendo estes mesmos campos.
 *
 * @param c os campos que mudam de página para página.
 * @returns do `<!doctype>` ao `</head>`.
 */
function cabeca(c: Cabeca): string {
  const url = `${ORIGEM}${c.caminho}`
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.titulo)}</title>
<meta name="description" content="${esc(c.descricao)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Vinicius Candido">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(c.titulo)}">
<meta property="og:description" content="${esc(c.descricao)}">
<meta property="og:image" content="${ORIGEM}${c.imagem}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(c.altDaImagem)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f7f4ee" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#10162a" media="(prefers-color-scheme: dark)">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script>
${SCRIPT_TEMA}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Inter:wght@400..700&display=swap">
<link rel="stylesheet" href="/trabalhos/trabalhos.css">
</head>`
}

/**
 * Monta o cabeçalho, igual ao do site: o nome, o menu, o tema e o WhatsApp.
 *
 * @param paraTrabalhos caminho relativo desta página até /trabalhos/ (`./` nas portas, `../` na categoria).
 * @param atual valor de `aria-current` do item "Trabalhos": `page` nas portas, `true` dentro de uma categoria.
 * @returns o `<header>`.
 */
function cabecalho(paraTrabalhos: './' | '../', atual: 'page' | 'true'): string {
  const paraHome = `${paraTrabalhos === './' ? '' : '../'}../`
  const itens = [
    `<li><a href="${paraTrabalhos}" aria-current="${atual}">${NOME_TRABALHOS}</a></li>`,
    ...SECOES.map((s) => `<li><a href="${paraHome}#${s.id}">${esc(s.rotulo)}</a></li>`),
  ]
  const zap = linkWhatsapp('Oi, Vinicius! Vi seus trabalhos no portfólio e quero conversar.')
  return `<header class="cab">
  <div class="cab-grade">
    <a class="cab-marca" href="${paraHome}"><span class="cab-nome">Vinicius Candido</span><span class="cab-site">${SITE}</span></a>
    <button type="button" class="cab-menu" aria-expanded="false" aria-controls="cab-nav"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>Menu</button>
    <nav id="cab-nav" class="cab-nav" aria-label="Seções" data-aberto="false"><ul>
      ${itens.join('\n      ')}
    </ul></nav>
    <button type="button" class="cab-tema" aria-label="Usar tema escuro" title="Usar tema escuro"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor"/></svg></button>
    <a class="cab-zap" href="${zap}" target="_blank" rel="noopener">${ICONE_WHATSAPP}<span class="cab-zap-texto">WhatsApp</span><span class="sr"> (abre em nova aba)</span></a>
  </div>
</header>`
}

/**
 * Monta o rodapé, igual ao do site: a assinatura, os perfis e as duas notas.
 *
 * @param paraHome caminho relativo desta página até a capa.
 * @returns o `<footer>`.
 */
function rodape(paraHome: string): string {
  // A ordem do rodapé do site (Rodape.tsx): LinkedIn, 99Freelas e GitHub.
  const perfis = ['LinkedIn', '99Freelas', 'GitHub']
    .map((rotulo) => links.find((l) => l.rotulo === rotulo))
    .filter((l) => l !== undefined)
    .map((l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.rotulo)}${SETA_EXTERNA}<span class="sr"> (abre em nova aba)</span></a></li>`)
    .join('\n        ')
  return `<footer class="rod">
  <div class="rod-in">
    <div class="rod-topo">
      <div>
        <p class="rod-assina">feito por <mark>Vinicius Candido</mark></p>
        <a class="rod-site" href="${paraHome}">${SITE}</a>
      </div>
      <ul class="rod-links" aria-label="Perfis">
        ${perfis}
      </ul>
    </div>
    <div class="rod-nota">
      <p>Vinicius Candido, 2026. Marcas e logos são das próprias empresas. Os exemplos usam dados fictícios.</p>
      <p>Visitas medidas de forma anônima, sem gravar o que é digitado.</p>
    </div>
  </div>
</footer>`
}

/** Scripts de medição do fim da página, com o nome que a página leva no Clarity. */
function medicao(pagina: string): string {
  return `<script>${CLARITY}clarity("set","pagina","${pagina}");</script>\n${CLOUDFLARE}`
}

/** Botão "Falar com o Vinicius", que abre o WhatsApp com a mensagem já escrita. */
function botaoFalar(mensagem: string, classes: string, atributo: string): string {
  return `<a class="${classes}" href="${linkWhatsapp(mensagem)}" target="_blank" rel="noopener" ${atributo}>${ICONE_WHATSAPP}Falar com o Vinicius<span class="sr"> (abre o WhatsApp em nova aba)</span></a>`
}

const NOTA = `<section class="nota">
    <p>Os exemplos usam nomes, marcas e números inventados. Os trabalhos de cliente aparecem com autorização deles.</p>
  </section>`

/** Capa de um trabalho: a pequena para o celular e a cheia; em pé, ocupa duas linhas da grade. */
function capa(slug: string, alt: string, video: boolean): string {
  const base = `/trabalhos/img/vitrine/${slug}`
  const [l, a, lp] = capaEmPe(slug) ? [720, 1280, 450] : [1000, 625, 560]
  const play = video ? '<span class="play" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M7 4.5v11l9-5.5z" fill="currentColor"/></svg></span>' : ''
  return `<span class="obra-img"><img src="${base}.webp" srcset="${base}-p.webp ${lp}w, ${base}.webp ${l}w" sizes="(min-width:900px) 400px, 50vw" width="${l}" height="${a}" alt="${esc(alt)}" decoding="async">${play}</span>`
}

/** Os dois atributos de quem abre site de fora, e o aviso para leitor de tela. */
function saida(href: string): { alvo: string; aviso: string } {
  return href.startsWith('/') ? { alvo: '', aviso: '' } : { alvo: ' target="_blank" rel="noopener"', aviso: '<span class="sr"> (abre em nova aba)</span>' }
}

/** Uma peça de "Todos": a imagem, o nome, o ramo e a origem. O quadro inteiro é o link. */
function obra(slug: string): string {
  const p = pecaDaVitrine(slug)
  const { alvo, aviso } = saida(p.href)
  return `      <li${p.emPe ? ' class="em-pe"' : ''}><a class="obra" id="${slug}" href="${p.href}"${alvo}>
        ${capa(slug, p.alt, p.video)}
        <span class="obra-nome">${esc(p.nome)}</span>
        <span class="obra-ramo">${esc(p.ramo)} · ${ROTULO_DA_ORIGEM[p.origem]}</span>${aviso}
      </a></li>`
}

/**
 * A barra dos tipos, igual em /trabalhos/ e em cada categoria. São links de verdade: funcionam sem script.
 *
 * @param atual id da categoria aberta, ou `null` em "Todos".
 * @returns o `<nav>`.
 */
function barraDosTipos(atual: Categoria['id'] | null): string {
  const item = (href: string, nome: string, aqui: boolean) => `<li><a href="${href}"${aqui ? ' aria-current="page"' : ''}>${esc(nome)}</a></li>`
  return `<nav class="tipos" aria-label="Tipos de trabalho"><ul>
      ${[item('/trabalhos/', 'Todos', atual === null), ...CATEGORIAS.map((c) => item(c.href, c.nome, c.id === atual))].join('\n      ')}
    </ul></nav>`
}

/** Leva a barra do celular até o tipo aberto, sem mexer na rolagem da página. */
const SCRIPT_DOS_TIPOS = `(function(){var u=document.querySelector('.tipos ul'),a=u&&u.querySelector('[aria-current]');if(a)u.scrollLeft=a.offsetLeft-u.offsetLeft-16})();
`

/** Nome das categorias numa frase ("atendimento com IA, loja e catálogo, ... e vídeo e arte" vira lista com ponto). */
function listaDeCategorias(): string {
  return CATEGORIAS.map((c) => (c.id === 'ia' ? 'atendimento com IA' : c.nome.toLowerCase())).join(', ')
}

/**
 * Monta /trabalhos/: os trabalhos escolhidos, com a barra dos tipos em cima e o que cada tipo resolve no fim.
 *
 * @returns o HTML inteiro da página.
 */
export function montarVitrine(): string {
  const pecas = JSON.stringify(PECAS.map((p) => p.slug))
  return `${cabeca({
    titulo: `${NOME_TRABALHOS} · Vinicius Candido`,
    descricao: `Trabalhos de Vinicius Candido por tipo: ${listaDeCategorias()}. Com trabalhos de cliente e exemplos para abrir.`,
    caminho: '/trabalhos/',
    imagem: '/trabalhos/og.png',
    altDaImagem: 'As categorias de trabalho de Vinicius Candido, com telas de exemplo',
  })}
<body>
${cabecalho('./', 'page')}
<main id="conteudo" class="wrap">
  <!-- Página montada por src/trabalhos/paginas.ts (npm run trabalhos). Não edite à mão: mude vitrine.ts ou categorias.ts. -->
  <section class="topo">
    <h1>${NOME_TRABALHOS}</h1>
  </section>
  ${barraDosTipos(null)}
  <ul class="obras obras-todos" aria-label="Trabalhos escolhidos">
${VITRINE.map(obra).join('\n')}
  </ul>
  <section class="por-tipo" aria-labelledby="por-tipo-titulo">
    <h2 id="por-tipo-titulo">Procure pelo que você precisa</h2>
    <ul>
${CATEGORIAS.map((c) => `      <li><a class="tipo" href="${c.href}"><span class="tipo-nome">${esc(c.nome)}</span> <span class="tipo-linha">${esc(c.resolve)}</span> <span class="tipo-conta">${esc(contagemDaPorta(c))}</span></a></li>`).join('\n')}
    </ul>
  </section>
  <section class="duvida">
    <p>Não sabe em qual tipo o seu projeto entra? Me conta em duas linhas o que você precisa.</p>
    ${botaoFalar('Oi, Vinicius! Vi seus trabalhos e não sei em qual tipo o meu projeto entra.', 'btn', 'data-fala')}
  </section>
  ${NOTA}
</main>
${rodape('../')}
<script>
${SCRIPT_MENU}${SCRIPT_DOS_TIPOS}</script>
<script>
// Link antigo com âncora (/trabalhos/#<peça>) levava ao cartão; abre a peça direto.
(function(){var p=${pecas},h=location.hash.slice(1);if(p.indexOf(h)>-1)location.replace('/trabalhos/'+h+'/')})();
</script>
${medicao('trabalhos')}
</body>
</html>
`
}

/** Âncora de um tipo de arte: "Apresentação" vira "apresentacao". É o link que a conversa manda. */
export function ancoraDoTipo(tipo: string): string {
  return tipo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/**
 * O filtro por tipo, para categoria com dois tipos ou mais. Sem script, os links não fazem nada e tudo fica à vista.
 *
 * @param trabalhos os trabalhos da categoria.
 * @returns o `<nav>` com "Tudo" e um link por tipo, ou nada quando só há um tipo.
 */
export function filtroPorTipo(trabalhos: readonly Trabalho[]): string {
  const tipos = [...new Set(trabalhos.map((t) => t.tipo).filter((t) => t !== undefined))]
  if (tipos.length < 2) return ''
  return `<nav class="filtro" aria-label="Tipos de arte"><ul><li><a href="#tudo" aria-current="true">Tudo</a></li>${tipos.map((t) => `<li><a href="#${ancoraDoTipo(t)}">${esc(t)}</a></li>`).join('')}</ul></nav>
    `
}

/** Mostra só o tipo do endereço (#ilustracao); sem tipo conhecido, mostra tudo. Vale para o link direto e para o "voltar". */
const SCRIPT_DO_FILTRO = `(function(){var f=document.querySelector('.filtro');if(!f)return;var ls=[].slice.call(f.querySelectorAll('a')),cs=[].slice.call(document.querySelectorAll('li[data-tipo]'));
function aplicar(){var h=location.hash.slice(1),tem=cs.some(function(c){return c.dataset.tipo===h});ls.forEach(function(a){(a.hash.slice(1)===(tem?h:'tudo'))?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
cs.forEach(function(c){c.hidden=tem&&c.dataset.tipo!==h});var m=document.querySelector('.mais');if(m&&tem)m.open=true}
addEventListener('hashchange',aplicar);aplicar()})();
`

/**
 * Um trabalho da categoria: a imagem grande, o nome, a origem e a linha do problema. O quadro inteiro é o link.
 * 28/12/2026: antes era um cartão com a miniatura num quarto da largura, selo e botão.
 */
function cartao(t: Trabalho): string {
  const { alvo, aviso } = saida(t.href)
  const classe = capaEmPe(t.slug) ? ' class="em-pe"' : ''
  return `      <li${classe}${t.tipo ? ` data-tipo="${ancoraDoTipo(t.tipo)}"` : ''}><a class="obra" id="${t.slug}" href="${t.href}"${alvo}>
        ${capa(t.slug, t.alt, t.href.startsWith('/trabalhos/criativo/'))}
        <span class="obra-nome">${esc(t.nome)}</span>
        <span class="obra-ramo">${esc(t.ramo)} · ${ROTULO_DA_ORIGEM[t.origem]}</span>
        <span class="obra-linha">${esc(t.linha)}</span>${aviso}
      </a></li>`
}

const ESTRELA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6l1.9 4 4.4.6-3.2 3 .8 4.3L8 11.4l-3.9 2.1.8-4.3-3.2-3 4.4-.6z"/></svg>'

/** Bloco das avaliações do 99 da categoria, ou nada quando a categoria não tem avaliação que caiba. */
function avaliacoes(c: Categoria): string {
  const lista = avaliacoesDaCategoria(c)
  if (!lista.length) return ''
  const itens = lista.map((a) => `      <li><figure class="avaliacao">
        <blockquote><p>${esc(a.frase)}</p></blockquote>
        <figcaption><span class="avaliacao-nota">${ESTRELA}<span class="sr">Nota </span>${a.nota}</span><span class="avaliacao-projeto">${esc(a.projeto)}</span><span>${a.quando}</span><span class="avaliacao-selo">Avaliação no 99Freelas</span></figcaption>
      </figure></li>`)
  return `
    <!-- Avaliações do perfil público no 99Freelas, copiadas como cada cliente escreveu (as mesmas frases da home).
         O perfil não mostra quem avaliou, então não há nome. Sem link para o perfil, por decisão do dono. -->
    <ul class="avaliacoes" aria-label="Avaliações de clientes no 99Freelas">
${itens.join('\n')}
    </ul>`
}

/**
 * Monta a página de uma categoria: título, convite, os cartões (seis à vista e "Ver todos" para o resto) e as
 * avaliações do 99.
 *
 * @param c uma entrada de `CATEGORIAS_COM_PAGINA`.
 * @returns o HTML inteiro da página.
 */
export function montarCategoria(c: Categoria): string {
  if (!c.descricao) throw new Error(`paginas: a categoria ${c.id} está sem descrição`)
  const nome = c.id === 'ia' ? 'atendimento com IA' : c.nome.toLowerCase()
  const mensagem = `Oi, Vinicius! Vi seus trabalhos de ${nome} e quero conversar sobre o meu.`
  const corte = quantosAVista(c.trabalhos.length)
  const aVista = c.trabalhos.slice(0, corte)
  const resto = c.trabalhos.slice(corte)
  const convite = `<section class="duvida">
      <p>Seu caso não está aqui? Me conta em duas linhas o que você precisa. Eu digo se já fiz parecido e por onde começar.</p>
      ${botaoFalar(mensagem, 'btn', 'data-fala')}
    </section>`
  // "Ver todos" abre o resto na mesma página, sem navegar e sem script: é um <details>.
  const verTodos = resto.length
    ? `
    <details class="mais">
      <summary><span class="btn btn-borda">Ver todos os ${c.trabalhos.length} trabalhos</span></summary>
      <ul class="obras" aria-label="Mais trabalhos de ${esc(nome)}">
${resto.map(cartao).join('\n')}
      </ul>
    </details>`
    : ''
  return `${cabeca({
    titulo: `${c.nome} · Vinicius Candido`,
    descricao: c.descricao,
    caminho: c.href,
    imagem: `${c.href}og.png`,
    altDaImagem: `Trabalhos de ${nome} de Vinicius Candido`,
  })}
<body class="com-barra">
${cabecalho('../', 'true')}
<main id="conteudo" class="wrap">
  <!-- Página montada por src/trabalhos/paginas.ts (npm run trabalhos). Não edite à mão: mude categorias.ts. -->
  <section class="topo topo-cat">
    <h1>${esc(c.nome)}</h1>
    <p class="topo-lede">${esc(c.resolve)} ${esc(composicaoDaCategoria(c))}</p>
    ${botaoFalar(mensagem, 'btn', 'data-fala')}
  </section>
  ${barraDosTipos(c.id)}
  ${filtroPorTipo(c.trabalhos)}<ul class="obras" aria-label="Trabalhos de ${esc(nome)}">
${aVista.map(cartao).join('\n')}
  </ul>${verTodos}${avaliacoes(c)}
  ${convite}
  ${NOTA}
</main>
${rodape('../../')}
${botaoFalar(mensagem, 'btn btn-tinta fala-fixa', 'data-flutuante')}
<script>
${SCRIPT_MENU}${SCRIPT_DOS_TIPOS}</script>
<script>
// O convite preso no pé do celular some enquanto outro botão de conversa da página está à vista.
(function(){var f=document.querySelector('.fala-fixa'),a=document.querySelectorAll('[data-fala]');if(!f||!('IntersectionObserver' in window))return;
var v=new Set(),o=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?v.add(e.target):v.delete(e.target)});f.dataset.some=v.size?'true':'false'},{threshold:.5});
a.forEach(function(e){o.observe(e)})})();
${filtroPorTipo(c.trabalhos) ? SCRIPT_DO_FILTRO : ''}</script>
${medicao(`trabalhos-${c.id}`)}
</body>
</html>
`
}

/**
 * Monta todas as páginas que este módulo governa: as portas e uma página por categoria.
 *
 * @returns cada página com o caminho do arquivo em public/.
 */
export function montarPaginas(): PaginaMontada[] {
  return [
    { arquivo: 'public/trabalhos/index.html', html: montarVitrine() },
    ...CATEGORIAS_COM_PAGINA.map((c) => ({ arquivo: `public${c.href}index.html`, html: montarCategoria(c) })),
  ]
}
