// Entrada do build SSR (02/12/2026): o plugin de SEO (scripts/seo/plugin.ts) compila este arquivo para Node no
// fim do build e usa o que ele exporta. Nunca entra no pacote do navegador. Nada roda ao importar.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'

export { autorDasPecas, jsonLdDaCapa } from './seo/capa'

/**
 * Renderiza a capa para HTML, com a mesma árvore que o `main.tsx` hidrata no navegador.
 *
 * @returns o HTML que vai dentro de `<div id="root">`.
 */
export function renderizarCapa(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
