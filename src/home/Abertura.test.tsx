// Teste da abertura nova: a dor num h1 só, os quatro cartões com o endereço de CATEGORIAS e a prova sem grifo.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CATEGORIAS } from '../trabalhos/categorias'
import { Abertura } from './Abertura'
import { ABERTURA, MARCAS_TOPO, PROVA_99 } from './conteudo'
import { DORES } from './dores'

const html = renderToStaticMarkup(createElement(Abertura))

/** Todo trabalho de todas as categorias, para conferir os endereços sem repetir nenhum. */
const TRABALHOS = CATEGORIAS.flatMap((c) => c.trabalhos)

describe('Abertura', () => {
  it('abre pela dor, num h1 só, com o cardápio no subtítulo', () => {
    expect(html.match(/<h1\b/g)).toHaveLength(1)
    expect(html).toContain(ABERTURA.titulo)
    expect(html).toContain(ABERTURA.subtitulo)
  })

  it('tem quatro dores, na ordem combinada', () => {
    expect(DORES).toHaveLength(4)
    expect(DORES.map((d) => d.trabalho)).toEqual(['Pelo Solto', 'Limey Atacado', 'Sistema e painel', 'Grupo Rocha Fernandes'])
  })

  it('cada dor abre o trabalho ou a categoria de verdade', () => {
    for (const dor of DORES) {
      const daCategoria = CATEGORIAS.find((c) => c.nome === dor.trabalho)
      const doTrabalho = TRABALHOS.find((t) => t.nome === dor.trabalho)
      expect(dor.href, dor.trabalho).toBe(daCategoria?.href ?? doTrabalho?.href)
    }
  })

  it('só o cartão da vez fica no fluxo de foco e na árvore do leitor de tela', () => {
    const cartoes = html.match(/<a class="dor"[^>]*>/g) ?? []
    expect(cartoes).toHaveLength(4)
    expect(cartoes[0]).not.toContain('tabindex')
    expect(cartoes[0]).not.toContain('aria-hidden')
    for (const fora of cartoes.slice(1)) {
      expect(fora).toContain('tabindex="-1"')
      expect(fora).toContain('aria-hidden="true"')
    }
  })

  it('tem um botão de pausa com nome para o leitor de tela', () => {
    expect(html).toMatch(/<button[^>]*aria-label="Pausar o giro dos cartões"/)
  })

  it('a linha de prova traz a nota, os concluídos e as três marcas, sem grifo', () => {
    expect(html).toContain(`${PROVA_99.nota} no 99Freelas`)
    expect(html).toContain(`${PROVA_99.concluidos} projetos`)
    for (const slug of MARCAS_TOPO) expect(html, slug).toContain(`data-slug="${slug}"`)
    expect(html).not.toContain('class="marcacao')
  })
})
