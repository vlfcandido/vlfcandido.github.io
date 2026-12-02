import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ANCORAS_ANTIGAS, HASH_PROJETOS } from '../../src/lib/rota.ts'
import { injetarNaRaiz } from './prerender.ts'

describe('injetarNaRaiz', () => {
  it('põe a capa dentro de #root e não mexe no resto', () => {
    const html = '<body>\n    <div id="root"></div>\n    <script>x</script></body>'
    expect(injetarNaRaiz(html, '<main>oi</main>')).toBe('<body>\n    <div id="root"><main>oi</main></div>\n    <script>x</script></body>')
  })

  it('não trata "$&" do conteúdo como padrão de substituição', () => {
    expect(injetarNaRaiz('<div id="root"></div>', 'R$& 10 $1')).toBe('<div id="root">R$& 10 $1</div>')
  })

  it('para o build quando não acha a raiz vazia', () => {
    expect(() => injetarNaRaiz('<div id="app"></div>', 'x')).toThrow(/root/)
    expect(() => injetarNaRaiz('<div id="root"><p>já tem</p></div>', 'x')).toThrow(/root/)
  })
})

describe('index.html do pré-render', () => {
  const html = readFileSync('index.html', 'utf8')

  it('tem a raiz vazia que o build preenche', () => {
    expect(html).toContain('<div id="root"></div>')
  })

  it('esconde a capa pronta para as mesmas âncoras antigas que o rota.ts manda para #/projetos', () => {
    const lista = /\[([^\]]+)\]\.indexOf\(h\)/.exec(html)?.[1]
    const noHtml = [...(lista ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1]).sort()
    const noCodigo = Object.entries(ANCORAS_ANTIGAS).filter(([, destino]) => destino === HASH_PROJETOS).map(([antiga]) => antiga).sort()
    expect(noHtml).toEqual(noCodigo)
    expect(html).toContain(`h === '${HASH_PROJETOS}'`)
    expect(html).toContain(":root[data-prerender='fora'] #root { display: none; }")
  })
})
