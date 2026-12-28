// Trabalhos escolhidos da home e o caminho para os tipos (28/12/2026). Uma seção só no lugar de quatro: antes eram o case
// em destaque, a faixa de trabalhos, os protótipos e as categorias, todos em cartões do mesmo tamanho.
import { caminhoPublico } from '../lib/assets'
import { CATEGORIAS } from '../trabalhos/categorias'
import { NA_HOME } from '../trabalhos/vitrine'
import { CATEGORIAS_TITULO, NOME_TRABALHOS } from './conteudo'
import { Quadro } from './Quadro'

/** O Viveras abre o case completo, com a planta interativa; os outros abrem a própria peça. */
const DESTINOS: Readonly<Record<string, string>> = { 'viveras-life-site': '#/projetos/viveras-life' }

/** Os dez trabalhos escolhidos, cada um num lugar da grade, e o botão para ver todos. */
export function Selecionados() {
  return (
    <section id="trabalhos" className="vt-secao" aria-labelledby="trabalhos-titulo">
      <h2 id="trabalhos-titulo" className="vt-titulo">{NOME_TRABALHOS}</h2>
      <ul className="vt-grade">
        {NA_HOME.map((slug) => (
          <li key={slug}>
            <Quadro slug={slug} href={DESTINOS[slug]} tamanhos="(min-width: 768px) 50vw, 94vw" />
          </li>
        ))}
      </ul>
      <p className="vt-mais">
        <a className="acao-linha toque" href={caminhoPublico(import.meta.env.BASE_URL, 'trabalhos/')}>Ver todos os trabalhos</a>
      </p>
    </section>
  )
}

/** Os tipos de trabalho em lista de nomes: cada um abre /trabalhos/ já naquele tipo. */
export function Tipos() {
  return (
    <section id="categorias" className="vt-secao vt-tipos" aria-labelledby="categorias-titulo">
      <h2 id="categorias-titulo" className="vt-titulo">{CATEGORIAS_TITULO}</h2>
      <ul>
        {CATEGORIAS.map((c) => (
          <li key={c.id}>
            <a href={c.href}>{c.nome}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
