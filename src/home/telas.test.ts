// Guarda do conteúdo da capa nova (03/12/2026): a tela da abertura, os três trabalhos da faixa e a regra de que
// número de resultado vem do case, não de texto solto.
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { casoDe } from '../casos'
import { telasDaLoja } from './telas'

describe('conteúdo da abertura e da faixa', () => {
  it('a abertura usa a tela do Pelo Solto', () => {
    expect(telasDaLoja().capa.imagem).toBe('trabalhos/img/capa/imob-global-celular.jpg')
  })
  it('a faixa tem três trabalhos de cliente, na ordem do dono', () => {
    expect(telasDaLoja().faixa.map((t) => t.nome)).toEqual(['Puzzle5', 'Limey Atacado', 'Acervo'])
    expect(telasDaLoja().faixa.every((t) => t.origem === 'cliente')).toBe(true)
  })
  it('todo destino existe em public/', () => {
    for (const t of [telasDaLoja().capa, ...telasDaLoja().faixa]) {
      if (t.externo || t.href.startsWith('#')) continue
      expect(existsSync(`public/${t.href}`), t.href).toBe(true)
      expect(existsSync(`public/${t.imagem}`), t.imagem).toBe(true)
    }
  })
  it('o resultado da Limey é o número da régua do case, não um número novo', () => {
    const limey = telasDaLoja().faixa.find((t) => t.id === 'limey')
    expect(limey?.resultado).toContain(casoDe('limey-atacado')!.regua[0].valor)
  })
})
