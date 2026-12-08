// Guarda da moldura da capa (03/12/2026): a tela é um link com a imagem e a legenda, a da abertura carrega sem
// esperar a rolagem, e a moldura já nasce marcada para o pan, que o cliente desliga no menos movimento.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TelaDoTrabalho } from './TelaDoTrabalho'
import { telasDaLoja } from './telas'

// Desde 08/12/2026 a abertura é desenho; a moldura segue na faixa (o cartão da Limey abre fora do site).
const capa = telasDaLoja().faixa[1]
const html = renderToStaticMarkup(createElement(TelaDoTrabalho, { tela: capa, prioridade: true }))

describe('moldura da tela', () => {
  it('a moldura é um link com a imagem, a legenda e a barra de navegador', () => {
    // Externo abre como veio; os internos ganham a barra do site na frente.
    expect(html).toContain(capa.externo ? `href="${capa.href}"` : `href="/${capa.href}"`)
    expect(html).toContain(`alt="${capa.alt}"`)
    expect(html).toContain('tela-moldura')
    expect(html).toContain('tela-barra')
    expect(html).toContain(capa.legenda)
  })
  it('com prioridade, a imagem carrega sem esperar a rolagem', () => {
    expect(html).toContain('loading="eager"')
  })
  it('a moldura nasce marcada para o pan', () => {
    expect(html).toContain('data-pan="ligado"')
  })
})
