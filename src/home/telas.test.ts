// Guarda do conteúdo da capa nova (03/12/2026): os três trabalhos da faixa e a regra de que
// número de resultado vem do case, não de texto solto.
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { casoDe } from '../casos'
import { telasDaLoja } from './telas'

describe('conteúdo da abertura e da faixa', () => {
  it('a faixa tem quatro trabalhos de cliente, um vídeo e uma arte de exemplo (dono, 15/12/2026)', () => {
    expect(telasDaLoja().faixa.map((t) => t.nome)).toEqual(['Limey Atacado', 'Stylehome Impianti', 'Ana Penteado', 'IMOB GLOBAL', 'O rio sob o Saara', 'O vigia da noite'])
    expect(telasDaLoja().faixa.map((t) => t.origem)).toEqual(['cliente', 'cliente', 'cliente', 'cliente', 'exemplo', 'exemplo'])
  })
  it('todo destino existe em public/', () => {
    for (const t of telasDaLoja().faixa) {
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
