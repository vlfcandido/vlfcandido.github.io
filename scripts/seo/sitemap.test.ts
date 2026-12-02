import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'
import { FONTES_DA_CAPA, dataNoGit, escaparXml, listarPaginas, montarEntradas, montarSitemap } from './sitemap.ts'

const temporarias: string[] = []

/** Monta um repositório de mentira só com os arquivos pedidos. */
function arvore(arquivos: string[]): string {
  const raiz = mkdtempSync(join(tmpdir(), 'sitemap-'))
  temporarias.push(raiz)
  for (const a of arquivos) {
    mkdirSync(join(raiz, a, '..'), { recursive: true })
    writeFileSync(join(raiz, a), '<!doctype html>')
  }
  return raiz
}

afterAll(() => temporarias.forEach((t) => rmSync(t, { recursive: true, force: true })))

describe('listarPaginas', () => {
  it('traz a capa e cada pasta de trabalhos com index.html, sem o que não é página', () => {
    const raiz = arvore([
      'public/trabalhos/index.html',
      'public/trabalhos/liga-varzea/index.html',
      'public/trabalhos/liga-varzea/og.png',
      'public/trabalhos/criativo/index.html',
      'public/trabalhos/criativo/casa-norte/index.html',
      'public/trabalhos/img/capa.jpg',
      'public/google123.html',
      'public/curriculo/index.html',
    ])
    expect(listarPaginas(raiz).map((p) => p.caminho)).toEqual([
      '/',
      '/trabalhos/',
      '/trabalhos/criativo/',
      '/trabalhos/criativo/casa-norte/',
      '/trabalhos/liga-varzea/',
    ])
  })

  it('a data do índice vem do arquivo dele; a da peça, da pasta inteira', () => {
    const raiz = arvore(['public/trabalhos/index.html', 'public/trabalhos/liga-varzea/index.html'])
    const fontes = Object.fromEntries(listarPaginas(raiz).map((p) => [p.caminho, p.fontes]))
    expect(fontes['/']).toEqual(FONTES_DA_CAPA)
    expect(fontes['/trabalhos/']).toEqual(['public/trabalhos/index.html'])
    expect(fontes['/trabalhos/liga-varzea/']).toEqual(['public/trabalhos/liga-varzea'])
  })

  it('no repositório de verdade, lista as páginas que existem e nenhuma rota em hash', () => {
    const paginas = listarPaginas('.').map((p) => p.caminho)
    expect(paginas.slice(0, 2)).toEqual(['/', '/trabalhos/'])
    expect(paginas).toContain('/trabalhos/criativo/')
    expect(paginas).toContain('/trabalhos/liga-varzea/')
    expect(new Set(paginas).size).toBe(paginas.length)
    for (const p of paginas) {
      expect(p, p).toMatch(/^\/([a-z0-9-]+\/)*$/)
      if (p !== '/') expect(() => readFileSync(`public${p}index.html`), p).not.toThrow()
    }
    // O arquivo de verificação do Google mora na raiz de public/ e não é página do site.
    expect(paginas.some((p) => p.includes('google'))).toBe(false)
  })
})

describe('montarEntradas e montarSitemap', () => {
  const paginas = [
    { caminho: '/', fontes: ['src'] },
    { caminho: '/trabalhos/liga-varzea/', fontes: ['public/trabalhos/liga-varzea'] },
  ]

  it('usa a data do git e cai na data do build quando o git não responde', () => {
    const dataDe = (fontes: string[]) => (fontes[0] === 'src' ? '2026-11-26' : null)
    expect(montarEntradas(paginas, 'https://exemplo.dev/', dataDe, '2026-12-02')).toEqual([
      { url: 'https://exemplo.dev/', lastmod: '2026-11-26' },
      { url: 'https://exemplo.dev/trabalhos/liga-varzea/', lastmod: '2026-12-02' },
    ])
  })

  it('escreve o XML no formato do protocolo, com os endereços escapados', () => {
    const xml = montarSitemap([{ url: 'https://exemplo.dev/a?x=1&y=2', lastmod: '2026-12-02' }])
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')).toBe(true)
    expect(xml).toContain('<url><loc>https://exemplo.dev/a?x=1&amp;y=2</loc><lastmod>2026-12-02</lastmod></url>')
    expect(xml.trimEnd().endsWith('</urlset>')).toBe(true)
  })

  it('escapa os cinco caracteres do XML', () => {
    expect(escaparXml(`a&b<c>d"e'f`)).toBe('a&amp;b&lt;c&gt;d&quot;e&apos;f')
  })
})

describe('dataNoGit', () => {
  it('devolve AAAA-MM-DD para um caminho com commit e null fora de repositório', () => {
    expect(dataNoGit('.', ['package.json'])).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(dataNoGit(arvore(['public/trabalhos/index.html']), ['public'])).toBeNull()
  })
})
