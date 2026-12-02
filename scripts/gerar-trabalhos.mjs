// Grava /trabalhos/ (as portas) e as páginas de categoria em public/trabalhos/.
// Uso: npm run trabalhos. Lê src/trabalhos/paginas.ts pelo Vite (a mesma fonte do site e do teste).
// Rodar de novo sempre que src/trabalhos/categorias.ts mudar; o teste reprova página fora de dia.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const raiz = fileURLToPath(new URL('..', import.meta.url))

/**
 * Monta as páginas pelo Vite e grava cada uma no lugar.
 *
 * @returns nada; escreve os arquivos em public/trabalhos/.
 */
async function gerar() {
  const vite = await createServer({ root: raiz, logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { montarPaginas } = await vite.ssrLoadModule('/src/trabalhos/paginas.ts')
    for (const { arquivo, html } of montarPaginas()) {
      const destino = join(raiz, arquivo)
      mkdirSync(dirname(destino), { recursive: true })
      writeFileSync(destino, html)
      console.log(`ok: ${arquivo}`)
    }
  } finally {
    await vite.close()
  }
}

await gerar()
