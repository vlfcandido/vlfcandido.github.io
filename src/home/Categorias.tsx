// As portas de /trabalhos/ na capa (02/12/2026). Em 15/12/2026, escolha do dono ("Trabalhos e imagens"), o ícone
// desenhado deu lugar à imagem de um trabalho da categoria. Antes era um ícone num quadradinho de cor.
import { caminhoPublico } from '../lib/assets'
import { CATEGORIAS } from '../trabalhos/categorias'
import { CATEGORIAS_TITULO } from './conteudo'

/** Categorias da capa: um cartão por porta, na ordem de `CATEGORIAS`, a mesma fonte da página /trabalhos/. */
export function Categorias() {
  return (
    <section id="categorias" data-numero="04" data-secao="categorias" className="secao categorias" aria-labelledby="categorias-titulo">
      <h2 id="categorias-titulo" className="categorias-titulo">{CATEGORIAS_TITULO}</h2>
      <ul className="categorias-lista">
        {CATEGORIAS.map((c) => (
          <li key={c.id}>
            <a className="categoria-link toque" href={c.href}>
              {/* O nome ao lado já diz o que é; a imagem é só a amostra, por isso o alt vazio. */}
              <span className="categoria-img">
                <img src={caminhoPublico(import.meta.env.BASE_URL, `trabalhos/img/capa/cat-${c.id}.webp`)} alt=""
                  width="720" height="450" loading="lazy" decoding="async" />
              </span>
              <span className="categoria-nome">{c.nome}</span>
              <span className="categoria-resolve">{c.resolve}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
