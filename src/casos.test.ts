import { describe, expect, it } from 'vitest'
import { casoDe, listarCasos, type IdPeca } from './casos'
import { PECAS } from './components/case/pecas'
import { encontrarTermosProibidos } from './lib/termos-proibidos'
import { listarProjetos } from './projetos'

const casos = listarCasos()
const itens = listarProjetos()
const caso = (s: string) => casos.find((c) => c.slug === s)!

// Redesenho das telas de projeto (08/10/2026): moldura comum, peça principal própria em cada projeto.
describe('página de case', () => {
  it('todo projeto da galeria tem case, e todo case é de um projeto da galeria', () => {
    expect(casos.map((c) => c.slug).sort()).toEqual(itens.map((i) => i.slug).sort())
  })

  it('duas telas nunca usam a mesma peça principal', () => {
    const pecas = casos.map((c) => c.peca)
    const repetidas = pecas.filter((p, i) => pecas.indexOf(p) !== i)
    expect(repetidas).toEqual([])
  })

  it('cada peça tem um componente próprio, e nenhum componente serve a duas peças', () => {
    const ids = Object.keys(PECAS) as IdPeca[]
    casos.forEach((c) => expect(PECAS[c.peca], c.slug).toBeTypeOf('function'))
    expect(new Set(Object.values(PECAS)).size).toBe(ids.length)
    expect(ids.length).toBe(casos.length)
  })

  it('régua com no máximo 3 números, todos com origem', () =>
    casos.forEach((c) => {
      expect(c.regua.length, c.slug).toBeLessThanOrEqual(3)
      c.regua.forEach((n) => expect(n.origem.trim(), `${c.slug} ${n.valor}`).not.toBe(''))
    }))

  it('números dos projetos próprios são os do banco de provas', () => {
    expect(caso('aprovaos').regua.map((n) => n.valor)).toEqual(['1.603', '53'])
    expect(caso('nexus-quant').regua.map((n) => n.valor)).toEqual(['1.060'])
    expect(caso('varredura-voos').regua.map((n) => n.valor)).toEqual(['109'])
    expect(caso('app-score').regua.map((n) => n.valor)).toEqual(['41'])
    expect(caso('engenharia-de-agentes').regua.map((n) => n.valor)).toEqual(['24'])
  })

  it('peça com dado de exemplo leva rótulo', () => {
    const ilustrativas: IdPeca[] = [
      'terminal-cota', 'balcao-extrato', 'envelope-injecao', 'diff-com-nota', 'modal-aprovacao', 'ficha-lead',
      'conversa-whatsapp', 'arvore-conversa', 'funil-qualificacao', 'relogio-lead', 'barras-status', 'planta-reserva',
    ]
    casos.filter((c) => ilustrativas.includes(c.peca)).forEach((c) => expect(c.ficticio?.trim(), c.slug).toBeTruthy())
  })

  it('o case de loja virtual usa a peça de diagnóstico e régua com origem', () => {
    const l = caso('loja-virtual')
    expect(l.peca).toBe('mesa-diagnostico')
    expect(l.regua.length).toBeGreaterThan(0)
    l.regua.forEach((n) => expect(n.origem.trim()).not.toBe(''))
  })

  // 23/10/2026 (correção final 3, regra do dono): a cópia do case não detalha o cliente nem o segmento dele.
  it('o case de loja virtual não aponta para o cliente', () => {
    const l = JSON.stringify(caso('loja-virtual')).toLowerCase()
    expect(l).not.toMatch(/loja de moda|duas lojas|a loja\b|o cliente|loja descrita/)
  })

  // 09/11/2026: segundo trabalho para cliente, com o diário de obra e três números medidos no dossiê.
  it('o case da Limey usa o diário de obra e números com origem', () => {
    const l = caso('limey-atacado')
    expect(l.peca).toBe('diario-de-obra')
    expect(l.regua.map((n) => n.valor)).toEqual(['1.033', '17 → 14', '7.972 / 7.968'])
    l.regua.forEach((n) => expect(n.origem.trim()).not.toBe(''))
    expect(l.periodo).toBe('out/2026 a dez/2026')
  })

  it('o case da Limey não traz contato, credencial nem valor de contrato', () => {
    const l = JSON.stringify(caso('limey-atacado'))
    expect(encontrarTermosProibidos(l)).toEqual([])
    expect(l).not.toMatch(/@|R\$|alyson/i)
  })

  it('projeto próprio que não está no ar diz o que falta', () =>
    itens
      .filter((i) => i.origem === 'proprio' && i.status !== 'producao' && i.slug !== 'nexus-quant')
      .forEach((i) => expect(caso(i.slug).falta?.length, i.slug).toBeGreaterThan(0)))

  it('status honesto na faixa: simulação, MVP, prova de conceito, estudo', () => {
    expect(caso('nexus-quant').status.texto).toMatch(/simulação/)
    expect(caso('aprovaos').status.texto).toMatch(/sem usuário pagante/)
    expect(caso('app-score').status.texto).toMatch(/Prova de conceito/)
    expect(caso('benchmark-litellm').status.texto).toMatch(/não publicado/)
  })

  it('participação (Ecovita, Minu) diz "sem liderar"', () =>
    ['ecovita', 'minu'].forEach((s) => expect(caso(s).papel.meu, s).toContain('sem liderar')))

  it('nenhum termo proibido, nada de Concierge, de trading nem de lucro', () => {
    const tudo = JSON.stringify(casos)
    expect(encontrarTermosProibidos(tudo).filter((t) => t !== 'sicoob')).toEqual([])
    expect(tudo).not.toMatch(/concierge|trading|mirante|sisbr/i)
    expect(tudo.toLowerCase().replaceAll('sem lucro', '')).not.toMatch(/lucro|rendimento|ganho/)
  })

  it('Contabilizei sem número de volume', () => {
    const t = JSON.stringify(caso('contabilizei'))
    expect(t).not.toMatch(/\d[\d.]*\s*(contatos|leads|conversas|por dia|\/dia)/i)
    expect(caso('contabilizei').regua).toEqual([])
  })
})

