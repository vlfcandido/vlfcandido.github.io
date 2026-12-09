// Seção "O que tem dentro" da página de case (08/12/2026, pedido do dono): uma grade de funções, cada uma com
// um desenho feito à mão. Renderização estática no Node.
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { casoDe, listarCasos, type IdDesenhoFuncao } from '../../casos'
import { listarProjetos } from '../../projetos'
import { DesenhoFuncao, OQueTemDentro } from './OQueTemDentro'
import { PaginaCase } from './PaginaCase'

const viveras = casoDe('viveras-life')!
const html = renderToStaticMarkup(<OQueTemDentro funcionalidades={viveras.funcionalidades} />)

describe('seção "O que tem dentro"', () => {
  it('não renderiza nada quando o case não lista funções', () => {
    expect(renderToStaticMarkup(<OQueTemDentro />)).toBe('')
    expect(renderToStaticMarkup(<OQueTemDentro funcionalidades={[]} />)).toBe('')
  })

  it('mostra os oito cartões do Viveras Life, na ordem do case', () => {
    expect(html).toContain('O que tem dentro')
    const desenhos = [...html.matchAll(/data-desenho="([a-z0-9-]+)"/g)].map((m) => m[1])
    expect(desenhos).toEqual([
      'planta', 'vista-3d', 'preco-posto', 'reserva-cartao', 'area-cliente', 'obra-instagram', 'contagem', 'duas-linguas',
    ])
    expect((html.match(/class="dentro-cartao"/g) ?? []).length).toBe(8)
    for (const t of [
      'Planta interativa', 'Vista 3D do quarto', 'Preço por posto', 'Reserva com cartão', 'Área do cliente',
      'Obra no Instagram', 'Contagem até a abertura', 'Italiano e inglês',
    ]) {
      expect(html, t).toContain(t)
    }
  })

  it('cada cartão tem título e uma linha curta, sem travessão nem dois-pontos', () => {
    viveras.funcionalidades!.forEach((f) => {
      expect(f.titulo.length, f.titulo).toBeLessThanOrEqual(28)
      expect(f.linha.length, f.linha).toBeLessThanOrEqual(60)
      expect(f.linha, f.linha).toMatch(/\.$/)
      expect(f.titulo + f.linha, f.titulo).not.toMatch(/[:—–;]/)
    })
  })

  it('todo desenho é SVG próprio, em currentColor, com um detalhe na cor de destaque', () => {
    const ids = viveras.funcionalidades!.map((f) => f.desenho) as IdDesenhoFuncao[]
    ids.forEach((id) => {
      const svg = renderToStaticMarkup(<DesenhoFuncao id={id} />)
      expect(svg, id).toMatch(/^<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"/)
      expect(svg, id).toMatch(/class="df-(cor|so-cor)"/)
      expect(svg, id).not.toMatch(/<img|<image|<use|#[0-9a-f]{3,8}\b/i)
    })
  })

  it('o case lista de 6 a 8 funções, sem repetir desenho', () =>
    listarCasos()
      .filter((c) => c.funcionalidades)
      .forEach((c) => {
        expect(c.funcionalidades!.length, c.slug).toBeGreaterThanOrEqual(6)
        expect(c.funcionalidades!.length, c.slug).toBeLessThanOrEqual(8)
        expect(new Set(c.funcionalidades!.map((f) => f.desenho)).size, c.slug).toBe(c.funcionalidades!.length)
      }))
})

describe('a grade na página do case', () => {
  const itens = listarProjetos()
  const pagina = (slug: string) =>
    renderToStaticMarkup(<PaginaCase item={itens.find((i) => i.slug === slug)!} itens={itens} aoVoltar={() => {}} />)

  it('aparece no Viveras Life, depois da peça principal e antes dos números', () => {
    const p = pagina('viveras-life')
    const peca = p.indexOf('id="case-peca"')
    const dentro = p.indexOf('id="case-dentro"')
    const regua = p.indexOf('case-regua')
    expect(peca).toBeGreaterThan(-1)
    expect(dentro).toBeGreaterThan(peca)
    expect(regua).toBeGreaterThan(dentro)
    expect((p.match(/class="dentro-cartao"/g) ?? []).length).toBe(8)
  })

  it('não aparece em case que não lista funções', () => expect(pagina('limey-atacado')).not.toContain('case-dentro'))
})
