// Guarda de /trabalhos/ por categoria (02/12/2026). O mapa mora em src/trabalhos/categorias.ts, quem monta o HTML é
// src/trabalhos/paginas.ts e `npm run trabalhos` grava em public/trabalhos/. Este teste confere o mapa, o que as
// páginas mostram e se o que está gravado é o que o módulo monta hoje.
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { lerCabeca } from '../../scripts/seo/jsonld.ts'
import { SECOES } from '../components/Cabecalho'
import { DEPOIMENTOS, NOME_TRABALHOS, PECAS, PERFIL_99 } from '../home/conteudo'
import {
  CATEGORIAS, CATEGORIAS_COM_PAGINA, MAXIMO_VISIVEL, MINIMO_POR_CATEGORIA, ROTULO_DA_ORIGEM, quantosAVista,
  avaliacoesDaCategoria, composicaoDaCategoria, contagemDaPorta,
} from './categorias'
import { montarPaginas } from './paginas'

/** Tira as tags e junta os espaços, para comparar o texto que a pessoa lê. */
const texto = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

/** Página estática de um endereço do site (ex.: "/trabalhos/sistema/"). */
const arquivoDe = (href: string) => `public${href}index.html`

/** As 11 peças de vídeo que /trabalhos/ mostrava até 02/12/2026, além das dez de `PECAS`. */
const VIDEOS_DE_ANTES = [
  'viveras-life', 'acervo-da-familia', 'seu-buscador', 'reel-sainte-chapelle', 'casa-norte',
  'assinatura-padaria', 'reels-pilates', 'anuncio-app-lembrina', 'anuncio-temagente', 'documentario-rio-saara',
  'tutorial-petshop',
]

const portas = readFileSync('public/trabalhos/index.html', 'utf8')
const folha = readFileSync('public/trabalhos/trabalhos.css', 'utf8')

