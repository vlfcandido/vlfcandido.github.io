// Peça do case Viveras Life (08/12/2026, pedido do dono): planta dos dois andares, painel do quarto e passos da
// reserva. Renderização estática no Node, como as outras peças.
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { listarCasos } from '../../../casos'
import { encontrarTermosProibidos } from '../../../lib/termos-proibidos'
import { listarProjetos, separarGaleria } from '../../../projetos'
import { PaginaCase } from '../PaginaCase'
import { PlantaReserva } from './PlantaReserva'
import {
  AVISOS,
  PASSOS,
  QUARTOS,
  RESERVADOS_NO_EXEMPLO,
  contar,
  estadoDoPosto,
  postoInicial,
  postosDe,
  proximoPasso,
  rotuloDoBotao,
} from './PlantaReserva.dados'

const slug = 'viveras-life'
const itens = listarProjetos()
const item = itens.find((i) => i.slug === slug)!
const caso = listarCasos().find((c) => c.slug === slug)!
const html = renderToStaticMarkup(<PlantaReserva item={item} caso={caso} />)
const pagina = renderToStaticMarkup(<PaginaCase item={item} itens={itens} aoVoltar={() => {}} />)

/** Tira as tags e deixa só o texto que a pessoa lê. */
const textoVisivel = (marcacao: string) => marcacao.replace(/<[^>]+>/g, ' ')

describe('dados da planta do Viveras Life', () => {
  it('são 15 quartos e 22 postos de cama, como na prévia', () => {
    expect(QUARTOS.map((q) => q.numero)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])
    expect(contar('todos')).toEqual({ quartos: 15, postos: 22 })
    expect(contar('singola')).toEqual({ quartos: 8, postos: 8 })
    expect(contar('doppia')).toEqual({ quartos: 7, postos: 14 })
  })

  it('o térreo tem 7 quartos e o primeiro andar tem 8', () => {
    expect(QUARTOS.filter((q) => q.andar === 'terreo').map((q) => q.numero)).toEqual([1, 2, 3, 4, 5, 6, 7])
    expect(QUARTOS.filter((q) => q.andar === 'primeiro').map((q) => q.numero)).toEqual([8, 9, 10, 11, 12, 13, 14, 15])
  })

  it('os postos do térreo são os da prévia', () => {
    const terreo = QUARTOS.filter((q) => q.andar === 'terreo').flatMap(postosDe)
    expect(terreo).toEqual(['1A', '2A', '2B', '3A', '3B', '4A', '5A', '6A', '6B', '7A', '7B'])
  })

  it('cada quarto desenha uma cama por posto e nenhum quarto invade o vizinho do mesmo andar', () => {
    QUARTOS.forEach((q) => expect(q.camas.length, `quarto ${q.numero}`).toBe(postosDe(q).length))
    QUARTOS.forEach((a) =>
      QUARTOS.filter((b) => b.andar === a.andar && b.numero > a.numero).forEach((b) => {
        const separados = a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y
        expect(separados, `quartos ${a.numero} e ${b.numero}`).toBe(true)
      }),
    )
  })

  it('todo posto reservado no exemplo existe na planta', () => {
    const todos = new Set(QUARTOS.flatMap(postosDe))
    RESERVADOS_NO_EXEMPLO.forEach((p) => expect(todos.has(p), p).toBe(true))
  })
})

describe('o exemplo da reserva anda um passo por clique', () => {
  it('cada clique acende o passo seguinte e o quinto volta ao começo', () => {
    const caminho = [0, 1, 2, 3].map(proximoPasso)
    expect(caminho).toEqual([1, 2, 3, 0])
  })

  it('o botão começa em "Pedir este posto" e termina em "Recomeçar o exemplo"', () => {
    expect([0, 1, 2, 3].map(rotuloDoBotao)).toEqual([
      'Pedir este posto', 'Ver o próximo passo', 'Ver o próximo passo', 'Recomeçar o exemplo',
    ])
  })

  it('o posto escolhido fica bloqueado por 72 h durante o pedido e confirmado no fim', () => {
    expect([0, 1, 2, 3].map((p) => estadoDoPosto('2A', '2A', p))).toEqual([
      'livre', 'bloqueado por 72 h', 'bloqueado por 72 h', 'confirmado',
    ])
    expect(estadoDoPosto('3B', '3A', 2)).toBe('livre')
    expect(estadoDoPosto('2B', '2A', 2)).toBe('reservado')
  })

  it('o painel abre no primeiro posto livre do quarto', () => {
    const quarto = (n: number) => QUARTOS.find((q) => q.numero === n)!
    expect(postoInicial(quarto(2))).toBe('2A')
    expect(postoInicial(quarto(7))).toBe('7B')
    expect(postoInicial(quarto(4))).toBe('4A')
  })

  it('há um aviso para cada passo, sem travessão nem dois-pontos', () => {
    expect(AVISOS.length).toBe(PASSOS.length)
    ;[...AVISOS, ...PASSOS.flatMap((p) => [p.titulo, p.linha])].forEach((t) => expect(t, t).not.toMatch(/[:;—–]/))
  })
})

