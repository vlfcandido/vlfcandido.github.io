// Abertura desenhada. 08/12/2026: um pedido só passava por loja, WhatsApp, integração e testes. 27/12/2026, pedido do
// dono: "podia ter o ciclo inteiro do nosso trabalho" e "colocando artes também". Agora a marca de exemplo Pelo Solto
// vai do briefing ao resultado, uma etapa grande por vez, para ler no celular; no fim, as peças aparecem juntas.
// Sem JavaScript, e com prefers-reduced-motion, fica o quadro final parado; fora da tela, a volta não roda.
import { useEffect, useRef, useState } from 'react'
import { CENAS, FUNDO_DO_MURAL, Mural } from './CenasDaBancada'

/** Quanto cada etapa fica na tela, em milissegundos: o tempo de a última peça entrar mais o de ler. */
export const TEMPO_DAS_CENAS = [2900, 2800, 3300, 3000, 2800, 2600, 2600, 3700, 2700, 3100, 2600, 3000] as const

/** O quadro final fica parado este tempo antes de a volta recomeçar. */
const TEMPO_DO_MURAL = 7000
/** Quem chega vê o quadro final por este tempo, e só então a história começa. */
const ESPERA_AO_ABRIR = 2200

/**
 * Roda a volta enquanto a animação está na tela; parada, mostra o quadro final.
 *
 * @returns o índice da etapa (igual a `CENAS.length` no quadro final) e o ref do SVG.
 */
function useVoltaDaBancada() {
  const [cena, setCena] = useState<number>(CENAS.length)
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let relogio = 0
    const mostrar = (i: number) => {
      setCena(i)
      const fim = i === CENAS.length
      relogio = window.setTimeout(() => mostrar(fim ? 0 : i + 1), fim ? TEMPO_DO_MURAL : TEMPO_DAS_CENAS[i])
    }
    const olho = new IntersectionObserver(([e]) => {
      window.clearTimeout(relogio)
      if (e.isIntersecting) relogio = window.setTimeout(() => mostrar(0), ESPERA_AO_ABRIR)
      else setCena(CENAS.length)
    })
    olho.observe(svg)
    return () => {
      olho.disconnect()
      window.clearTimeout(relogio)
    }
  }, [])

  return { cena, ref }
}

/** Abertura animada: o trabalho inteiro numa marca de exemplo, do briefing ao painel. */
export function Bancada() {
  const { cena, ref } = useVoltaDaBancada()
  const fim = cena === CENAS.length
  const largura = 384 / CENAS.length
  return (
    <figure className="bancada">
      <svg ref={ref} className="bancada-svg" viewBox="0 0 400 470" role="img" data-cena={cena}
        aria-label="Animação com uma marca de exemplo, o pet shop Pelo Solto: briefing, estratégia, ideia, concepção da marca, logo e identidade, posts e vídeo, site, atendimento no WhatsApp com IA e Pix, integração, testes, publicação e resultado no painel.">
        <g aria-hidden="true">
          <text x="8" y="17" className="b-conta">{fim ? 'Marca de exemplo: Pelo Solto' : `Etapa ${cena + 1} de ${CENAS.length}`}</text>
          <text x="8" y="44" className="b-nome">{fim ? 'Do briefing ao resultado' : CENAS[cena].nome}</text>
          <clipPath id="b-palco"><rect width="384" height="384" rx="24" /></clipPath>
          <g transform="translate(8 58)">
            <g clipPath="url(#b-palco)">
              {CENAS.map(({ nome, fundo, desenho }, i) => (
                <g key={nome} className="b-cena" data-on={cena === i ? '' : undefined}><rect width="384" height="384" fill={fundo} />{desenho()}</g>
              ))}
              <g className="b-cena" data-on={fim ? '' : undefined}><rect width="384" height="384" fill={FUNDO_DO_MURAL} /><Mural /></g>
            </g>
          </g>
          {CENAS.map(({ nome }, i) => (
            <rect key={nome} x={8 + i * largura} y="454" width={largura - 5} height="6" rx="3" className="b-marca" data-on={i <= cena ? '' : undefined} />
          ))}
        </g>
      </svg>
    </figure>
  )
}
