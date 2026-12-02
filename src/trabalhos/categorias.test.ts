// Guarda de /trabalhos/ por categoria (02/12/2026). As páginas são HTML estático; este teste confere os dois lados:
// o mapa de src/trabalhos/categorias.ts e o que está escrito em public/trabalhos/.
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { SECOES } from '../components/Cabecalho'
import { DEPOIMENTOS, NOME_PECAS, PECAS, PERFIL_99 } from '../home/conteudo'
import {
  CATEGORIAS, FORA_DAS_PAGINAS, MAXIMO_POR_CATEGORIA, MINIMO_POR_CATEGORIA, ROTULO_DA_ORIGEM,
  avaliacoesDaCategoria, contagemDaPorta,
} from './categorias'

/** Tira as tags e junta os espaços, para comparar o texto que a pessoa lê. */
const texto = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

/** Página estática de um endereço do site (ex.: "/trabalhos/sistema/"). */
const arquivoDe = (href: string) => `public${href}index.html`

/** As 12 peças de vídeo que /trabalhos/ mostrava até 02/12/2026, além das dez de `PECAS`. */
const VIDEOS_DE_ANTES = [
  'viveras-life', 'match5', 'acervo-da-familia', 'seu-buscador', 'reel-sainte-chapelle', 'casa-norte',
  'assinatura-padaria', 'reels-pilates', 'anuncio-app-lembrina', 'anuncio-temagente', 'documentario-rio-saara',
  'tutorial-petshop',
]

const portas = readFileSync('public/trabalhos/index.html', 'utf8')
const folha = readFileSync('public/trabalhos/trabalhos.css', 'utf8')
/** Categorias cuja página este módulo governa (a de vídeo e arte é /trabalhos/criativo/, que já existia). */
const prontas = CATEGORIAS.filter((c) => c.pronta && c.id !== 'video')

describe('mapa das categorias', () => {
  it('são cinco portas, com o nome que o cliente procura, na ordem da página', () => {
    expect(CATEGORIAS.map((c) => c.nome)).toEqual([
      'Atendimento com IA', 'Loja e catálogo', 'Sistema e painel', 'Site e página', 'Vídeo e arte',
    ])
    expect(new Set(CATEGORIAS.map((c) => c.href)).size).toBe(5)
  })
  it('cada um dos 22 trabalhos de antes está em uma categoria só', () => {
    const mapeados = [...CATEGORIAS.flatMap((c) => c.trabalhos.map((t) => t.slug)), ...FORA_DAS_PAGINAS.map((f) => f.slug)]
    expect(new Set(mapeados).size, 'trabalho repetido em duas categorias').toBe(mapeados.length)
    for (const slug of [...PECAS.map((p) => p.slug), ...VIDEOS_DE_ANTES]) expect(mapeados, slug).toContain(slug)
  })
  it('cada página mostra de três a cinco trabalhos', () => {
    for (const c of CATEGORIAS.filter((x) => x.id !== 'video')) {
      expect(c.trabalhos.length, c.id).toBeGreaterThanOrEqual(MINIMO_POR_CATEGORIA)
      expect(c.trabalhos.length, c.id).toBeLessThanOrEqual(MAXIMO_POR_CATEGORIA)
    }
  })
  it('trabalho de cliente vem na frente dos exemplos', () => {
    for (const c of CATEGORIAS) {
      const origens = c.trabalhos.map((t) => t.origem)
      const primeiroQueNaoE = origens.findIndex((o) => o !== 'cliente')
      if (primeiroQueNaoE !== -1) expect(origens.slice(primeiroQueNaoE), c.id).not.toContain('cliente')
    }
  })
  it('todo trabalho tem miniatura, e o que mora no site tem página', () => {
    for (const t of CATEGORIAS.flatMap((c) => c.trabalhos)) {
      expect(existsSync(`public/trabalhos/img/mini/${t.slug}.webp`), t.slug).toBe(true)
      if (t.href.startsWith('/')) expect(existsSync(arquivoDe(t.href)), t.href).toBe(true)
    }
  })
  it('a peça que a cliente não aprovou não entra em lugar nenhum', () => {
    const tudo = JSON.stringify(CATEGORIAS) + portas + prontas.map((c) => readFileSync(arquivoDe(c.href), 'utf8')).join('')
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
})

describe('/trabalhos/ é a página de portas', () => {
  const links = [...portas.matchAll(/<a class="porta porta-(tinta|papel|sol)" href="([^"]+)">(.*?)<\/a>/gs)]
  it('tem uma porta por categoria, na ordem, com nome, linha e contagem', () => {
    expect(links.map((m) => m[2])).toEqual(CATEGORIAS.map((c) => c.href))
    CATEGORIAS.forEach((c, i) => {
      const dentro = texto(links[i][3])
      expect(dentro, c.id).toBe(`${c.nome} ${c.resolve} ${contagemDaPorta(c)}`)
    })
  })
  it('cada porta mostra as três miniaturas da categoria, que existem', () => {
    CATEGORIAS.forEach((c, i) => {
      const minis = [...links[i][3].matchAll(/<img src="\/trabalhos\/img\/mini\/([^"]+)\.webp"/g)].map((m) => m[1])
      expect(minis, c.id).toEqual([...c.miniaturas])
      for (const m of minis) expect(existsSync(`public/trabalhos/img/mini/${m}.webp`), m).toBe(true)
    })
  })
  it('a porta de vídeo e arte conta o que a página de criativo mostra', () => {
    const criativo = readFileSync('public/trabalhos/criativo/index.html', 'utf8')
    const [deCliente, inventadas] = criativo.split('marca inventada, feita do zero')
    const conta = (html: string) => (html.match(/<a class="peca[ "]/g) ?? []).length
    const video = CATEGORIAS.find((c) => c.id === 'video')
    expect(video?.contagem).toBe(`${conta(deCliente) + conta(inventadas)} vídeos, ${conta(deCliente)} de cliente`)
  })
  it('nada depende de animação de rolagem para aparecer', () => {
    for (const html of [portas, ...prontas.map((c) => readFileSync(arquivoDe(c.href), 'utf8'))]) {
      expect(html).not.toMatch(/class="[^"]*\brv\b/)
      expect(html).not.toContain('loading="lazy"')
    }
    expect(folha).not.toMatch(/\.(porta|cartao|avaliacao)[^{}]*\{[^}]*opacity:\s*0/)
  })
  it('o link antigo com âncora abre a peça, para as dez de PECAS', () => {
    const lista = /var p=(\[[^\]]+\])/.exec(portas)?.[1] ?? '[]'
    expect(JSON.parse(lista)).toEqual(PECAS.map((p) => p.slug))
  })
  it('tem o convite para conversar', () => {
    expect(texto(portas)).toContain('Falar com o Vinicius')
    expect(portas).toMatch(/href="https:\/\/wa\.me\/\d+\?text=/)
  })
  // Prévia de 02/12/2026: só "Sistema e painel" tem página. Antes de publicar, as outras três precisam existir.
  it.todo('toda porta leva a uma página que existe (faltam /trabalhos/ia/, /trabalhos/loja/ e /trabalhos/site/)')
})

