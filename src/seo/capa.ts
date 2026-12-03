// Dados estruturados (JSON-LD) da capa, montados com o que a capa já publica (02/12/2026).
// Nada aqui é texto novo: nome, cargo, empresas, serviços e links saem das mesmas fontes que a home lê.
// O teste confere que cada valor aparece de fato na página. Nada roda ao importar.
import { empresasDiretas } from '../clientes'
import { perfil } from '../conteudo'
import { ABERTURA, CATEGORIAS_TITULO, FOTO_BASE, MARCAS_TOPO, conteudoHome } from '../home/conteudo'
import { CATEGORIAS } from '../trabalhos/categorias'
import { SITE } from '../lib/site'
import { empregos } from '../trajetoria'
import { GITHUB, LINKEDIN } from '../visuais'

/** Endereço público do site, com protocolo e barra final. */
export const URL_DO_SITE = `https://${SITE}/`

/** Identificador da pessoa no grafo: as páginas de exemplo apontam o autor para este mesmo `@id`. */
export const ID_DA_PESSOA = `${URL_DO_SITE}#pessoa`

/** Identificador do serviço profissional no grafo. */
export const ID_DO_SERVICO = `${URL_DO_SITE}#servico`

/**
 * Cargo como a abertura da capa o escreve ("Sou engenheiro de IA sênior no Sicoob…").
 * O teste confere que ele está na credencial da home e no cargo do emprego atual.
 */
export const CARGO = 'Engenheiro de IA sênior'

/**
 * Autor das peças de exemplo, no formato do schema.org.
 *
 * @returns a pessoa resumida (tipo, `@id`, nome e endereço), para o `author` de cada `CreativeWork`.
 */
export function autorDasPecas(): Record<string, unknown> {
  return { '@type': 'Person', '@id': ID_DA_PESSOA, name: perfil.nome, url: URL_DO_SITE }
}

/**
 * Monta o JSON-LD da capa: a pessoa (`Person`) e o serviço que ela presta (`ProfessionalService`).
 *
 * @returns objeto pronto para `JSON.stringify`, com `@context` e `@graph`.
 */
export function jsonLdDaCapa(): Record<string, unknown> {
  const { promessa } = conteudoHome()
  const atual = empregos.find((e) => e.atual)
  // As marcas do título da capa, na ordem em que aparecem; a do emprego atual vira `worksFor`, as outras `alumniOf`.
  const marcas = MARCAS_TOPO.map((slug) => empresasDiretas.find((e) => e.slug === slug)).filter((e) => e !== undefined)
  const anteriores = marcas.filter((e) => e.slug !== atual?.slug)
  const pessoa = {
    '@type': 'Person',
    '@id': ID_DA_PESSOA,
    name: perfil.nome,
    url: URL_DO_SITE,
    image: `${URL_DO_SITE}${FOTO_BASE}-210.jpg`,
    jobTitle: CARGO,
    description: promessa.credencial,
    ...(atual ? { worksFor: { '@type': 'Organization', name: atual.empresa } } : {}),
    alumniOf: anteriores.map((e) => ({ '@type': 'Organization', name: e.nome })),
    sameAs: [LINKEDIN, GITHUB],
  }
  const servico = {
    '@type': 'ProfessionalService',
    '@id': ID_DO_SERVICO,
    name: perfil.nome,
    url: URL_DO_SITE,
    image: `${URL_DO_SITE}og.jpg`,
    // 02/12/2026 (capa nova): a descrição do serviço é a dor que a capa abre, e o catálogo são as cinco portas.
    description: ABERTURA.titulo,
    areaServed: { '@type': 'Country', name: 'Brasil' },
    founder: { '@id': ID_DA_PESSOA },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: CATEGORIAS_TITULO,
      itemListElement: CATEGORIAS.map((c) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: c.nome, description: c.resolve },
      })),
    },
  }
  return { '@context': 'https://schema.org', '@graph': [pessoa, servico] }
}
