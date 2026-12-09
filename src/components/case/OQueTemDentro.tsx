// "O que tem dentro" (08/12/2026, pedido do dono: os cases mostravam pouco do que o projeto faz; "se não fica
// muito raso e não mostra nossa expertise"). Uma grade com as funções do projeto, cada uma com um desenho feito
// à mão para ela. Os desenhos ficam todos aqui: quadro de 64 x 64, traço de 1,8 px em `currentColor` e um detalhe
// na cor de destaque. Nada de pacote de ícones.
import type { ReactNode } from 'react'
import type { Funcionalidade, IdDesenhoFuncao } from '../../casos'

/**
 * Desenho de cada função. O `Record` obriga a ter um desenho para cada id de `casos.ts`.
 * Classes: `df-cor` pinta com a cor de destaque, `df-so-cor` pinta sem traço, `df-tampa` cobre o que passa
 * por trás, `df-cheio` é um ponto cheio e `df-fino` afina o traço de um detalhe.
 */
const DESENHOS: Record<IdDesenhoFuncao, ReactNode> = {
  // Planta baixa com um quarto aceso, os vãos das portas e o toque em cima do quarto.
  planta: (
    <>
      <path className="df-so-cor" d="M9 13h20v19H9z" />
      <rect x="9" y="13" width="46" height="38" rx="1.5" />
      <path d="M29 13v19h9v10M9 32h11M47 32h8" />
      <circle cx="18.5" cy="22" r="5.2" className="df-fino" />
      <circle cx="18.5" cy="22" r="1.9" className="df-cheio" />
    </>
  ),
  // Quarto em vista isométrica, com as duas paredes do fundo, a janela e a cama na cor de destaque.
  'vista-3d': (
    <>
      <path d="M10 37V19L32 8l22 11v18L32 48z" />
      <path d="M32 8v18M10 37l22-11 22 11" />
      <path className="df-fino" d="M15 29.5v-8l9-4.5v8z" />
      <path className="df-cor" d="M19 36l13-6.5 10 5-13 6.5z" />
      <path d="M19 36v4l10 5 13-6.5v-4M29 41v4" />
    </>
  ),
  // Etiqueta de preço com o euro e o selo do desconto da bolsa.
  'preco-posto': (
    <>
      <path d="M24 15h27a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3H24L9 32z" />
      <circle cx="21.5" cy="32" r="2.6" />
      <path d="M46 27a7.2 7.2 0 1 0 0 10M31.5 30h9M31.5 34h8" />
      <circle className="df-cor" cx="51" cy="15" r="7.5" />
      <path d="M47.5 15h7" />
    </>
  ),
  // Cartão com a tarja na cor de destaque e o selo de pagamento aprovado.
  'reserva-cartao': (
    <>
      <rect x="7" y="14" width="46" height="31" rx="4" />
      <path className="df-so-cor" d="M7.9 21h44.2v7H7.9z" />
      <path d="M7 21h46M7 28h46M13 37h11" />
      <circle className="df-tampa" cx="47" cy="44" r="10" />
      <path d="M42.4 44.2l3.3 3.3 6-6.6" />
    </>
  ),
  // Recibo guardado ao lado da pessoa dona da conta.
  'area-cliente': (
    <>
      <path d="M8 10h25v42l-4.2-3-4.1 3-4.2-3-4.1 3-4.2-3L8 52z" />
      <path d="M13.5 19h14M13.5 26h14M13.5 33h8" />
      <circle className="df-cor" cx="47.5" cy="25" r="6" />
      <path d="M37.5 47c0-6.5 4.2-10.5 10-10.5s10 4 10 10.5z" />
    </>
  ),
  // Grade de quatro fotos da obra: a casa, o guindaste, o painel solar e o post novo.
  'obra-instagram': (
    <>
      <rect x="9" y="9" width="21" height="21" rx="3.5" />
      <rect x="34" y="9" width="21" height="21" rx="3.5" />
      <rect x="9" y="34" width="21" height="21" rx="3.5" />
      <rect className="df-cor" x="34" y="34" width="21" height="21" rx="3.5" />
      <path className="df-fino" d="M14 25v-7l5.5-4 5.5 4v7zM39.5 25V14.5h11M39.5 14.5l-2.5 3M48 14.5v4M13.5 50l2.5-9h9l2.5 9zM19 41l-1 9M22 41l1 9" />
      <path d="M44.5 48.6l-3.9-3.8a2.5 2.5 0 1 1 3.9-3 2.5 2.5 0 1 1 3.9 3z" />
    </>
  ),
  // Calendário de doze meses, com o mês da abertura marcado.
  contagem: (
    <>
      <rect x="9" y="13" width="46" height="41" rx="4" />
      <path d="M9 23.5h46M21 8.5v8M43 8.5v8" />
      <g className="df-cheio">
        <circle cx="18.5" cy="31" r="1.5" />
        <circle cx="27.5" cy="31" r="1.5" />
        <circle cx="36.5" cy="31" r="1.5" />
        <circle cx="45.5" cy="31" r="1.5" />
        <circle cx="18.5" cy="38.5" r="1.5" />
        <circle cx="27.5" cy="38.5" r="1.5" />
        <circle cx="45.5" cy="38.5" r="1.5" />
        <circle cx="18.5" cy="46" r="1.5" />
        <circle cx="27.5" cy="46" r="1.5" />
        <circle cx="36.5" cy="46" r="1.5" />
        <circle cx="45.5" cy="46" r="1.5" />
      </g>
      <circle className="df-cor" cx="36.5" cy="38.5" r="4.6" />
    </>
  ),
  // Dois balões de fala, um para cada língua.
  'duas-linguas': (
    <>
      <path d="M14 9h20a6 6 0 0 1 6 6v11a6 6 0 0 1-6 6H22l-6 5.5V32h-2a6 6 0 0 1-6-6V15a6 6 0 0 1 6-6z" />
      <path className="df-cor" d="M30 28h20a6 6 0 0 1 6 6v11a6 6 0 0 1-6 6h-2v5.5L42 51H30a6 6 0 0 1-6-6V34a6 6 0 0 1 6-6z" />
      <text x="24" y="24.6" textAnchor="middle">
        IT
      </text>
      <text x="40" y="43.6" textAnchor="middle" className="df-sobre-cor">
        EN
      </text>
    </>
  ),
}

