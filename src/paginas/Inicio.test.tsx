// Guarda da numeração da capa (03/12/2026): cada seção leva o número da ordem e o rótulo que aparece no canto.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PaginaInicio } from './Inicio'

const html = renderToStaticMarkup(createElement(PaginaInicio))

describe('numeração da capa', () => {
  it('a home numera as sete seções em ordem', () => {
    const numeros = [...html.matchAll(/data-numero="(\d\d)"/g)].map((m) => m[1])
    expect(numeros).toEqual(['01', '02', '03', '04', '05', '06', '07'])
  })
  it('cada seção diz o próprio nome ao lado do número', () => {
    const rotulos = [...html.matchAll(/data-secao="([a-zçáéíóúâêôãõ ]+)"/g)].map((m) => m[1])
    expect(rotulos).toEqual(['abertura', 'case em destaque', 'o que já entreguei', 'protótipos recentes', 'categorias', 'depoimentos', 'quem sou'])
  })
})