describe('peça planta com reserva', () => {
  it('renderiza os 15 quartos como botões, com nome para o leitor de tela', () => {
    const quartos = [...html.matchAll(/<button[^>]*data-quarto="(\d+)"[^>]*>/g)]
    expect(quartos.map((m) => Number(m[1])).sort((a, b) => a - b)).toEqual(QUARTOS.map((q) => q.numero))
    quartos.forEach((m) => {
      expect(m[0], m[1]).toMatch(/aria-label="Quarto \d+, (singola com uma cama|doppia com duas camas), postos? /)
      expect(m[0], m[1]).toMatch(/aria-pressed="(true|false)"/)
    })
  })

  it('tem as abas dos dois andares, com o térreo aberto e o primeiro andar guardado', () => {
    expect((html.match(/role="tab"/g) ?? []).length).toBe(2)
    expect(html).toContain('Térreo')
    expect(html).toContain('Primeiro andar')
    expect(html).toMatch(/<div role="tabpanel" id="planta-painel-terreo" aria-labelledby="planta-aba-terreo">/)
    expect(html).toMatch(/<div role="tabpanel" id="planta-painel-primeiro" aria-labelledby="planta-aba-primeiro" hidden="">/)
  })

  it('abre com um quarto escolhido e só um', () => {
    expect((html.match(/data-quarto="\d+"[^>]*aria-pressed="true"/g) ?? []).length).toBe(1)
    expect((html.match(/data-escolhido="true"/g) ?? []).length).toBe(1)
    expect(html).toContain('Quarto 2')
  })

  it('o painel mostra a vista do quarto, os postos com o estado e o preço do posto', () => {
    expect(html).toMatch(/<svg[^>]*role="img"[^>]*aria-label="Vista indicativa do quarto 2/)
    expect(html).toContain('vista indicativa')
    expect(html).toMatch(/data-posto="2A"[^>]*data-estado="livre"/)
    expect(html).toMatch(/data-posto="2B"[^>]*data-estado="reservado"/)
    expect(html).toContain('€435')
    expect(html).toContain('€383,83')
    expect(html).toContain('Pedir este posto')
  })

  it('a faixa tem os quatro passos da reserva, com o primeiro ativo', () => {
    const passos = [...html.matchAll(/class="reserva-passo" data-estado="([a-z]+)"/g)].map((m) => m[1])
    expect(passos).toEqual(['ativo', 'espera', 'espera', 'espera'])
    PASSOS.forEach((p) => expect(html, p.titulo).toContain(p.titulo))
    expect((html.match(/aria-current="step"/g) ?? []).length).toBe(1)
  })

  it('é só SVG e HTML, sem imagem', () => {
    expect(html).not.toMatch(/<img|<picture|<image|url\(http/)
    expect(html).toContain('<svg')
  })

  it('não tem dado pessoal, contato nem credencial', () => {
    expect(encontrarTermosProibidos(html)).toEqual([])
    expect(html).not.toMatch(/@|R\$/)
  })

  it('o texto visível não usa travessão nem dois-pontos no meio da frase', () => {
    expect(textoVisivel(html)).not.toMatch(/[:—–]/)
    expect(html.match(/aria-label="[^"]*"/g)?.join(' ')).not.toMatch(/[:—–]/)
  })
})

describe('página do case Viveras Life', () => {
  it('leva o rótulo de dado fictício embaixo da peça', () => {
    expect(caso.ficticio?.trim()).toBeTruthy()
    expect(pagina).toContain('rotulo-ficticio')
    expect(pagina).toContain(caso.ficticio!)
  })

  it('diz na peça que o estado dos postos é de exemplo', () => expect(html).toContain('é de exemplo'))

  it('mostra a peça, a situação em tom de atenção e o botão do site na prévia', () => {
    expect(pagina).toContain('pagina-case-planta-reserva')
    expect(caso.status.tom).toBe('atencao')
    expect(pagina).toContain('Prévia no ar')
    expect(pagina).toMatch(/<a href="https:\/\/viveras-previa\.vlfcandido\.workers\.dev\/"[^>]*>Ver o site na prévia/)
  })

  it('tem vizinhos na ordem da galeria', () => {
    const s = separarGaleria(itens)
    const ordem = [...s.emEmpresas, ...s.clientes, ...s.proprios, ...s.outros]
    const p = renderToStaticMarkup(<PaginaCase item={item} itens={ordem} aoVoltar={() => {}} />)
    expect(p).toContain('Anterior')
    expect(p).toContain('Próximo')
  })
})