describe('mapa das categorias', () => {
  it('são nove portas, com o nome que o cliente procura, na ordem da página', () => {
    expect(CATEGORIAS.map((c) => c.nome)).toEqual([
      'Atendimento com IA', 'Loja e catálogo', 'Sistema e painel', 'Site e página', 'UI/UX', 'Redes sociais', 'Logo e marca',
      'Vídeo', 'Arte e design',
    ])
    expect(CATEGORIAS.map((c) => c.href)).toEqual([
      '/trabalhos/ia/', '/trabalhos/loja/', '/trabalhos/sistema/', '/trabalhos/site/', '/trabalhos/ui-ux/',
      '/trabalhos/redes/', '/trabalhos/marca/', '/trabalhos/criativo/', '/trabalhos/arte/',
    ])
  })
  it('cada um dos 21 trabalhos de antes está em uma categoria só', () => {
    const mapeados = CATEGORIAS.flatMap((c) => c.trabalhos.map((t) => t.slug))
    expect(new Set(mapeados).size, 'trabalho repetido em duas categorias').toBe(mapeados.length)
    for (const slug of [...PECAS.map((p) => p.slug), ...VIDEOS_DE_ANTES]) expect(mapeados, slug).toContain(slug)
  })
  it('toda categoria tem pelo menos três trabalhos, com os de cliente na frente', () => {
    for (const c of CATEGORIAS) {
      expect(c.trabalhos.length, c.id).toBeGreaterThanOrEqual(MINIMO_POR_CATEGORIA)
      const origens = c.trabalhos.map((t) => t.origem)
      const primeiroQueNaoE = origens.findIndex((o) => o !== 'cliente')
      if (primeiroQueNaoE !== -1) expect(origens.slice(primeiroQueNaoE), c.id).not.toContain('cliente')
    }
  })
  it('todo trabalho tem capa e miniatura, e o que mora no site tem página', () => {
    for (const t of CATEGORIAS.flatMap((c) => c.trabalhos)) {
      expect(existsSync(`public/trabalhos/img/${t.slug}.jpg`), t.slug).toBe(true)
      expect(existsSync(`public/trabalhos/img/mini/${t.slug}.webp`), t.slug).toBe(true)
      // 07/12/2026: a versão alta do cartão no celular (scripts/compor-miniaturas.py).
      // 08/12/2026: a versão alta saiu do celular (o cartão empilha com a de 480 x 300).
      if (t.href.startsWith('/')) expect(existsSync(arquivoDe(t.href)), t.href).toBe(true)
      else expect(t.href, t.slug).toMatch(/^https:\/\//)
    }
  })
  // Dono, 07/12/2026: Viveras Life e Style Home entram pela prévia. Antes o teste barrava também
  // /viveras-previa|stylehome/; a peça que a cliente não aprovou continua fora.
  it('a peça que a cliente não aprovou fica de fora', () => {
    const tudo = JSON.stringify(CATEGORIAS) + montarPaginas().map((p) => p.html).join('')
    expect(tudo).not.toMatch(/tatiane|Colagem em movimento/i)
  })
  it('a avaliação de cada categoria existe nos depoimentos da home', () => {
    for (const c of CATEGORIAS) {
      expect(c.avaliacoes.length, c.id).toBeLessThanOrEqual(2)
      expect(avaliacoesDaCategoria(c).map((a) => a.frase), c.id).toEqual(
        c.avaliacoes.map((a) => DEPOIMENTOS.find((d) => d.projeto === a.projeto)?.frase),
      )
    }
  })
  it('a linha de abertura diz do que a categoria é feita', () => {
    const de = (id: string) => composicaoDaCategoria(CATEGORIAS.find((c) => c.id === id)!)
    expect(de('ia')).toBe('Um trabalho de cliente, dois exemplos e um produto próprio para abrir e ver.')
    expect(de('sistema')).toBe('Catorze exemplos para abrir e ver.')
    // A conta por extenso acompanha a categoria: passou de dez em 15/12/2026.
    for (const c of CATEGORIAS) expect(composicaoDaCategoria(c), c.id).not.toMatch(/undefined/i)
    expect(de('ux')).toBe('Três trabalhos de cliente para abrir e ver.')
  })
})

describe('páginas gravadas', () => {
  // Mudou categorias.ts ou paginas.ts e esqueceu de rodar `npm run trabalhos`: este teste avisa.
  it.each(montarPaginas())('$arquivo é o que o módulo monta hoje', ({ arquivo, html }) => {
    expect(existsSync(arquivo), `${arquivo} não existe: rode npm run trabalhos`).toBe(true)
    expect(readFileSync(arquivo, 'utf8') === html, `${arquivo} está fora de dia: rode npm run trabalhos`).toBe(true)
  })
  it('toda porta leva a uma página que existe', () => {
    for (const c of CATEGORIAS) expect(existsSync(arquivoDe(c.href)), c.href).toBe(true)
    expect(montarPaginas().map((p) => p.arquivo)).toEqual(['public/trabalhos/index.html', ...CATEGORIAS_COM_PAGINA.map((c) => arquivoDe(c.href))])
  })
  it('cada página tem título, descrição, endereço canônico e imagem próprios, que existem', () => {
    const cabecas = montarPaginas().map((p) => ({ arquivo: p.arquivo, ...lerCabeca(p.html)! }))
    for (const campo of ['titulo', 'descricao', 'canonica', 'imagem'] as const) {
      expect(new Set(cabecas.map((c) => c[campo])).size, campo).toBe(cabecas.length)
    }
    for (const c of cabecas) {
      expect(c.canonica, c.arquivo).toBe(`https://vlfcandido.github.io/${c.arquivo.replace(/^public\/|index\.html$/g, '')}`)
      expect(c.descricao.length, c.arquivo).toBeGreaterThan(100)
      expect(c.descricao.length, c.arquivo).toBeLessThanOrEqual(220)
      expect(existsSync(`public${new URL(c.imagem!).pathname}`), c.imagem!).toBe(true)
      expect(c.titulo, c.arquivo).not.toMatch(/Experimente ao vivo/)
    }
  })
  it('nada depende de animação de rolagem para aparecer', () => {
    for (const { html } of montarPaginas()) {
      expect(html).not.toMatch(/class="[^"]*\brv\b/)
      expect(html).not.toContain('loading="lazy"')
    }
    expect(folha).not.toMatch(/\.(porta|cartao|avaliacao)[^{}]*\{[^}]*opacity:\s*0/)
  })
  it('o menu é o do site e não fala mais em "Experimente ao vivo"', () => {
    for (const { arquivo, html } of montarPaginas()) {
      const nav = html.slice(html.indexOf('<nav id="cab-nav"'), html.indexOf('</nav>'))
      const rotulos = [...nav.matchAll(/<a href="[^"]+"[^>]*>([^<]+)<\/a>/g)].map((m) => m[1])
      expect(rotulos, arquivo).toEqual([NOME_TRABALHOS, 'Projetos', ...SECOES.map((s) => s.rotulo)])
      expect(html, arquivo).not.toContain('Experimente ao vivo')
    }
  })
})

describe('/trabalhos/ é a página de portas', () => {
  const links = [...portas.matchAll(/<a class="porta porta-(tinta|papel|sol)" href="([^"]+)">(.*?)<\/a>/gs)]
  it('tem uma porta por categoria, na ordem, com nome, linha e contagem', () => {
    expect(links.map((m) => m[2])).toEqual(CATEGORIAS.map((c) => c.href))
    CATEGORIAS.forEach((c, i) => expect(texto(links[i][3]), c.id).toBe(`${c.nome} ${c.resolve} ${contagemDaPorta(c)}`))
  })
  it('cada porta mostra três miniaturas de trabalhos da própria categoria', () => {
    CATEGORIAS.forEach((c, i) => {
      const minis = [...links[i][3].matchAll(/<img src="\/trabalhos\/img\/mini\/([^"]+)\.webp"/g)].map((m) => m[1])
      expect(minis, c.id).toEqual([...c.miniaturas])
      for (const m of minis) expect(c.trabalhos.map((t) => t.slug), `${c.id}: ${m}`).toContain(m)
    })
  })
  it('a porta de vídeo e arte conta o que a página de criativo mostra', () => {
    // O destaque e a vitrine do topo repetem peças que já têm cartão na seção: não entram na conta.
    const criativo = readFileSync('public/trabalhos/criativo/index.html', 'utf8').replace(/<article class="peca destaque">[\s\S]*?<\/article>/, '').replace(/<section class="melhores"[\s\S]*?<\/section>/, '')
    const conta = (trecho: RegExp) => (criativo.match(trecho) ?? []).length
    const video = CATEGORIAS.find((c) => c.id === 'video')
    expect(video?.contagem).toBe(`${conta(/<article class="peca[ "]/g)} vídeos, ${conta(/class="selo selo-cliente"/g)} de cliente`)
  })
  it('o link antigo com âncora abre a peça, para as dez de PECAS', () => {
    const lista = /var p=(\[[^\]]+\])/.exec(portas)?.[1] ?? '[]'
    expect(JSON.parse(lista)).toEqual(PECAS.map((p) => p.slug))
  })
  it('tem o convite para conversar', () => {
    expect(texto(portas)).toContain('Falar com o Vinicius')
    expect(portas).toMatch(/href="https:\/\/wa\.me\/\d+\?text=/)
  })
})

describe.each(CATEGORIAS_COM_PAGINA)('página da categoria $nome', (categoria) => {
  const pagina = readFileSync(arquivoDe(categoria.href), 'utf8')
  const cartoes = [...pagina.matchAll(/<article class="cartao" id="([^"]+)">(.*?)<\/article>/gs)]
  it('mostra todos os trabalhos do mapa, na ordem, com até seis à vista e o resto em "Ver todos"', () => {
    expect(cartoes.map((m) => m[1])).toEqual(categoria.trabalhos.map((t) => t.slug))
    expect(pagina).toContain(`<h1>${categoria.nome}</h1>`)
    expect(texto(pagina)).toContain(`${categoria.resolve} ${composicaoDaCategoria(categoria)}`)
    const [aVista, resto = ''] = pagina.split('<details class="mais">')
    const ids = (html: string) => [...html.matchAll(/<article class="cartao" id="([^"]+)">/g)].map((m) => m[1])
    expect(ids(aVista)).toEqual(categoria.trabalhos.slice(0, quantosAVista(categoria.trabalhos.length)).map((t) => t.slug))
    expect(ids(resto)).toEqual(categoria.trabalhos.slice(quantosAVista(categoria.trabalhos.length)).map((t) => t.slug))
    if (categoria.trabalhos.length > MAXIMO_VISIVEL + 1) expect(texto(resto)).toContain(`Ver todos os ${categoria.trabalhos.length} trabalhos`)
    else expect(pagina).not.toContain('Ver todos')
  })
  it('cada cartão tem miniatura, origem marcada, nome, a linha do problema e um botão só, que abre o trabalho', () => {
    categoria.trabalhos.forEach((t, i) => {
      const html = cartoes[i][2]
      expect(html, t.slug).toContain(`<img src="/trabalhos/img/mini/${t.slug}.webp"`)
      expect(html, t.slug).toContain(`<span class="selo selo-${t.origem}">${ROTULO_DA_ORIGEM[t.origem]}</span> ${t.ramo}`)
      expect(html, t.slug).toContain(`<h2>${t.nome}</h2>`)
      expect(html, t.slug).toContain(`<p class="cartao-linha">${t.linha}</p>`)
      const botoes = [...html.matchAll(/<a class="btn abre" href="([^"]+)"([^>]*)>([^<]+)</g)]
      // O botão estica sobre o cartão inteiro (.abre::after): miniatura, nome e texto abrem o mesmo lugar.
      expect(botoes.map((b) => [b[1], b[3]]), t.slug).toEqual([[t.href, t.botao]])
      expect((html.match(/<a\b/g) ?? []).length, t.slug).toBe(1)
      // Site de cliente abre em outra aba; o que mora no site abre na mesma.
      expect(botoes[0][2].includes('target="_blank"'), t.slug).toBe(!t.href.startsWith('/'))
    })
    expect(folha).toMatch(/\.abre::after\{content:"";position:absolute;inset:0/)
  })
  it('tem "Falar com o Vinicius" no topo, no fim da grade e preso no pé do celular', () => {
    const convites = [...pagina.matchAll(/<a class="btn[^"]*" href="https:\/\/wa\.me\/[^"]+"[^>]*>.*?<\/a>/gs)].map((m) => texto(m[0]))
    expect(convites).toHaveLength(3)
    for (const c of convites) expect(c).toMatch(/^Falar com o Vinicius/)
    expect(pagina).toContain('class="btn btn-tinta fala-fixa"')
  })
  it('as avaliações do 99 saem como o cliente escreveu, com nota e selo, sem link para o perfil', () => {
    const esperadas = avaliacoesDaCategoria(categoria)
    const inicio = pagina.indexOf('<ul class="avaliacoes"')
    if (!esperadas.length) {
      // Sem avaliação que caiba, o lugar fica vazio: nenhuma frase emprestada de outra categoria.
      expect(inicio).toBe(-1)
      expect(pagina).toContain('class="cat cat-sem-avaliacao"')
      return
    }
    const bloco = pagina.slice(inicio, pagina.indexOf('</ul>', inicio))
    const frases = [...bloco.matchAll(/<blockquote><p>([^<]+)<\/p><\/blockquote>/g)].map((m) => m[1])
    expect(frases).toEqual(esperadas.map((a) => a.frase))
    for (const a of esperadas) expect(texto(bloco)).toContain(`Nota ${a.nota} ${a.projeto} ${a.quando} Avaliação no 99Freelas`)
    expect(bloco).not.toContain('<a ')
    expect(pagina.slice(pagina.indexOf('<main'), pagina.indexOf('</main>'))).not.toContain(PERFIL_99)
  })
  it('a volta leva às portas e a página leva o próprio nome no Clarity', () => {
    expect(pagina).toContain('<a class="volta" href="../">')
    expect(pagina).toContain(`clarity("set","pagina","trabalhos-${categoria.id}")`)
    expect(pagina).toContain('<link rel="stylesheet" href="/trabalhos/trabalhos.css">')
  })
})
