// Guarda da moldura da capa (03/12/2026): a tela é um link com a imagem e a legenda, a da abertura carrega sem
// esperar a rolagem, e a moldura já nasce marcada para o pan, que o cliente desliga no menos movimento.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TelaDoTrabalho } from './TelaDoTrabalho'
import { telasDaLoja } from './telas'

// Desde 08/12/2026 a abertura é desenho; a moldura segue na faixa (o cartão da Ana Penteado abre fora do site).
const capa = { ...telasDaLoja().faixa.find((t) => t.id === 'ana-penteado')!, quadro: 'navegador' as const }
const html = renderToStaticMarkup(createElement(TelaDoTrabalho, { tela: capa, prioridade: true }))

describe('moldura da tela', () => {
  it('a moldura é um link com a imagem, a legenda e a barra de navegador', () => {
    // Externo e rota com # abrem como vieram; os caminhos internos ganham a barra do site na frente.
    const comoVeio = capa.externo || capa.href.startsWith('#')
    expect(html).toContain(comoVeio ? `href="${capa.href}"` : `href="/${capa.href}"`)
    expect(html).toContain(`alt="${capa.alt}"`)
    expect(html).toContain('tela-moldura')
    expect(html).toContain('tela-barra')
    expect(html).toContain(capa.legenda)
  })
  it('vídeo e imagem entram sem a barra de navegador, e só o vídeo tem o play', () => {
    // Desde 15/12/2026 a faixa não tem vídeo: o play é conferido com a mesma tela marcada como vídeo.
    const imagem = telasDaLoja().faixa.find((t) => t.id === 'brasa-baixa')!
    const de = (tela: typeof imagem) => renderToStaticMarkup(createElement(TelaDoTrabalho, { tela }))
    const video = { ...imagem, quadro: 'video' as const }
    for (const tela of [imagem, video]) expect(de(tela)).not.toContain('tela-barra')
    expect(de(video)).toContain('tela-play')
    expect(de(imagem)).not.toContain('tela-play')
  })
  it('com prioridade, a imagem carrega sem esperar a rolagem', () => {
    expect(html).toContain('loading="eager"')
  })
  it('a moldura nasce marcada para o pan', () => {
    expect(html).toContain('data-pan="ligado"')
  })
})
