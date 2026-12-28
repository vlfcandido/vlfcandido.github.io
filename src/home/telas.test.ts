// Guarda do conteúdo da capa nova (03/12/2026): os seis trabalhos da faixa, com destino e imagem no lugar.
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { telasDaLoja } from './telas'

describe('conteúdo da abertura e da faixa', () => {
  it('a faixa tem os seis mais bonitos, escolhidos pela imagem (dono, 27/12/2026)', () => {
    expect(telasDaLoja().faixa.map((t) => t.nome)).toEqual(['IMOB GLOBAL', 'Croqui', 'Ponto Cheio', 'Brasa Baixa', 'Ana Penteado', 'O rio sob o Saara'])
    expect(telasDaLoja().faixa.map((t) => t.origem)).toEqual(['cliente', 'exemplo', 'exemplo', 'exemplo', 'cliente', 'exemplo'])
  })
  it('todo destino existe em public/', () => {
    for (const t of telasDaLoja().faixa) {
      expect(existsSync(`public/${t.imagem}`), t.imagem).toBe(true)
      if (!t.externo) expect(existsSync(`public/${t.href}`), t.href).toBe(true)
    }
  })
})
