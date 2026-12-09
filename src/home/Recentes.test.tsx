// A faixa "Protótipos recentes" mostra os seis mais novos, do mais recente para o mais antigo.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CATEGORIAS, prototiposRecentes, RECENTES_NA_HOME } from '../trabalhos/categorias'
import { Recentes } from './Recentes'

const html = renderToStaticMarkup(createElement(Recentes))

describe('protótipos recentes na home', () => {
  it('são seis, do mais novo para o mais antigo, só exemplos com data', () => {
    const lista = prototiposRecentes()
    expect(lista).toHaveLength(RECENTES_NA_HOME)
    const datas = lista.map((r) => r.trabalho.feito!)
    expect([...datas].sort().reverse()).toEqual(datas)
    for (const r of lista) expect(r.trabalho.origem).toBe('exemplo')
  })
  it('o protótipo mais novo do portfólio abre a faixa', () => {
    const todos = CATEGORIAS.flatMap((c) => c.trabalhos).filter((t) => t.feito)
    const maisNovo = todos.reduce((a, b) => ((a.feito ?? '') >= (b.feito ?? '') ? a : b))
    expect(prototiposRecentes()[0].trabalho.slug).toBe(maisNovo.slug)
  })
  it('cada cartão leva a miniatura, o nome e o link do protótipo', () => {
    for (const { trabalho: t } of prototiposRecentes()) {
      expect(html).toContain(`/trabalhos/img/mini/${t.slug}.webp`)
      expect(html).toContain(`href="${t.href}"`)
    }
    expect(html).toContain('data-numero="04"')
  })
})
