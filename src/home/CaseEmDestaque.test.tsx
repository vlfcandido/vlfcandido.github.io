// Guarda da seção de destaque da capa (08/12/2026): o Viveras com a planta interativa e o link para o case.
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CaseEmDestaque } from './CaseEmDestaque'
import { telasDaLoja } from './telas'

describe('case em destaque na capa', () => {
  const html = renderToStaticMarkup(<CaseEmDestaque />)
  it('mostra o Viveras com a planta e o link para o case completo', () => {
    expect(html).toContain('Viveras Life')
    expect(html).toContain('Pedir este posto')
    expect(html).toContain('href="#/projetos/viveras-life"')
  })
  it('traz quatro funções desenhadas', () => {
    expect(html.match(/class="dentro-cartao"/g)).toHaveLength(4)
  })
  it('o Viveras não se repete na faixa de trabalhos', () => {
    expect(telasDaLoja().faixa.some((t) => t.id === 'viveras-life')).toBe(false)
  })
})
