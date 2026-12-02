import { describe, expect, it } from 'vitest'
import { conteudoHome } from './home/conteudo'
import { renderizarCapa } from './prerender'

// O teste roda em Node, sem `window` nem `document`: é o mesmo ambiente do build que pré-renderiza a capa.
describe('pré-render da capa', () => {
  const html = renderizarCapa()

  it('renderiza sem navegador e traz o título da home num único h1', () => {
    expect(typeof window).toBe('undefined')
    expect(html.match(/<h1\b/g)).toHaveLength(1)
    expect(html).toContain(`>${conteudoHome().promessa.titulo}</h1>`)
  })

  it('traz o texto que o buscador precisa ler: a credencial, o mural e o rodapé', () => {
    const texto = html.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ')
    for (const trecho of ['Sicoob', 'Serasa Experian', 'Contabilizei', conteudoHome().mural.titulo, 'feito por']) expect(texto).toContain(trecho)
  })

  it('o botão de tema sai sem ícone: o tema só é conhecido no navegador', () => {
    const botao = /<button[^>]*class="botao-tema[^"]*"[^>]*>(.*?)<\/button>/.exec(html)
    expect(botao).not.toBeNull()
    expect(botao?.[1]).toMatch(/^<svg[^>]*><\/svg>$/)
  })

  it('é a página de início, nunca a de projetos', () => {
    expect(html).toContain('class="home"')
  })
})
