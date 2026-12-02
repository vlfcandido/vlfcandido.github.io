import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { injetarJsonLd, lerCabeca, obraCriativa, tagJsonLd } from './jsonld.ts'

const AUTOR = { '@type': 'Person', name: 'Vinicius Candido' }

const PAGINA = `<!doctype html><html lang="pt-BR"><head>
<title>Novelo · catálogo com carrinho &amp; pedido (exemplo)</title>
<link rel="canonical" href="https://exemplo.dev/trabalhos/novelo/">
<meta name="description" content="Exemplo de trabalho: &quot;catálogo&quot; com carrinho.">
<meta property="og:description" content="Outra frase.">
<meta property="og:image" content="https://exemplo.dev/trabalhos/novelo/og.png">
</head><body><svg><title>Sol</title></svg><h1>Novelo</h1></body></html>`

describe('lerCabeca', () => {
  it('lê título, descrição, endereço canônico e imagem, com as entidades desfeitas', () => {
    expect(lerCabeca(PAGINA)).toEqual({
      titulo: 'Novelo · catálogo com carrinho & pedido (exemplo)',
      descricao: 'Exemplo de trabalho: "catálogo" com carrinho.',
      canonica: 'https://exemplo.dev/trabalhos/novelo/',
      imagem: 'https://exemplo.dev/trabalhos/novelo/og.png',
    })
  })

  it('devolve null quando falta a descrição', () => {
    expect(lerCabeca(PAGINA.replace(/<meta name="description"[^>]*>/, ''))).toBeNull()
  })

  it('toda página de exemplo de public/trabalhos/ tem o que o JSON-LD precisa', () => {
    const pastas = readdirSync('public/trabalhos', { withFileTypes: true }).filter((e) => e.isDirectory() && e.name !== 'img')
    expect(pastas.length).toBeGreaterThanOrEqual(10)
    for (const p of pastas) {
      const cabeca = lerCabeca(readFileSync(`public/trabalhos/${p.name}/index.html`, 'utf8'))
      expect(cabeca, p.name).not.toBeNull()
      expect(cabeca?.canonica, p.name).toBe(`https://vlfcandido.github.io/trabalhos/${p.name}/`)
      expect(cabeca?.descricao.length, p.name).toBeGreaterThan(40)
    }
  })
})

describe('obraCriativa', () => {
  it('usa a descrição da página, o nome antes do ponto médio e marca o acesso livre', () => {
    const cabeca = lerCabeca(PAGINA)
    if (!cabeca) throw new Error('cabeça não lida')
    expect(obraCriativa(cabeca, AUTOR)).toEqual({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'Novelo',
      headline: 'Novelo · catálogo com carrinho & pedido (exemplo)',
      description: 'Exemplo de trabalho: "catálogo" com carrinho.',
      url: 'https://exemplo.dev/trabalhos/novelo/',
      image: 'https://exemplo.dev/trabalhos/novelo/og.png',
      inLanguage: 'pt-BR',
      isAccessibleForFree: true,
      author: AUTOR,
    })
  })

  it('aceita outro tipo e dispensa a imagem quando a página não tem', () => {
    const obra = obraCriativa({ titulo: 'Criativo', descricao: 'Peças.', canonica: 'https://exemplo.dev/c/', imagem: null }, AUTOR, 'CollectionPage')
    expect(obra['@type']).toBe('CollectionPage')
    expect(obra).not.toHaveProperty('image')
    expect(obra).not.toHaveProperty('headline')
  })
})

describe('injetarJsonLd', () => {
  it('põe a tag antes de </head> e o conteúdo dela é JSON válido', () => {
    const html = injetarJsonLd(PAGINA, { nome: 'a</script><b>' })
    const m = /<script type="application\/ld\+json">([\s\S]*?)<\/script>\n<\/head>/.exec(html)
    expect(m).not.toBeNull()
    expect(JSON.parse(m?.[1] ?? '')).toEqual({ nome: 'a</script><b>' })
    // O texto não consegue fechar o script antes da hora.
    expect(m?.[1]).not.toContain('<')
  })

  it('não duplica: página que já tem JSON-LD volta igual', () => {
    const uma = injetarJsonLd(PAGINA, { a: 1 })
    expect(injetarJsonLd(uma, { a: 2 })).toBe(uma)
  })

  it('página sem cabeça volta igual', () => {
    expect(injetarJsonLd('<p>oi</p>', { a: 1 })).toBe('<p>oi</p>')
  })

  it('tagJsonLd escapa o sinal de menor', () => {
    expect(tagJsonLd({ t: '<' })).toBe('<script type="application/ld+json">{"t":"\\u003c"}</script>')
  })
})
