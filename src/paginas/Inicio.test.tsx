// Guarda da home nova (28/12/2026): cinco blocos na ordem, com trabalho de verdade já na abertura.
import { existsSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CATEGORIAS } from '../trabalhos/categorias'
import { NA_ABERTURA, NA_HOME, VITRINE, capaEmPe, pecaDaVitrine } from '../trabalhos/vitrine'
import { PaginaInicio } from './Inicio'

const html = renderToStaticMarkup(createElement(PaginaInicio))
const quadros = [...html.matchAll(/<a class="quadro" data-slug="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]])

describe('home', () => {
  it('tem os cinco blocos, na ordem', () => {
    expect([...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1])).toEqual(['inicio', 'trabalhos', 'categorias', 'depoimentos', 'quem'])
  })
  it('mostra os escolhidos na ordem, sem repetir nenhum', () => {
    expect(quadros.map((q) => q[0])).toEqual([...NA_ABERTURA, ...NA_HOME])
    expect(new Set(quadros.map((q) => q[0])).size).toBe(quadros.length)
  })
  it('cada quadro abre a própria peça, e o Viveras abre o case', () => {
    for (const [slug, href] of quadros) expect(href, slug).toBe(slug === 'viveras-life-site' ? '#/projetos/viveras-life' : pecaDaVitrine(slug).href)
  })
  it('exemplo é dito como exemplo', () => {
    for (const [slug] of quadros) if (pecaDaVitrine(slug).origem === 'exemplo') {
      const trecho = html.slice(html.indexOf(`data-slug="${slug}"`))
      expect(trecho.slice(0, trecho.indexOf('</a>')), slug).toContain('· Exemplo')
    }
  })
  it('os tipos levam às páginas de categoria', () => {
    for (const c of CATEGORIAS) expect(html).toContain(`<a href="${c.href}">${c.nome}</a>`)
  })
})

describe('vitrine', () => {
  it('não repete peça, e cada uma tem as duas capas e um destino que existe', () => {
    expect(new Set(VITRINE).size).toBe(VITRINE.length)
    for (const slug of new Set([...VITRINE, ...NA_HOME, ...NA_ABERTURA])) {
      const p = pecaDaVitrine(slug)
      for (const fim of ['', '-p']) expect(existsSync(`public/trabalhos/img/vitrine/${slug}${fim}.webp`), slug).toBe(true)
      if (p.href.startsWith('/')) expect(existsSync(`public${p.href}index.html`), p.href).toBe(true)
      else expect(p.href).toMatch(/^https:/)
    }
  })
  it('a grade de três colunas fecha sem buraco (em pé vale por duas)', () => {
    expect(VITRINE.reduce((n, s) => n + (capaEmPe(s) ? 2 : 1), 0) % 3).toBe(0)
  })
})
