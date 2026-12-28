// Guarda da abertura desenhada (08/12/2026, pedido do dono: "uma animação svg com motion... mostrar site, loja,
// integração, ia, whatsapp", como a antiga animação do topo). Um pedido só passa por tudo que a gente constrói.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Bancada, PARTES, PASSOS_DA_BANCADA } from './Bancada'

const html = renderToStaticMarkup(createElement(Bancada))

describe('Bancada', () => {
  it('é um SVG desenhado, sem foto nem print', () => {
    expect(html).toContain('<svg')
    expect(html).not.toContain('<img')
    expect(html).not.toContain('<image')
  })

  it('mostra o WhatsApp com IA, a loja, a integração, o painel e os testes', () => {
    for (const parte of ['Atendimento com IA', 'loja.exemplo.com', 'Integração', 'Painel', 'Testes']) {
      expect(html, parte).toContain(parte)
    }
  })

  it('conta também o começo do trabalho e a publicação (dono, 28/12/2026)', () => {
    for (const etapa of ['Briefing', 'Estratégia', 'Ideia', 'Marca', 'Arte e vídeo', 'No ar']) {
      expect(html, etapa).toContain(`>${etapa}</text>`)
    }
  })

  it('sem JavaScript, e para quem pede menos movimento, mostra o quadro final inteiro', () => {
    expect(html).toContain(`data-passo="${PASSOS_DA_BANCADA.length}"`)
  })

  it('o leitor de tela ouve uma frase só, não o texto de enfeite', () => {
    expect(html).toContain('role="img"')
    expect(html).toMatch(/aria-label="[^"]*WhatsApp[^"]*"/)
  })

  it('cada parte é um botão de verdade, com nome, para toque, mouse e teclado (dono, 28/12/2026)', () => {
    for (const parte of PARTES) expect(html, parte.id).toContain(`aria-label="${parte.nome}: `)
    expect(html.match(/<button/g)).toHaveLength(PARTES.length)
  })
})
