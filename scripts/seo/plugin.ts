// Plugin de SEO do build (02/12/2026). Depois que o Vite escreve o dist/, ele:
//   1. gera o sitemap.xml com as páginas reais de public/trabalhos/ e a capa;
//   2. escreve o JSON-LD da capa e o de cada página de exemplo;
//   3. pré-renderiza a capa dentro de `#root`.
// O conteúdo vem de um build SSR de src/prerender.tsx, para sair das mesmas fontes (e com os mesmos nomes de
// arquivo com hash) que o site usa. Nada roda ao importar: o trabalho todo está no gancho `closeBundle`.
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, type Plugin, type ResolvedConfig } from 'vite'
import { injetarJsonLd, lerCabeca, obraCriativa } from './jsonld.ts'
import { injetarNaRaiz } from './prerender.ts'
import { dataNoGit, listarPaginas, montarEntradas, montarSitemap } from './sitemap.ts'

/** Origem pública do site. O caminho-base do build (BASE_PATH) entra depois dela. */
export const ORIGEM_DO_SITE = 'https://vlfcandido.github.io'

/** Entrada do build SSR: exporta a capa renderizada e os dados estruturados. */
const ENTRADA_SSR = 'src/prerender.tsx'

/** Pasta temporária do build SSR. Fica em node_modules para o Node achar react e react-dom ao importar. */
const PASTA_SSR = 'node_modules/.prerender-capa'

/** Páginas de public/trabalhos/ que são índice, não peça: o tipo do schema.org muda. */
// 02/12/2026: as páginas de categoria (ia, loja, sistema e site) são índices como o de criativo.
const TIPO_POR_PASTA: Readonly<Record<string, string>> = {
  criativo: 'CollectionPage',
  ia: 'CollectionPage',
  loja: 'CollectionPage',
  sistema: 'CollectionPage',
  site: 'CollectionPage',
}

/** O que o módulo SSR exporta. */
interface ModuloSsr {
  renderizarCapa: () => string
  jsonLdDaCapa: () => Record<string, unknown>
  autorDasPecas: () => Record<string, unknown>
}

/**
 * Compila src/prerender.tsx para Node e o importa.
 *
 * @param config configuração resolvida do build do site (a mesma raiz, base e plugins).
 * @returns o módulo com a capa e os dados.
 */
async function carregarSsr(config: ResolvedConfig): Promise<ModuloSsr> {
  const saida = resolve(config.root, PASTA_SSR)
  await build({
    root: config.root,
    base: config.base,
    mode: config.mode,
    logLevel: 'warn',
    build: { ssr: ENTRADA_SSR, outDir: saida, emptyOutDir: true, copyPublicDir: false, minify: false },
  })
  const arquivo = readdirSync(saida).find((n) => /^prerender\.m?js$/.test(n))
  if (!arquivo) throw new Error(`pré-render: o build SSR não gerou prerender.js em ${saida}`)
  // O `?t=` evita o cache de módulo do Node quando o build roda duas vezes no mesmo processo.
  return (await import(`${pathToFileURL(join(saida, arquivo)).href}?t=${Date.now()}`)) as ModuloSsr
}

/**
 * Plugin do Vite com o pacote de SEO: sitemap, JSON-LD e pré-render da capa.
 *
 * @returns o plugin, que só age no build do site (nunca no servidor de desenvolvimento nem no build SSR).
 */
export function seo(): Plugin {
  let config: ResolvedConfig
  return {
    name: 'seo-do-site',
    apply: 'build',
    configResolved(resolvida) {
      config = resolvida
    },
    async closeBundle(erro) {
      // O build SSR da capa carrega esta mesma configuração: sem a guarda, ele chamaria a si mesmo sem fim.
      if (erro || config.build.ssr) return
      const dist = resolve(config.root, config.build.outDir)
      if (!existsSync(join(dist, 'index.html'))) return
      const ssr = await carregarSsr(config)
      try {
        // 1. Sitemap, com a data do último commit de cada página (ou a do build, fora do git).
        const hoje = new Date().toISOString().slice(0, 10)
        const origem = `${ORIGEM_DO_SITE}${config.base.replace(/\/+$/, '')}`
        const entradas = montarEntradas(listarPaginas(config.root), origem, (fontes) => dataNoGit(config.root, fontes), hoje)
        writeFileSync(join(dist, 'sitemap.xml'), montarSitemap(entradas))

        // 2. JSON-LD de cada página de exemplo, lido da cabeça que a página já tem.
        const autor = ssr.autorDasPecas()
        const trabalhos = join(dist, 'trabalhos')
        for (const pasta of readdirSync(trabalhos, { withFileTypes: true })) {
          const arquivo = join(trabalhos, pasta.name, 'index.html')
          if (!pasta.isDirectory() || !existsSync(arquivo)) continue
          const html = readFileSync(arquivo, 'utf8')
          const cabeca = lerCabeca(html)
          if (!cabeca) throw new Error(`JSON-LD: ${pasta.name} está sem título, descrição ou endereço canônico`)
          writeFileSync(arquivo, injetarJsonLd(html, obraCriativa(cabeca, autor, TIPO_POR_PASTA[pasta.name])))
        }

        // 3. Capa: dados estruturados na cabeça e o texto da home dentro de #root.
        const capa = join(dist, 'index.html')
        const comDados = injetarJsonLd(readFileSync(capa, 'utf8'), ssr.jsonLdDaCapa())
        writeFileSync(capa, injetarNaRaiz(comDados, ssr.renderizarCapa()))
      } finally {
        rmSync(resolve(config.root, PASTA_SSR), { recursive: true, force: true })
      }
    },
  }
}
