// Monta o HTML de /trabalhos/ (as portas) e de cada página de categoria (02/12/2026).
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
  CATEGORIAS, CATEGORIAS_COM_PAGINA, MAXIMO_VISIVEL, ROTULO_DA_ORIGEM,
  avaliacoesDaCategoria, composicaoDaCategoria, contagemDaPorta, type Categoria, type Trabalho,
} from './categorias'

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
    `<li><a href="${paraHome}#/projetos">Projetos</a></li>`,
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
      <p>Vinicius Candido, 2026. Marcas e logos são das próprias empresas. Os exemplos usam dados fictícios. Ilustrações geradas com IA e editadas por Vinicius Candido.</p>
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

/** Fundo de cada porta, na ordem: tinta, papel e sol, como as capas do mural da home. */
const FUNDO_DA_PORTA: Record<Categoria['id'], 'tinta' | 'papel' | 'sol'> = { ia: 'tinta', loja: 'papel', sistema: 'sol', site: 'papel', ux: 'tinta', video: 'sol', arte: 'papel' }

/** Uma porta: o link inteiro, com nome, linha, contagem e a pilha de três telas. */
function porta(c: Categoria): string {
  // A de arte é larga e mostra a imagem alta: pede a capa grande nas telas que precisam.
  const grande = (m: string) => (c.id === 'arte' ? ` srcset="/trabalhos/img/mini/${m}.webp 480w, /trabalhos/img/${m}.jpg 1000w" sizes="(min-width:1100px) 720px, 104px"` : '')
  const pilha = c.miniaturas.map((m) => `<img src="/trabalhos/img/mini/${m}.webp"${grande(m)} width="480" height="300" alt="" decoding="async">`).join('')
  return `      <li${c.id === 'arte' ? ' class="larga"' : ''}><a class="porta porta-${FUNDO_DA_PORTA[c.id]}" href="${c.href}">
        <div class="porta-texto">
          <h2 class="porta-nome"><span>${esc(c.nome)}</span></h2>
          <p class="porta-resolve">${esc(c.resolve)}</p>
          <p class="porta-conta">${esc(contagemDaPorta(c))}</p>
        </div>
        <div class="porta-pilha" aria-hidden="true">${pilha}</div>
      </a></li>`
}

/** Nome das categorias numa frase ("atendimento com IA, loja e catálogo, ... e vídeo e arte" vira lista com ponto). */
function listaDeCategorias(): string {
  return CATEGORIAS.map((c) => (c.id === 'ia' ? 'atendimento com IA' : c.nome.toLowerCase())).join(', ')
}

/**
 * Monta /trabalhos/: a página de portas, uma por categoria.
 *
 * @returns o HTML inteiro da página.
 */