// 08/12/2026, pedido do dono: o Viveras Life é a amostra do case que mostra o projeto por dentro.
describe('case do Viveras Life (08/12/2026)', () => {
  const v = caso('viveras-life')
  const textos = [
    v.tituloPeca, v.legendaPeca, v.ficticio ?? '', v.status.texto, v.papel.meu, v.papel.resto ?? '',
    ...v.regua.flatMap((n) => [n.valor, n.rotulo, n.origem]),
    ...v.historia.flatMap((t) => [t.titulo, t.texto]),
    ...(v.falta ?? []),
    ...(v.funcionalidades ?? []).flatMap((f) => [f.titulo, f.linha]),
  ]

  it('usa a planta com reserva, com rótulo de dado fictício e situação em tom de atenção', () => {
    expect(v.peca).toBe('planta-reserva')
    expect(v.ficticio?.trim()).toBeTruthy()
    expect(v.status.tom).toBe('atencao')
    expect(v.status.texto).toMatch(/Prévia no ar/)
    expect(v.status.texto).toMatch(/julho de 2027/)
  })

  it('a régua tem números com origem datada', () => {
    expect(v.regua.map((n) => n.valor)).toEqual(['22', '72 h', '2'])
    v.regua.forEach((n) => expect(n.origem, n.valor).toMatch(/, 08\/12\/2026$/))
  })

  it('separa o que foi feito do que é da cliente, e diz o que falta', () => {
    for (const t of ['tema próprio', 'plugin de reservas', 'planta interativa', 'italiano e inglês']) expect(v.papel.meu, t).toContain(t)
    expect(v.papel.resto).toMatch(/obra/)
    expect(v.papel.resto).toMatch(/fotos/)
    expect(v.papel.resto).toMatch(/operação/)
    expect(v.falta?.join(' ')).toMatch(/domínio da cliente/)
    expect(v.falta?.join(' ')).toMatch(/conta Stripe da cliente/)
  })

  it('lista as oito funções em "O que tem dentro"', () => expect(v.funcionalidades?.length).toBe(8))

  // Regra de escrita do site (humanizer): frase curta, sem travessão e sem dois-pontos no meio da frase.
  it('o texto não usa travessão, dois-pontos nem ponto e vírgula', () =>
    textos.forEach((t) => expect(t, t).not.toMatch(/[:;—–]/)))

  it('nenhuma frase passa de 30 palavras', () =>
    textos
      .flatMap((t) => t.split(/(?<=[.!?])\s+/))
      .forEach((frase) => expect(frase.split(/\s+/).length, frase).toBeLessThanOrEqual(30)))

  it('não traz contato, credencial, valor de contrato nem dado de outro cliente', () => {
    const tudo = JSON.stringify(v)
    expect(encontrarTermosProibidos(tudo)).toEqual([])
    expect(tudo).not.toMatch(/@|R\$|limey|puzzle5|aerobic5|silvana/i)
  })
})

describe('case do Limey abre pelo problema (03/12/2026)', () => {
  it('o primeiro trecho se chama O problema e diz que a loja não vendia', () => {
    const primeiro = casoDe('limey-atacado')!.historia[0]
    expect(primeiro.titulo).toBe('O problema')
    expect(primeiro.texto).toMatch(/não vinha vendendo/)
  })
})
