// Sitemap do site, gerado no build a partir das páginas que existem de verdade em public/ (02/12/2026).
// Só endereços com arquivo próprio entram: a capa e cada `index.html` de public/trabalhos/. As rotas em hash
// (`#/projetos`) ficam de fora, porque para o buscador são a mesma página da capa. Nada roda ao importar.
import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

/** Uma linha do sitemap. */
export interface EntradaSitemap {
  /** Endereço completo da página. */
  url: string
  /** Data da última mudança, em `AAAA-MM-DD`. */
  lastmod: string
}

/** Uma página do site e os caminhos do repositório de que ela é feita (para achar a data no git). */
export interface PaginaDoSite {
  /** Caminho público, com barra no começo e no fim (ex.: `/trabalhos/liga-varzea/`). */
  caminho: string
  /** Caminhos relativos à raiz do repositório cuja mudança muda a página. */
  fontes: string[]
}

/** Fontes da capa: ela é montada pelo React, então qualquer mudança nelas muda a página. */
export const FONTES_DA_CAPA = ['index.html', 'src']

/**
 * Lista as páginas que entram no sitemap: a capa e cada pasta de public/trabalhos/ com um `index.html`.
 *
 * @param raiz raiz do repositório.
 * @param pastaPublica pasta pública, relativa à raiz (padrão `public`).
 * @returns as páginas em ordem alfabética de caminho, com a capa na frente.
 */
export function listarPaginas(raiz: string, pastaPublica = 'public'): PaginaDoSite[] {
  const paginas: PaginaDoSite[] = [{ caminho: '/', fontes: FONTES_DA_CAPA }]
  const base = join(raiz, pastaPublica)
  const andar = (dir: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (e.isDirectory()) andar(join(dir, e.name))
      else if (e.name === 'index.html') {
        const pasta = relative(base, dir).split(sep).join('/')
        // A própria pasta é a fonte: imagem, vídeo ou script trocado dentro dela também muda a página.
        // No índice (/trabalhos/, /trabalhos/criativo/) a fonte é só o arquivo, senão cada peça nova mudaria a data dele.
        const temFilhas = readdirSync(dir, { withFileTypes: true }).some((f) => f.isDirectory())
        const fonte = `${pastaPublica}/${pasta}`
        paginas.push({ caminho: `/${pasta}/`, fontes: [temFilhas ? `${fonte}/index.html` : fonte] })
      }
    }
  }
  andar(join(base, 'trabalhos'))
  const [capa, ...resto] = paginas
  return [capa, ...resto.sort((a, b) => a.caminho.localeCompare(b.caminho))]
}

/**
 * Data do último commit que tocou um conjunto de caminhos.
 *
 * @param raiz raiz do repositório.
 * @param fontes caminhos relativos à raiz.
 * @returns a data em `AAAA-MM-DD`, ou `null` fora de um repositório git ou sem commit para os caminhos.
 */
export function dataNoGit(raiz: string, fontes: string[]): string | null {
  try {
    const saida = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...fontes], {
      cwd: raiz,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return /^\d{4}-\d{2}-\d{2}$/.test(saida) ? saida : null
  } catch {
    return null
  }
}

/**
 * Escapa um texto para dentro de um elemento XML.
 *
 * @param texto texto cru.
 * @returns o texto com `&`, `<`, `>`, aspas e apóstrofo escapados.
 */
export function escaparXml(texto: string): string {
  return texto.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c] ?? c)
}

/**
 * Monta as entradas do sitemap, com a data de cada página.
 *
 * @param paginas páginas de `listarPaginas`.
 * @param origem origem do site, sem barra final (ex.: `https://vlfcandido.github.io`).
 * @param dataDe função que devolve a data de um conjunto de fontes, ou `null` (injetável para teste).
 * @param hoje data do build em `AAAA-MM-DD`, usada quando o git não responde.
 * @returns uma entrada por página, na mesma ordem.
 */
export function montarEntradas(
  paginas: PaginaDoSite[],
  origem: string,
  dataDe: (fontes: string[]) => string | null,
  hoje: string,
): EntradaSitemap[] {
  return paginas.map((p) => ({ url: `${origem.replace(/\/+$/, '')}${p.caminho}`, lastmod: dataDe(p.fontes) ?? hoje }))
}

/**
 * Escreve o XML do sitemap.
 *
 * @param entradas páginas com endereço e data.
 * @returns o conteúdo de `sitemap.xml`.
 */
export function montarSitemap(entradas: EntradaSitemap[]): string {
  const linhas = entradas.map((e) => `  <url><loc>${escaparXml(e.url)}</loc><lastmod>${e.lastmod}</lastmod></url>`)
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...linhas, '</urlset>', ''].join('\n')
}
