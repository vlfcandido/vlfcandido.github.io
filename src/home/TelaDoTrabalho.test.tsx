// Guarda da moldura da capa (03/12/2026): a tela é um link com a imagem e a legenda, a da abertura carrega sem
// esperar a rolagem, e a moldura já nasce marcada para o pan, que o cliente desliga no menos movimento.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TelaDoTrabalho } from './TelaDoTrabalho'
import { telasDaLoja } from './trabalhos'

const capa = telasDaLoja().capa
const html = renderToStaticMarkup(createElement(TelaDoTrabalho, { tela: capa, prioridade: true }))

describe('moldura da tela', () => {
  it('a moldura é um link com a imagem, a legenda e a barra de navegador', () => {
    expect(html).toContain(`href="/${capa.href}"`)
    expect(html).toContain(`alt="${capa.alt}"`)
    expect(html).toContain('tela-moldura')
    expect(html).toContain('tela-barra')
    expect(html).toContain(capa.legenda)
  })
  it('a imagem da abertura carrega sem esperar a rolagem', () => {
    expect(html).toContain('loading="eager"')
  })
  it('a moldura nasce marcada para o pan', () => {
    expect(html).toContain('data-pan="ligado"')
  })
})
