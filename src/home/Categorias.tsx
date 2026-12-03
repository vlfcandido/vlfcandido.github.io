// As cinco portas de /trabalhos/ na capa (02/12/2026): links leves, sem miniatura e sem quadro colorido.
// Antes a capa abria as peças em cartazes e prints, e o Clarity mostrou que a maioria saía sem rolar 20%. Aqui é
// só o nome, uma linha do que a categoria resolve e o link para a página dela.
import { CATEGORIAS } from '../trabalhos/categorias'
import { CATEGORIAS_TITULO } from './conteudo'

/** Categorias da capa: as cinco portas na ordem de `CATEGORIAS`, a mesma fonte da página /trabalhos/. */
export function Categorias() {
  return (
    <section id="categorias" data-numero="03" data-secao="categorias" className="secao categorias" aria-labelledby="categorias-titulo">
      <h2 id="categorias-titulo" className="categorias-titulo">{CATEGORIAS_TITULO}</h2>
      <ul className="categorias-lista">
        {CATEGORIAS.map((c) => (
          <li key={c.id}>
            <a className="categoria-link toque" href={c.href}>
              <span className="categoria-nome">{c.nome}</span>
              <span className="categoria-resolve">{c.resolve}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
