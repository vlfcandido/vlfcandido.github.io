/** Páginas do site. A rota vive no hash para funcionar no GitHub Pages sem configuração de servidor. */
export type Rota = 'inicio' | 'projetos'

/** Hash que abre a página de projetos. */
export const HASH_PROJETOS = '#/projetos'

/**
 * Descobre a página a partir do hash da URL.
 *
 * @param hash valor de `location.hash` (ex.: `#/projetos`, `#como-funciona`, vazio).
 * @returns `projetos` para `#/projetos` e qualquer subcaminho; `inicio` para o resto, inclusive âncoras.
 */
export function rotaDoHash(hash: string): Rota {
  return hash === HASH_PROJETOS || hash.startsWith(`${HASH_PROJETOS}/`) ? 'projetos' : 'inicio'
}

/**
 * Âncoras de versões anteriores do site (links salvos, perfis e propostas antigas) e para onde
 * cada uma leva hoje. Sem este mapa, um link velho abria a principal parada no topo, sem a seção.
 */
export const ANCORAS_ANTIGAS: Readonly<Record<string, string>> = {
  '#inicio': '#/',
  '#sobre': '#/',
  '#cases': HASH_PROJETOS,
  '#projetos': HASH_PROJETOS,
  '#stack': HASH_PROJETOS,
  '#ferramentas': HASH_PROJETOS,
  // 14/10/2026 (site novo): antes '#resultados' e '#como-funciona', seções que não existem mais; e '#empresas'
  // saiu do mapa (ia para projetos) porque virou seção da home.
  // 02/12/2026 (capa nova): a seção de empresas saiu da capa; o link antigo desce para o Quem sou, que traz a
  // trajetória em logos.
  '#clientes': '#quem',
  '#empresas': '#quem',
  '#como-trabalho': '#categorias',
  // Fix final (14/10/2026): a seção dos 3 trabalhos virou "Destaques" (o menu dizia "Trabalhos" e /trabalhos/ é outra
  // página). Link salvo com #trabalhos cai no mesmo lugar.
  // 02/12/2026 (capa nova): a seção de destaques saiu da capa; #trabalhos desce para as categorias.
  '#trabalhos': '#categorias',
}

/**
 * Traduz um hash de versão antiga para o equivalente atual.
 *
 * @param hash valor de `location.hash`.
 * @returns o hash atual correspondente, ou `null` quando o hash já é atual.
 */
export function hashAtual(hash: string): string | null {
  return ANCORAS_ANTIGAS[hash] ?? null
}

/**
 * Extrai o id da seção a que um hash aponta na principal.
 *
 * @param hash valor de `location.hash` (ex.: `#resultados`).
 * @returns o id (`resultados`) ou `null` para rotas (`#/...`) e hash vazio.
 */
export function secaoDoHash(hash: string): string | null {
  return /^#[^/]/.test(hash) ? decodeURIComponent(hash.slice(1)) : null
}

/**
 * Extrai o projeto aberto no painel a partir do hash.
 *
 * @param hash valor de `location.hash` (ex.: `#/projetos/aprovaos`).
 * @returns o slug (`aprovaos`) ou `null` quando nenhum projeto está aberto.
 */
export function projetoDoHash(hash: string): string | null {
  if (!hash.startsWith(`${HASH_PROJETOS}/`)) return null
  const slug = decodeURIComponent(hash.slice(HASH_PROJETOS.length + 1))
  return /^[a-z0-9-]+$/.test(slug) ? slug : null
}

/**
 * Extrai o filtro da galeria pedido no hash, para um link abrir a página já filtrada.
 *
 * @param hash valor de `location.hash` (ex.: `#/projetos/tipo/frontend`).
 * @returns o tipo (`frontend`) ou `null` quando o hash não pede filtro.
 */
export function filtroDoHash(hash: string): string | null {
  const m = /^#\/projetos\/tipo\/([a-z]+)$/.exec(hash)
  return m ? m[1] : null
}

/**
 * Hash compartilhável que abre o painel de um projeto.
 *
 * @param slug slug do projeto em `projetos.ts`.
 * @returns o hash (ex.: `#/projetos/aprovaos`).
 */
export function hashDoProjeto(slug: string): string {
  return `${HASH_PROJETOS}/${slug}`
}

/**
 * Identifica "a página" de um hash para decidir se houve troca de página ou só rolagem dentro dela.
 *
 * @param hash valor de `location.hash`.
 * @returns `inicio`, `projetos` ou `projetos/<slug>` (o case). Âncoras e filtros ficam na mesma página.
 */
export function chaveDaPagina(hash: string): string {
  const slug = projetoDoHash(hash)
  return slug ? `projetos/${slug}` : rotaDoHash(hash)
}

/**
 * Diz como a troca de hash deve se mover: entrar num case, voltar dele ou trocar de página.
 *
 * @param antes hash anterior.
 * @param depois hash novo.
 * @returns `avancar` (galeria para case), `voltar` (case para galeria), `pagina` (início e projetos)
 *   ou `null` quando a página é a mesma (âncora, filtro) e não deve haver transição.
 */
export function movimentoDaTroca(antes: string, depois: string): 'avancar' | 'voltar' | 'pagina' | null {
  const a = chaveDaPagina(antes)
  const d = chaveDaPagina(depois)
  if (a === d) return null
  if (a.startsWith('projetos/') && !d.startsWith('projetos/')) return d === 'projetos' ? 'voltar' : 'pagina'
  if (d.startsWith('projetos/')) return 'avancar'
  return 'pagina'
}

/**
 * Separa uma consulta colada depois do hash (`#/projetos/aprovaos?_i=1`, `#/projetos?utm_source=x`). Sem isto a rota
 * não era reconhecida e o link abria a página errada (15/10/2026, medido pelo checklist, que acrescenta `?_i=1`).
 *
 * @param hash valor de `location.hash`.
 * @returns o hash limpo e a consulta (sem o `?`), ou `null` quando o hash não tem consulta.
 */
export function separarConsultaDoHash(hash: string): { hash: string; consulta: string } | null {
  const i = hash.indexOf('?')
  return i < 0 ? null : { hash: hash.slice(0, i), consulta: hash.slice(i + 1) }
}

/**
 * Hash como o site o trata depois de limpar: sem a consulta colada e com a âncora antiga já traduzida.
 * É a mesma conta que o `App` faz ao abrir; aqui ela não mexe no histórico.
 *
 * @param hash valor de `location.hash`.
 * @returns o hash atual equivalente.
 */
export function hashNormalizado(hash: string): string {
  const limpo = separarConsultaDoHash(hash)?.hash ?? hash
  return hashAtual(limpo) ?? limpo
}

/**
 * Decide se o navegador hidrata a capa que veio pronta no HTML (pré-render de 02/12/2026) ou monta do zero.
 * O HTML publicado traz sempre a capa; quem chega por `#/projetos` (ou por uma âncora antiga que leva para lá)
 * precisa de outra página, e hidratar por cima daria erro de hidratação.
 *
 * @param temConteudo `true` quando `#root` já veio com filhos (build com pré-render).
 * @param hash valor de `location.hash`.
 * @returns `true` para hidratar; `false` para limpar a raiz e montar com `createRoot`.
 */
export function podeHidratar(temConteudo: boolean, hash: string): boolean {
  return temConteudo && rotaDoHash(hashNormalizado(hash)) === 'inicio'
}
