// Teste dos contatos do topo: WhatsApp e LinkedIn saem das fontes únicas, com nome para leitor de tela.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Cabecalho } from './Cabecalho'
import { ContatosTopo } from './ContatosTopo'
import { WHATSAPP } from '../lib/whatsapp'
import { LINKEDIN } from '../visuais'

/** Escapa o `&` como o React escreve no atributo. */
const attr = (url: string) => url.replace(/&/g, '&amp;')

describe('ContatosTopo', () => {
  const html = renderToStaticMarkup(createElement(ContatosTopo))

  it('leva ao WhatsApp comercial e ao LinkedIn, em nova aba', () => {
    expect(html).toContain(`href="${attr(WHATSAPP)}"`)
    expect(html).toContain(`href="${LINKEDIN}"`)
    expect(html.match(/target="_blank"/g)).toHaveLength(2)
  })

  it('cada ícone tem nome para leitor de tela', () => {
    expect(html).toContain('aria-label="WhatsApp (abre em nova aba)"')
    expect(html).toContain('aria-label="LinkedIn (abre em nova aba)"')
  })

  it('fica no cabeçalho, antes do botão principal', () => {
    const cab = renderToStaticMarkup(createElement(Cabecalho, { rota: 'inicio' }))
    const acoes = cab.slice(cab.indexOf('cabecalho-acoes'))
    expect(acoes.indexOf(`href="${LINKEDIN}"`)).toBeGreaterThan(0)
    expect(acoes.indexOf(`href="${LINKEDIN}"`)).toBeLessThan(acoes.indexOf('acao-linha'))
  })
})
