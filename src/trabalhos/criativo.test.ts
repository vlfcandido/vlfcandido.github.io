// Guarda de /trabalhos/criativo/ por tipo de pedido (10/12/2026). O mapa mora em criativo.ts, quem monta o HTML é
// criativo-paginas.ts e `npm run trabalhos` grava em public/trabalhos/criativo/.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { lerCabeca } from '../../scripts/seo/jsonld.ts'
import { encontrarTermosProibidos } from '../lib/termos-proibidos'
import { MAXIMO_POR_SECAO, MELHORES, PECA_EM_DESTAQUE, SECOES_DE_VIDEO, contagemDosVideos, pecasDeVideo, secoesNoAr, type SecaoDeVideo } from './criativo'
import { montarPaginasDeVideo, montarSecao } from './criativo-paginas'

const PASTA = 'public/trabalhos/criativo'
const indice = readFileSync(`${PASTA}/index.html`, 'utf8')
const pecas = pecasDeVideo()

/** Os 13 vídeos que a página já mostrava antes da divisão por tipo. */
const DE_ANTES = [
  'viveras-life', 'acervo-da-familia', 'seu-buscador', 'reel-sainte-chapelle', 'tm-engenharia', 'casa-norte',
  'assinatura-padaria', 'reels-pilates', 'anuncio-app-lembrina', 'ugc-lume-skin', 'documentario-rio-saara',
  'tutorial-petshop', 'anuncio-temagente',
]

describe('mapa dos vídeos por tipo', () => {
  it('as âncoras não mudam: as propostas apontam para elas', () => {
    expect(SECOES_DE_VIDEO.map((s) => s.id)).toEqual([
      'tiktok-shop', 'ugc', 'servico-local', 'institucional', 'animacao', 'app', 'documentario', 'tutorial', 'edicao',
    ])
  })
  it('cada peça está em uma seção só, e nenhuma das antigas sumiu', () => {
    const slugs = pecas.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of DE_ANTES) expect(slugs, slug).toContain(slug)
    // O id do cartão e o da seção dividem a mesma página.
    for (const s of SECOES_DE_VIDEO) expect(slugs, s.id).not.toContain(s.id)
  })
  it('toda peça tem vídeo, poster leve e página', () => {
    for (const p of pecas) {
      const arquivos = ['index.html', 'video.mp4', 'poster.jpg', ...(p.temVertical ? ['video-vertical.mp4', 'poster-vertical.jpg'] : [])]
      for (const a of arquivos) expect(existsSync(`${PASTA}/${p.slug}/${a}`), `${p.slug}/${a}`).toBe(true)
      expect(statSync(`${PASTA}/${p.slug}/poster.jpg`).size, p.slug).toBeLessThan(260_000)
      expect(statSync(`${PASTA}/${p.slug}/video.mp4`).size, p.slug).toBeLessThan(13_000_000)
    }
  })
  it('o "veja também" aponta para peça de outra seção', () => {
    for (const s of SECOES_DE_VIDEO) {
      for (const slug of s.vejaTambem ?? []) {
        expect(pecas.map((p) => p.slug), slug).toContain(slug)
        expect(s.pecas.map((p) => p.slug), slug).not.toContain(slug)
      }
    }
  })
})

