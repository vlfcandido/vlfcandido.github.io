// A faixa de protótipos da home mostra os seis escolhidos à mão, na ordem, com a tela grande de cada um.
import { existsSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PROTOTIPOS_NA_HOME, prototiposDaHome } from '../trabalhos/categorias'
import { Recentes } from './Recentes'

const html = renderToStaticMarkup(createElement(Recentes))

describe('protótipos da home', () => {
  it('são os seis da lista, na ordem, todos de exemplo', () => {
    expect(prototiposDaHome().map((r) => r.trabalho.slug)).toEqual([...PROTOTIPOS_NA_HOME])
    expect(new Set(PROTOTIPOS_NA_HOME).size).toBe(6)
    for (const r of prototiposDaHome()) expect(r.trabalho.origem).toBe('exemplo')
  })
  it('cada cartão leva a tela, que existe em public/, o nome e o link do protótipo', () => {
    for (const { trabalho: t } of prototiposDaHome()) {
      expect(html).toContain(`/trabalhos/img/capa/${t.slug}.webp`)
      expect(existsSync(`public/trabalhos/img/capa/${t.slug}.webp`), t.slug).toBe(true)
      expect(html).toContain(`href="${t.href}"`)
      expect(html).toContain(t.nome)
    }
    expect(html).toContain('data-numero="03"')
  })
})