describe.each(prontas)('página da categoria $nome', (categoria) => {
  const pagina = readFileSync(arquivoDe(categoria.href), 'utf8')
  const cartoes = [...pagina.matchAll(/<article class="cartao" id="([^"]+)">(.*?)<\/article>/gs)]
  it('mostra os trabalhos do mapa, na ordem', () => {
    expect(cartoes.map((m) => m[1])).toEqual(categoria.trabalhos.map((t) => t.slug))
    expect(texto(pagina)).toContain(categoria.resolve)
    expect(pagina).toContain(`<h1>${categoria.nome}</h1>`)
  })
  it('cada cartão tem miniatura, origem marcada, nome, a linha do problema e um botão só, que abre o trabalho', () => {
    categoria.trabalhos.forEach((t, i) => {
      const html = cartoes[i][2]
      expect(html, t.slug).toContain(`<img src="/trabalhos/img/mini/${t.slug}.webp"`)
      expect(html, t.slug).toContain(`<span class="selo selo-${t.origem}">${ROTULO_DA_ORIGEM[t.origem]}</span> ${t.ramo}`)
      expect(html, t.slug).toContain(`<h2>${t.nome}</h2>`)
      expect(html, t.slug).toContain(`<p class="cartao-linha">${t.linha}</p>`)
      const botoes = [...html.matchAll(/<a class="btn abre" href="([^"]+)"[^>]*>([^<]+)</g)]
      // O botão estica sobre o cartão inteiro (.abre::after): miniatura, nome e texto abrem o mesmo lugar.
      expect(botoes.map((b) => [b[1], b[2]]), t.slug).toEqual([[t.href, t.botao]])
      expect((html.match(/<a\b/g) ?? []).length, t.slug).toBe(1)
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
    const bloco = pagina.slice(pagina.indexOf('<ul class="avaliacoes"'), pagina.indexOf('</ul>', pagina.indexOf('<ul class="avaliacoes"')))
    const frases = [...bloco.matchAll(/<blockquote><p>([^<]+)<\/p><\/blockquote>/g)].map((m) => m[1])
    const esperadas = avaliacoesDaCategoria(categoria)
    expect(frases).toEqual(esperadas.map((a) => a.frase))
    for (const a of esperadas) expect(texto(bloco)).toContain(`Nota ${a.nota} ${a.projeto} ${a.quando} Avaliação no 99Freelas`)
    expect(bloco).not.toContain('<a ')
    expect(pagina.slice(pagina.indexOf('<main'), pagina.indexOf('</main>'))).not.toContain(PERFIL_99)
  })
  it('o menu é o do site, e a volta leva às portas', () => {
    const nav = pagina.slice(pagina.indexOf('<nav'), pagina.indexOf('</nav>'))
    const itens = [...nav.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map((m) => [m[1], m[2]])
    expect(itens).toEqual([['../', NOME_PECAS], ['../../#/projetos', 'Projetos'], ...SECOES.map((s) => [`../../#${s.id}`, s.rotulo])])
    expect(pagina).toContain('<a class="volta" href="../">')
  })
  it('usa a folha de estilo das portas e marca a página no Clarity', () => {
    expect(pagina).toContain('<link rel="stylesheet" href="/trabalhos/trabalhos.css">')
    expect(pagina).toContain(`clarity("set","pagina","trabalhos-${categoria.id}")`)
  })
})
