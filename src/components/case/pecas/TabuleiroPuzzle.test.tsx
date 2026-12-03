import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { listarCasos } from '../../../casos'
import { listarProjetos } from '../../../projetos'
import { TabuleiroPuzzle } from './TabuleiroPuzzle'

const slug = 'puzzle5'
const item = listarProjetos().find((i) => i.slug === slug)!
const caso = listarCasos().find((c) => c.slug === slug)!

describe('peça tabuleiro do Puzzle5', () => {
  it('mostra as duas peças que se encontram, com peça, nome e país', () => {
    const html = renderToStaticMarkup(<TabuleiroPuzzle item={item} caso={caso} />)
    expect(html).toContain('Peça 084')
    expect(html).toContain('Peça 217')
    expect(html).toContain('Brasil')
    expect(html).toContain('Alemanha')
  })

  it('traz as três regras do encaixe', () => {
    const html = renderToStaticMarkup(<TabuleiroPuzzle item={item} caso={caso} />)
    for (const t of ['Uma peça por pessoa', 'Encaixe com vizinho de outro país', 'Coringa por último']) {
      expect(html, t).toContain(t)
    }
  })

  it('mostra o tabuleiro do evento com a contagem', () => {
    const html = renderToStaticMarkup(<TabuleiroPuzzle item={item} caso={caso} />)
    expect(html).toContain('Telão do evento')
    expect(html).toContain('de 450 peças no tabuleiro')
    expect((html.match(/tabuleiro-celula tabuleiro-celula--/g) ?? []).length).toBe(24)
  })
})
