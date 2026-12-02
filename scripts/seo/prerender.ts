// Pré-render da capa (02/12/2026): o HTML publicado sai com o texto da home dentro de `#root`, para o buscador
// ler sem rodar JavaScript. O navegador hidrata em cima dele (src/main.tsx). Só função pura: nada roda ao importar.

/** A raiz vazia, como o index.html a escreve e o Vite a mantém. */
const RAIZ_VAZIA = /<div id="root">\s*<\/div>/

/**
 * Põe o HTML renderizado da capa dentro de `<div id="root">`.
 *
 * @param html index.html gerado pelo build.
 * @param conteudo HTML da capa, saído de `renderToString`.
 * @returns o index.html com a capa dentro da raiz.
 * @throws se não achar a raiz vazia: publicar sem perceber seria pior do que parar o build.
 */
export function injetarNaRaiz(html: string, conteudo: string): string {
  if (!RAIZ_VAZIA.test(html)) throw new Error('pré-render: não achei <div id="root"></div> vazio no index.html')
  // Função no lugar do texto: o HTML da capa pode ter "$&" e o replace o trataria como padrão.
  return html.replace(RAIZ_VAZIA, () => `<div id="root">${conteudo}</div>`)
}
