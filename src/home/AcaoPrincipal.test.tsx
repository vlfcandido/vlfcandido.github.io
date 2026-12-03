// Teste do botão principal: a primeira pintura, a que o servidor escreve, é a do WhatsApp.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AcaoPrincipal } from './AcaoPrincipal'
import { WHATSAPP } from '../lib/whatsapp'

describe('AcaoPrincipal', () => {
  it('renderiza no servidor com o texto de WhatsApp', () => {
    const html = renderToStaticMarkup(createElement(AcaoPrincipal))
    expect(html).toContain('Me conta o que está travando')
    expect(html).toContain(`href="${WHATSAPP.replace(/&/g, '&amp;')}"`)
  })

  it('a variante de linha usa a classe do link do cabeçalho', () => {
    const html = renderToStaticMarkup(createElement(AcaoPrincipal, { variante: 'linha' }))
    expect(html).toContain('acao-linha')
  })
})