export function montarPortas(): string {
  const pecas = JSON.stringify(PECAS.map((p) => p.slug))
  return `${cabeca({
    titulo: `${NOME_TRABALHOS} por categoria · Vinicius Candido`,
    descricao: `Trabalhos de Vinicius Candido por categoria: ${listaDeCategorias()}. Em cada uma, trabalhos feitos para clientes e exemplos para abrir e testar.`,
    caminho: '/trabalhos/',
    imagem: '/trabalhos/og.png',
    altDaImagem: 'As categorias de trabalho de Vinicius Candido, com telas de exemplo',
  })}
<body>
${cabecalho('./', 'page')}
<main id="conteudo" class="wrap">
  <!-- Página montada por src/trabalhos/paginas.ts (npm run trabalhos). Não edite à mão: mude categorias.ts. -->
  <section class="topo">
    <h1>Escolha o que você precisa</h1>
    <p class="topo-lede">Sete tipos de trabalho. Em cada um, o que já fiz para cliente e exemplos para você abrir e testar.</p>
  </section>
  <nav aria-label="Trabalhos por categoria">
    <ul class="portas">
${CATEGORIAS.map(porta).join('\n')}
    </ul>
  </nav>
  <section class="duvida">
    <p>Não sabe em qual tipo o seu projeto entra? Me conta em duas linhas o que você precisa.</p>
    ${botaoFalar('Oi, Vinicius! Vi seus trabalhos e não sei em qual tipo o meu projeto entra.', 'btn', 'data-fala')}
  </section>
  ${NOTA}
</main>
${rodape('../')}
<script>
${SCRIPT_MENU}</script>
<script>
// Link antigo com âncora (/trabalhos/#<peça>) levava ao cartão; a página virou portas, então abre a peça direto.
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
 * Um cartão baixo: miniatura, selo de origem, nome, a linha do problema e o botão que abre o cartão inteiro.
 * 08/12/2026, dono: no celular a versão alta numa coluna de 112 px deixava o aparelho "comprido". Agora o cartão
 * empilha e a miniatura de 480 x 300 vai inteira em cima do texto, igual no PC. Antes (07/12): `<source>` com a
 * versão alta (`<slug>-alto.webp`) até 899 px.
 */
function cartao(t: Trabalho, grande = false): string {
  const externo = !t.href.startsWith('/')
  const alvo = externo ? ' target="_blank" rel="noopener"' : ''
  const foco = t.foco === 'centro' ? ' class="foco-centro"' : ''
  return `      <li${t.tipo ? ` data-tipo="${ancoraDoTipo(t.tipo)}"` : ''}><article class="cartao" id="${t.slug}">
        <div class="cartao-img"><picture><img src="/trabalhos/img/mini/${t.slug}.webp"${grande ? ` srcset="/trabalhos/img/mini/${t.slug}.webp 480w, /trabalhos/img/${t.slug}.jpg 1000w" sizes="(min-width:900px) 600px, 94vw"` : ''} width="480" height="300" alt="${esc(t.alt)}" decoding="async"${foco}></picture></div>
        <div class="cartao-corpo">
          <p class="origem"><span class="selo selo-${t.origem}">${ROTULO_DA_ORIGEM[t.origem]}</span> ${esc(t.ramo)}</p>
          <h2>${esc(t.nome)}</h2>
          <p class="cartao-linha">${esc(t.linha)}</p>
          <a class="btn abre" href="${t.href}"${alvo}>${esc(t.botao)}<span class="sr">: ${esc(t.nome)}${externo ? ' (abre em nova aba)' : ''}</span></a>
        </div>
      </article></li>`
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
  const aVista = c.trabalhos.slice(0, MAXIMO_VISIVEL)
  const resto = c.trabalhos.slice(MAXIMO_VISIVEL)
  // O convite fecha a grade. Com número ímpar de cartões e nada em "Ver todos", ele ocupa o quadro que sobraria
  // vazio; nos outros casos vira uma faixa na largura inteira, depois de todos os cartões.
  const emQuadro = aVista.length % 2 === 1 && resto.length === 0
  const convite = `<section class="cartao cartao-fala${emQuadro ? '' : ' cartao-fala-larga'}">
        <div>
          <h2>Seu caso não está aqui?</h2>
          <p class="cartao-linha">Me conta em duas linhas o que você precisa. Eu digo se já fiz parecido e por onde começar.</p>
        </div>
        ${botaoFalar(mensagem, 'btn btn-tinta', 'data-fala')}
      </section>`
  // "Ver todos" abre o resto na mesma página, sem navegar e sem script: é um <details>.
  const verTodos = resto.length
    ? `
    <details class="mais">
      <summary><span class="btn btn-borda">Ver todos os ${c.trabalhos.length} trabalhos</span></summary>
      <ul class="cartoes" aria-label="Mais trabalhos de ${esc(nome)}">
${resto.map((t) => cartao(t, c.id === 'arte')).join('\n')}
      </ul>
    </details>`
    : ''
  const temAvaliacao = c.avaliacoes.length > 0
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
  <div class="cat${temAvaliacao ? '' : ' cat-sem-avaliacao'}">
    <section class="cat-intro">
      <a class="volta" href="../"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Todas as categorias</a>
      <h1>${esc(c.nome)}</h1>
      <p class="cat-lede">${esc(c.resolve)} ${esc(composicaoDaCategoria(c))}</p>
      ${botaoFalar(mensagem, 'btn', 'data-fala')}
    </section>
    <div class="cat-cartoes">
    ${filtroPorTipo(c.trabalhos)}<ul class="cartoes${c.id === 'arte' ? ' cartoes-arte' : ''}" aria-label="Trabalhos de ${esc(nome)}">
${aVista.map((t) => cartao(t, c.id === 'arte')).join('\n')}${emQuadro ? `\n      <li>${convite}</li>` : ''}
    </ul>${verTodos}${emQuadro ? '' : `\n      ${convite}`}
    </div>${avaliacoes(c)}
  </div>
  ${NOTA}
</main>
${rodape('../../')}
${botaoFalar(mensagem, 'btn btn-tinta fala-fixa', 'data-flutuante')}
<script>
${SCRIPT_MENU}</script>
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
    { arquivo: 'public/trabalhos/index.html', html: montarPortas() },
    ...CATEGORIAS_COM_PAGINA.map((c) => ({ arquivo: `public${c.href}index.html`, html: montarCategoria(c) })),
  ]
}
