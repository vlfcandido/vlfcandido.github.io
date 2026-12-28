// Guarda da abertura desenhada. 27/12/2026, dono: "podia ter o ciclo inteiro do nosso trabalho", "colocando artes também".
import { existsSync, statSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Bancada, TEMPO_DAS_CENAS } from './Bancada'
import { CENAS } from './CenasDaBancada'

const html = renderToStaticMarkup(createElement(Bancada))
const artes = [...new Set([...html.matchAll(/href="([^"]+\.webp)"/g)].map((m) => m[1]))]

describe('Bancada', () => {
  it('conta o ciclo inteiro, do briefing ao resultado, com um tempo para cada etapa', () => {
    expect(CENAS.map((c) => c.nome)).toEqual(['Briefing', 'Estratégia', 'Ideia', 'Concepção da marca', 'Logo e identidade',
      'Posts e vídeo', 'Site', 'WhatsApp com IA e Pix', 'Integração', 'Testes', 'No ar', 'Resultado no painel'])
    expect(TEMPO_DAS_CENAS).toHaveLength(CENAS.length)
  })

  it('usa arte de verdade, que existe em public/ e pesa pouco', () => {
    expect(artes.length).toBeGreaterThan(6)
    for (const a of artes) expect(existsSync(`public${a}`), a).toBe(true)
    expect(artes.reduce((soma, a) => soma + statSync(`public${a}`).size, 0)).toBeLessThan(220_000)
  })

  it('sem JavaScript, e para quem pede menos movimento, mostra o quadro final inteiro', () => {
    expect(html).toContain(`data-cena="${CENAS.length}"`)
    expect(html).toContain('Do briefing ao resultado')
    expect(html.match(/class="b-cena" data-on=""/g)).toHaveLength(1)
  })

  it('diz que a marca é de exemplo', () => {
    expect(html).toContain('Marca de exemplo: Pelo Solto')
  })

  it('o leitor de tela ouve uma frase só, não o texto de enfeite', () => {
    expect(html).toContain('role="img"')
    expect(html).toMatch(/aria-label="[^"]*briefing[^"]*resultado[^"]*"/)
  })
})