describe('página /trabalhos/criativo/', () => {
  it.each(montarPaginasDeVideo())('$arquivo é o que o módulo monta hoje', ({ arquivo, html }) => {
    expect(existsSync(arquivo), `${arquivo} não existe: rode npm run trabalhos`).toBe(true)
    expect(readFileSync(arquivo, 'utf8') === html, `${arquivo} está fora de dia: rode npm run trabalhos`).toBe(true)
  })
  it('mostra só as seções com peça, na ordem, e um atalho para cada uma', () => {
    const noAr = secoesNoAr().map((s) => s.id)
    expect([...indice.matchAll(/<section class="tipo" id="([^"]+)">/g)].map((m) => m[1])).toEqual([...noAr, 'ilustracao'])
    const atalhos = indice.slice(indice.indexOf('<ul class="atalhos">'), indice.indexOf('</nav>'))
    expect([...atalhos.matchAll(/href="#([^"]+)"/g)].map((m) => m[1])).toEqual([...noAr, 'ilustracao'])
    for (const s of SECOES_DE_VIDEO.filter((v) => !v.pecas.length)) expect(indice, s.id).not.toContain(`"#${s.id}"`)
  })
  it('a primeira peça basta para a seção vazia entrar no ar', () => {
    const vazia = SECOES_DE_VIDEO.find((s) => s.id === 'tiktok-shop')!
    const cheia: SecaoDeVideo = { ...vazia, pecas: [pecas[0]] }
    expect(secoesNoAr([cheia]).map((s) => s.id)).toEqual(['tiktok-shop'])
    expect(montarSecao(cheia)).toContain('<section class="tipo" id="tiktok-shop">')
  })
  it('até quatro cartões à vista por seção; o resto abre em "Ver mais"', () => {
    for (const s of secoesNoAr()) {
      const [aVista, resto = ''] = montarSecao(s).split('<details class="mais">')
      const ids = (html: string) => [...html.matchAll(/<article class="peca[^"]*" id="([^"]+)">/g)].map((m) => m[1])
      expect(ids(aVista), s.id).toEqual(s.pecas.slice(0, MAXIMO_POR_SECAO).map((p) => p.slug))
      expect(ids(resto), s.id).toEqual(s.pecas.slice(MAXIMO_POR_SECAO).map((p) => p.slug))
    }
  })
  it('cada cartão leva o selo de cliente ou de exemplo, e o rodapé explica os dois', () => {
    for (const p of pecas) {
      const cartao = indice.slice(indice.indexOf(`id="${p.slug}">`), indice.indexOf('</article>', indice.indexOf(`id="${p.slug}">`)))
      expect(cartao, p.slug).toContain(`<span class="selo selo-${p.origem}">${p.origem}</span>`)
    }
    expect(indice).not.toContain('Nada aqui é venda')
    const nota = indice.slice(indice.indexOf('class="nota"'))
    expect(nota).toContain('Cliente:')
    expect(nota).toContain('Exemplo:')
  })
  it('a peça em destaque abre a página, antes dos atalhos, e continua no cartão da seção', () => {
    const destaque = indice.indexOf('<article class="peca destaque">')
    expect(destaque).toBeGreaterThan(-1)
    expect(destaque).toBeLessThan(indice.indexOf('<ul class="atalhos">'))
    const cartao = indice.slice(destaque, indice.indexOf('</article>', destaque))
    expect(cartao).toContain(`data-video="${PECA_EM_DESTAQUE}/video.mp4"`)
    expect(cartao).not.toContain(' id=')
    expect(indice.split(`id="${PECA_EM_DESTAQUE}"`)).toHaveLength(2)
  })
  it('a vitrine dos melhores vem depois do destaque e antes dos atalhos, na ordem escolhida', () => {
    const ini = indice.indexOf('<section class="melhores"')
    expect(ini).toBeGreaterThan(indice.indexOf('<article class="peca destaque">'))
    expect(ini).toBeLessThan(indice.indexOf('<ul class="atalhos">'))
    const vitrine = indice.slice(ini, indice.indexOf('</section>', ini))
    expect([...vitrine.matchAll(/data-video="([^"/]+)\/video\.mp4"/g)].map((m) => m[1])).toEqual(MELHORES)
    expect(MELHORES).not.toContain(PECA_EM_DESTAQUE)
    expect(vitrine).not.toContain('<article id=')
  })
  it('nenhum vídeo carrega antes do toque', () => {
    expect(indice).not.toMatch(/<video\b/)
    expect(indice).toContain("v.preload='none'")
    expect(indice).toContain('v.controls=true')
    expect((indice.match(/<img [^>]*loading="lazy"/g) ?? []).length).toBe(pecas.length + 1) // os vídeos e a ilustração
    for (const { arquivo, html } of montarPaginasDeVideo().slice(1)) {
      for (const [tag] of html.matchAll(/<video\b[^>]*>/g)) {
        expect(tag, arquivo).toContain('preload="none"')
        expect(tag, arquivo).toContain('controls playsinline')
        expect(tag, arquivo).not.toContain('autoplay')
      }
    }
  })
  it('a contagem da porta sai do mapa', () => {
    expect(contagemDosVideos()).toBe(`${pecas.length} vídeos, ${pecas.filter((p) => p.origem === 'cliente').length} de cliente`)
  })
  it('título, descrição e endereço canônico próprios, sem termo proibido nem nome de ferramenta nossa', () => {
    for (const { arquivo, html } of montarPaginasDeVideo()) {
      const cabeca = lerCabeca(html)!
      expect(cabeca.canonica, arquivo).toBe(`https://vlfcandido.github.io/${arquivo.replace(/^public\/|index\.html$/g, '')}`)
      expect(cabeca.descricao.length, arquivo).toBeLessThanOrEqual(220)
      expect(encontrarTermosProibidos(html), arquivo).toEqual([])
      // Montado em pedaços para este arquivo não conter o termo que procura.
      expect(html.toLowerCase(), arquivo).not.toContain(['cla', 'ude'].join(''))
    }
  })
})

describe('ilustração de livro', () => {
  const pagina = readFileSync('public/trabalhos/criativo/vigia-da-noite/index.html', 'utf8')
  it('diz que é exemplo e não trabalho de cliente, e não sugere que foi feito à mão', () => {
    expect(pagina).toContain('<span>exemplo</span>')
    expect(pagina).toContain('e não trabalho de cliente')
    expect(pagina.replace(/<!--.*?-->/gs, '')).not.toMatch(/à mão|desenhad|pintad|desenhei|pintei|aquarela|nanquim/i)
  })
  it('toda imagem citada existe na pasta da peça', () => {
    const nomes = [...pagina.matchAll(/\b([\w-]+\.webp)\b/g)].map((m) => m[1])
    expect(nomes.length).toBeGreaterThanOrEqual(9)
    for (const n of nomes) expect(existsSync(`public/trabalhos/criativo/vigia-da-noite/${n}`), n).toBe(true)
  })
})
