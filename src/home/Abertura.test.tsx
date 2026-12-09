// Teste da abertura de 03/12/2026: a dor num h1 só, a tela do Pelo Solto logo depois do botão e a prova no fim.
// Os quatro cartões que giram saíram; quem prova trabalho agora é a moldura, clicável, da tela real.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Abertura } from './Abertura'
import { ABERTURA, MARCAS_TOPO, PROVA_99 } from './conteudo'

const html = renderToStaticMarkup(createElement(Abertura))

describe('Abertura', () => {
  it('abre pela dor, num h1 só, com o cardápio no subtítulo', () => {
    expect(html.match(/<h1\b/g)).toHaveLength(1)
    for (const linha of ABERTURA.linhas) expect(html).toContain(linha)
    expect(html).toContain(ABERTURA.subtitulo)
  })

  it('a animação desenhada entra depois do botão e antes da prova, sem foto', () => {
    const botao = html.indexOf('abertura-acao')
    const tela = html.indexOf('bancada-svg')
    expect(html).not.toContain('tela-moldura')
    const prova = html.indexOf('prova-linha')
    expect(botao).toBeGreaterThan(-1)
    expect(tela).toBeGreaterThan(botao)
    expect(prova).toBeGreaterThan(tela)
  })

  it('a linha de prova traz a nota, os concluídos e as três marcas, sem grifo', () => {
    expect(html).toContain(`<strong>${PROVA_99.nota}</strong><span>nota no 99Freelas</span>`)
    expect(html).toContain(`<strong>${PROVA_99.concluidos}</strong><span>projetos entregues</span>`)
    for (const slug of MARCAS_TOPO) expect(html, slug).toContain(`data-slug="${slug}"`)
    expect(html).not.toContain('class="marcacao')
  })

  it('a seção é a número 01 da capa', () => {
    expect(html).toContain('data-numero="01"')
  })
})
