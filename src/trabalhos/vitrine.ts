// Vitrine de /trabalhos/ e da home (28/12/2026). Dono: "tem muita coisa feia lá, capricha melhor a tela de projetos, e
// categorias acho que poderia tirar e deixar só a trabalhos, que tem as categorias". A escolha é feita à mão, pela
// imagem; o texto de cada peça vem de categorias.ts ou criativo.ts, nunca é reescrito aqui.
// Tirar da vitrine é esconder: tudo continua na página da categoria. As capas saem de scripts/capas-vitrine.py.
import { CATEGORIAS, type Origem } from './categorias'
import { SECOES_DE_VIDEO } from './criativo'

/** Uma peça pronta para o quadro da vitrine. */
export interface PecaDaVitrine {
  slug: string
  nome: string
  ramo: string
  origem: Origem
  href: string
  alt: string
  /** Vídeo em pé (720 x 1280): ocupa duas linhas da grade. */
  emPe: boolean
  /** Mostra o sinal de play. */
  video: boolean
}

/** Slugs com capa em pé (a mesma lista de scripts/capas-vitrine.py). */
const EM_PE: ReadonlySet<string> = new Set([
  'anuncio-app-lembrina', 'reel-sainte-chapelle', 'chips-croqui', 'suporte-grudo', 'tm-engenharia', 'assinatura-padaria',
  'reels-pilates', 'anuncio-temagente',
])

/** Os quadros da abertura da home: um vídeo em pé e duas imagens deitadas. */
export const NA_ABERTURA = ['anuncio-app-lembrina', 'redes-brasa-baixa', 'marca-ponto-cheio'] as const

/** Os destaques da home, na ordem da grade (Selecionados.tsx dá o tamanho de cada lugar). */
export const NA_HOME = [
  'viveras-life-site', 'marca-cardume',
  'sistema-fretes-exemplo', 'ana-penteado', 'imob-global',
  'redes-mata-miuda', 'documentario-rio-saara',
  'atletica-associados-exemplo', 'chips-croqui', 'landing-nutricionista-exemplo',
] as const

/** Tudo o que /trabalhos/ mostra em "Todos", na ordem da tela. */
export const VITRINE = [
  'viveras-life-site', 'marca-cardume', 'redes-brasa-baixa',
  'anuncio-app-lembrina', 'sistema-fretes-exemplo', 'cidade-do-vigia', 'ana-penteado', 'marca-ponto-cheio',
  'imob-global', 'redes-pelo-solto', 'atletica-associados-exemplo',
  'landing-nutricionista-exemplo', 'chips-croqui', 'marca-faisca', 'plataforma-nautica-exemplo', 'documentario-rio-saara',
  'redes-mata-miuda', 'limey-atacado', 'loja-moda-exemplo',
  'marca-segunda-bola', 'sistema-ingressos-exemplo', 'reel-sainte-chapelle', 'landing-pintura-exemplo', 'apresentacao-mare-fria',
] as const

/**
 * Diz se a capa do trabalho é em pé.
 *
 * @param slug slug do trabalho.
 * @returns `true` para vídeo vertical.
 */
export function capaEmPe(slug: string): boolean {
  return EM_PE.has(slug)
}

/**
 * Acha uma peça pelo slug, primeiro nas categorias e depois nos vídeos.
 *
 * @param slug slug da peça.
 * @returns a peça pronta para o quadro.
 */
export function pecaDaVitrine(slug: string): PecaDaVitrine {
  for (const c of CATEGORIAS) {
    const t = c.trabalhos.find((x) => x.slug === slug)
    if (t) {
      return { slug, nome: t.nome, ramo: t.ramo, origem: t.origem, href: t.href, alt: t.alt, emPe: EM_PE.has(slug), video: t.href.startsWith('/trabalhos/criativo/') }
    }
  }
  const v = SECOES_DE_VIDEO.flatMap((s) => s.pecas).find((p) => p.slug === slug)
  if (!v) throw new Error(`vitrine: ${slug} não está em categorias.ts nem em criativo.ts`)
  const ramo = v.ramo.charAt(0).toUpperCase() + v.ramo.slice(1)
  return { slug, nome: v.nome, ramo, origem: v.origem, href: `/trabalhos/criativo/${slug}/`, alt: v.alt, emPe: EM_PE.has(slug), video: true }
}
