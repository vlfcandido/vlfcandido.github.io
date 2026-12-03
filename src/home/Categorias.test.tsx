// Teste das categorias da capa: cinco links, na ordem e com os endereços de CATEGORIAS, sem miniatura.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CATEGORIAS } from '../trabalhos/categorias'
import { Categorias } from './Categorias'

const html = renderToStaticMarkup(createElement(Categorias))

describe('Categorias', () => {
  it('tem uma porta para cada categoria, na mesma ordem e com o mesmo endereço', () => {
    const links = [...html.matchAll(/<a class="categoria-link toque" href="([^"]+)"/g)].map((m) => m[1])
    expect(links).toEqual(CATEGORIAS.map((c) => c.href))
    for (const c of CATEGORIAS) {
      expect(html, c.nome).toContain(c.nome)
      expect(html, c.resolve).toContain(c.resolve)
    }
  })

  it('não tem miniatura nem imagem', () => {
    expect(html).not.toContain('<img')
    expect(html).not.toContain('<picture')
  })
})
