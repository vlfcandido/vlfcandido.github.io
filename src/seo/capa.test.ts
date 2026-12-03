import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ABERTURA, conteudoHome } from '../home/conteudo'
import { CATEGORIAS } from '../trabalhos/categorias'
import { links, perfil } from '../conteudo'
import { empregos } from '../trajetoria'
import { CARGO, ID_DA_PESSOA, URL_DO_SITE, autorDasPecas, jsonLdDaCapa } from './capa'

type No = Record<string, any>

/** Acha no grafo o nó de um tipo. */
function no(tipo: string): No {
  const grafo = jsonLdDaCapa()['@graph'] as No[]
  const achado = grafo.find((n) => n['@type'] === tipo)
  if (!achado) throw new Error(`sem ${tipo} no grafo`)
  return achado
}

describe('JSON-LD da capa', () => {
  it('sobrevive a JSON.stringify e volta igual', () => {
    const dados = jsonLdDaCapa()
    expect(JSON.parse(JSON.stringify(dados))).toEqual(dados)
    expect(dados['@context']).toBe('https://schema.org')
  })

  it('a pessoa tem o nome, o cargo e as empresas que a abertura da capa escreve', () => {
    const pessoa = no('Person')
    const credencial = conteudoHome().promessa.credencial
    expect(pessoa.name).toBe(perfil.nome)
    expect(pessoa['@id']).toBe(ID_DA_PESSOA)
    expect(credencial.toLowerCase()).toContain(CARGO.toLowerCase())
    expect(empregos.find((e) => e.atual)?.cargo).toContain(CARGO)
    expect(pessoa.jobTitle).toBe(CARGO)
    expect(pessoa.worksFor.name).toBe('Sicoob')
    expect(pessoa.alumniOf.map((o: No) => o.name)).toEqual(['Serasa Experian', 'Contabilizei'])
    for (const nome of [pessoa.worksFor.name, ...pessoa.alumniOf.map((o: No) => o.name)]) expect(credencial).toContain(nome)
  })

  it('o sameAs só traz perfis que o rodapé já publica', () => {
    const publicados = links.map((l) => l.url)
    const { sameAs } = no('Person')
    expect(sameAs).toHaveLength(2)
    for (const url of sameAs) expect(publicados).toContain(url)
    expect(sameAs.some((u: string) => u.includes('linkedin.com'))).toBe(true)
    expect(sameAs.some((u: string) => u.includes('github.com'))).toBe(true)
  })

  it('o serviço lista as cinco categorias da capa, atende o Brasil e aponta para a pessoa', () => {
    const servico = no('ProfessionalService')
    expect(servico.areaServed).toEqual({ '@type': 'Country', name: 'Brasil' })
    expect(servico.founder).toEqual({ '@id': ID_DA_PESSOA })
    expect(servico.description).toBe(ABERTURA.titulo)
    const nomes = servico.hasOfferCatalog.itemListElement.map((o: No) => o.itemOffered.name)
    expect(nomes).toEqual(CATEGORIAS.map((c) => c.nome))
  })

  it('não publica nota nem avaliação da própria pessoa (o Google não mostra estrela que o negócio dá a si)', () => {
    const texto = JSON.stringify(jsonLdDaCapa())
    expect(texto).not.toMatch(/AggregateRating|"Review"|ratingValue/)
  })

  it('as imagens citadas existem em public/', () => {
    for (const tipo of ['Person', 'ProfessionalService']) {
      const imagem: string = no(tipo).image
      expect(imagem.startsWith(URL_DO_SITE)).toBe(true)
      expect(existsSync(`public/${imagem.slice(URL_DO_SITE.length)}`), imagem).toBe(true)
    }
  })

  it('o autor das peças é a mesma pessoa do grafo', () => {
    expect(autorDasPecas()).toEqual({ '@type': 'Person', '@id': ID_DA_PESSOA, name: perfil.nome, url: URL_DO_SITE })
  })
})
