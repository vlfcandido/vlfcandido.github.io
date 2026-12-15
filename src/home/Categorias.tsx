// As portas de /trabalhos/ na capa (02/12/2026; revisto em 08/12/2026, pedido do dono: "tudo junto, sem contraste",
// seguir o estilo desenhado do kit dos protótipos). Cada categoria vira um cartão com o ícone desenhado num
// quadradinho de cor, o nome, uma linha do que resolve e o convite para ver os trabalhos.
import { CATEGORIAS } from '../trabalhos/categorias'
import { CATEGORIAS_TITULO } from './conteudo'

/** Ícone desenhado (traço 1,8 em 24×24) e a cor do quadradinho de cada categoria. */
const ICONES: Record<string, { cor: string; desenho: string }> = {
  ia: { cor: 'mata', desenho: 'M4 18.5l1.3-3.6A7.8 7.8 0 1 1 9 18.2zM12 7.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z' },
  loja: { cor: 'sol', desenho: 'M5 8h14l-1.2 11H6.2zM9 8V6.5a3 3 0 0 1 6 0V8M9.5 12.5a2.5 2.5 0 0 0 5 0' },
  sistema: { cor: 'mar', desenho: 'M3.5 4.5h17v12h-17zM8 20h8M12 16.5V20M7 13l3-3 2.5 2 4-4.5' },
  site: { cor: 'coral', desenho: 'M3.5 5h17v14h-17zM3.5 9h17M6 7h.01M8 7h.01M7 12.5h6M7 15.5h4M15.5 12.5h2v3h-2z' },
  ux: { cor: 'lilas', desenho: 'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3zM9.5 7h5M9.5 10h3M10 14.5l2 4 1-2 2-1z' },
  redes: { cor: 'sol', desenho: 'M4 4h16v16H4zM4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16' },
  marca: { cor: 'mar', desenho: 'M4 20l4.2-1L19 8.200a2 2 0 0 0 0-2.800l-.4-.4a2 2 0 0 0-2.800 0L5 15.800zM14 6.800l3.200 3.200M12.500 20H20' },
  video: { cor: 'coral', desenho: 'M3.5 6h12v12h-12zM15.5 10.5l5-3v9l-5-3zM8 9.5v5l4-2.5z' },
  arte: { cor: 'lilas', desenho: 'M4 5h16v14H4zM4 16l4.5-4.5 3.5 3.5 3-3 5 5M15.5 9.5h.01' },
}

/** Categorias da capa: um cartão por porta, na ordem de `CATEGORIAS`, a mesma fonte da página /trabalhos/. */
export function Categorias() {
  return (
    <section id="categorias" data-numero="05" data-secao="categorias" className="secao categorias" aria-labelledby="categorias-titulo">
      <h2 id="categorias-titulo" className="categorias-titulo">{CATEGORIAS_TITULO}</h2>
      <ul className="categorias-lista">
        {CATEGORIAS.map((c) => {
          const icone = ICONES[c.id]
          return (
            <li key={c.id}>
              <a className="categoria-link toque" href={c.href}>
                {icone && (
                  <span className="categoria-icone" data-cor={icone.cor} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8"
                      strokeLinecap="round" strokeLinejoin="round"><path d={icone.desenho} /></svg>
                  </span>
                )}
                <span className="categoria-nome">{c.nome}</span>
                <span className="categoria-resolve">{c.resolve}</span>
                <span className="categoria-ver" aria-hidden="true">Ver trabalhos</span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
