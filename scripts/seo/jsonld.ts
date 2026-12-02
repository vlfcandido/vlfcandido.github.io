// JSON-LD das páginas estáticas de exemplo (02/12/2026). Cada página de public/trabalhos/<peça>/ já tem título,
// descrição, endereço canônico e imagem na cabeça; o build lê esses quatro e escreve o `CreativeWork` com eles,
// sem repetir texto em outro arquivo. Só funções puras: nada roda ao importar.

/** O que o build lê da cabeça de uma página estática. */
export interface CabecaDaPagina {
  titulo: string
  descricao: string
  canonica: string
  imagem: string | null
}

/** Desfaz as entidades HTML que aparecem em atributo e em título. */
function desescapar(texto: string): string {
  return texto
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

/** Lê o valor de um atributo dentro de uma tag. */
function atributo(tag: string, nome: string): string | null {
  const m = new RegExp(`\\s${nome}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag)
  return m ? desescapar(m[1] ?? m[2] ?? '') : null
}

/**
 * Lê título, descrição, endereço canônico e imagem da cabeça de um HTML.
 *
 * @param html conteúdo da página.
 * @returns os quatro campos, ou `null` quando falta título, descrição ou endereço canônico.
 */
export function lerCabeca(html: string): CabecaDaPagina | null {
  // Só a cabeça: o corpo pode ter outros <title> (dentro de SVG) e não interessa.
  const cabeca = /<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(html)?.[1]
  if (!cabeca) return null
  const tags = cabeca.match(/<(?:meta|link)\b[^>]*>/gi) ?? []
  const meta = (chave: 'name' | 'property', valor: string) => {
    const tag = tags.find((t) => /^<meta/i.test(t) && atributo(t, chave) === valor)
    return tag ? atributo(tag, 'content') : null
  }
  const titulo = /<title>([\s\S]*?)<\/title>/i.exec(cabeca)?.[1]
  const descricao = meta('name', 'description')
  const ligacao = tags.find((t) => /^<link/i.test(t) && atributo(t, 'rel') === 'canonical')
  const canonica = ligacao ? atributo(ligacao, 'href') : null
  if (!titulo || !descricao || !canonica) return null
  return { titulo: desescapar(titulo.trim()), descricao, canonica, imagem: meta('property', 'og:image') }
}

/**
 * Monta o `CreativeWork` de uma página de exemplo.
 *
 * @param cabeca o que foi lido da cabeça da página.
 * @param autor a pessoa autora, já no formato do schema.org.
 * @param tipo tipo do schema.org (padrão `CreativeWork`; o índice de criativo usa `CollectionPage`).
 * @returns objeto pronto para `JSON.stringify`.
 */
export function obraCriativa(cabeca: CabecaDaPagina, autor: Record<string, unknown>, tipo = 'CreativeWork'): Record<string, unknown> {
  // O título das páginas é "Nome · o que é (exemplo)": o nome da peça é a parte antes do ponto médio.
  const nome = cabeca.titulo.split(' · ')[0]
  return {
    '@context': 'https://schema.org',
    '@type': tipo,
    name: nome,
    ...(nome !== cabeca.titulo ? { headline: cabeca.titulo } : {}),
    description: cabeca.descricao,
    url: cabeca.canonica,
    ...(cabeca.imagem ? { image: cabeca.imagem } : {}),
    inLanguage: 'pt-BR',
    isAccessibleForFree: true,
    author: autor,
  }
}

/**
 * Escreve a tag `<script type="application/ld+json">` de um objeto.
 *
 * @param dados objeto do schema.org.
 * @returns a tag pronta. O `<` vai como `\u003c`, para nenhum texto fechar o script antes da hora.
 */
export function tagJsonLd(dados: unknown): string {
  return `<script type="application/ld+json">${JSON.stringify(dados).replace(/</g, '\\u003c')}</script>`
}

/**
 * Põe o JSON-LD no fim da cabeça de uma página.
 *
 * @param html conteúdo da página.
 * @param dados objeto do schema.org.
 * @returns o HTML com a tag antes de `</head>`; se a página já tiver JSON-LD ou não tiver cabeça, volta igual.
 */
export function injetarJsonLd(html: string, dados: unknown): string {
  if (/application\/ld\+json/i.test(html)) return html
  const fim = html.search(/<\/head>/i)
  if (fim < 0) return html
  return `${html.slice(0, fim)}${tagJsonLd(dados)}\n${html.slice(fim)}`
}
