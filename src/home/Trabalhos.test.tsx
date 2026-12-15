// Guarda da faixa de trabalhos (03/12/2026): os três, na ordem do dono, cada um com os três tempos do case e o
// caminho para a página do trabalho.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Trabalhos } from './Trabalhos'
import { telasDaLoja } from './telas'

const html = renderToStaticMarkup(createElement(Trabalhos))

describe('faixa de trabalhos', () => {
  it('mostra os seis trabalhos na ordem, com os três tempos', () => {
    const nomes = ['Limey Atacado', 'Stylehome Impianti', 'Ana Penteado', 'IMOB GLOBAL', 'O rio sob o Saara', 'O vigia da noite']
    let anterior = -1
    for (const nome of nomes) {
      const posicao = html.indexOf(nome)
      expect(posicao, nome).toBeGreaterThan(anterior)
      anterior = posicao
    }
    expect(html.match(/O problema/g)).toHaveLength(6)
    expect(html.match(/O que fiz/g)).toHaveLength(6)
    expect(html.match(/O resultado/g)).toHaveLength(6)
  })

  it('o que não é de cliente diz que é exemplo', () => {
    for (const t of telasDaLoja().faixa) if (t.origem === 'exemplo') expect(t.ramo).toMatch(/exemplo/)
  })

  it('cada cartão leva ao seu destino', () => {
    for (const t of telasDaLoja().faixa) expect(html).toContain(t.href)
  })

  it('a seção é a número 03 da capa', () => {
    expect(html).toContain('data-numero="03"')
  })
})