/**
 * Desenho de uma função do projeto, em SVG. É decoração: o título do cartão já diz o que ele mostra.
 *
 * @param props.id id do desenho em `casos.ts`.
 */
export function DesenhoFuncao({ id }: { id: IdDesenhoFuncao }) {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" className="dentro-desenho" data-desenho={id}>
      {DESENHOS[id]}
    </svg>
  )
}

/**
 * Seção "O que tem dentro" da página de case: uma grade de cartões, um por função do projeto, cada um com o
 * desenho, o título e uma linha. Sem funções, não renderiza nada.
 *
 * @param props.funcionalidades lista do case, na ordem em que aparece.
 */
export function OQueTemDentro({ funcionalidades }: { funcionalidades?: Funcionalidade[] }) {
  if (!funcionalidades || funcionalidades.length === 0) return null
  return (
    <section aria-labelledby="case-dentro" className="case-dentro mt-14">
      <h2 id="case-dentro" className="text-[1.6rem] leading-[1.2] font-semibold sm:text-[2rem]">
        O que tem dentro
      </h2>
      {/* Seis funções fecham em três colunas; sete ou oito, em quatro. Com número ímpar, o CSS completa a última célula. */}
      <ul
        className="dentro-grade mt-6"
        data-colunas={funcionalidades.length === 6 ? 3 : 4}
        data-impar={funcionalidades.length % 2 === 1 || undefined}
      >
        {funcionalidades.map((f) => (
          <li key={f.desenho} className="dentro-cartao">
            <DesenhoFuncao id={f.desenho} />
            <h3 className="dentro-titulo">{f.titulo}</h3>
            <p className="dentro-linha">{f.linha}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
