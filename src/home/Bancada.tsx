// Abertura desenhada (08/12/2026, pedido do dono: "uma animação svg com motion... mostrar site, loja, integração, ia,
// whatsapp", no lugar da foto do IMOB GLOBAL, como a antiga animação do Café Aroma). Um pedido só passa por tudo que
// a gente constrói: o cliente pergunta no WhatsApp, a IA responde e manda o link, a loja vende no Pix, a integração
// baixa o estoque, emite a nota e agenda a entrega, o painel registra e os testes passam. O exemplo é inventado.
// Sem JavaScript, e com prefers-reduced-motion, fica o quadro final parado; fora da tela, a volta não roda.
import { useEffect, useRef, useState } from 'react'

/** Em que milissegundo da volta cada passo acende (o índice + 1 é o número do passo). */
export const PASSOS_DA_BANCADA = [300, 1000, 1900, 2600, 3300, 4100, 4600, 5200, 5600, 6000, 6600, 7300, 8000] as const

/** Quanto o quadro final fica parado antes de a volta recomeçar, e a pausa com a tela limpa. */
const FIM_DA_VOLTA = 10800
const PAUSA = 700

/**
 * Roda a volta enquanto a animação está na tela; parada, mostra o quadro final.
 *
 * @returns o passo atual e o ref do SVG.
 */
function useVoltaDaBancada() {
  const [passo, setPasso] = useState<number>(PASSOS_DA_BANCADA.length)
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let relogios: number[] = []
    const limpar = () => {
      relogios.forEach((r) => window.clearTimeout(r))
      relogios = []
    }
    const volta = () => {
      limpar()
      setPasso(0)
      PASSOS_DA_BANCADA.forEach((ms, i) => relogios.push(window.setTimeout(() => setPasso(i + 1), PAUSA + ms)))
      relogios.push(window.setTimeout(volta, PAUSA + FIM_DA_VOLTA))
    }
    const olho = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) volta()
      else {
        limpar()
        setPasso(PASSOS_DA_BANCADA.length)
      }
    })
    olho.observe(svg)
    return () => {
      olho.disconnect()
      limpar()
    }
  }, [])

  return { passo, ref }
}

/** Abertura animada: WhatsApp com IA, loja, integração, painel e testes, num desenho só. */
export function Bancada() {
  const { passo, ref } = useVoltaDaBancada()
  /** Atributos de uma peça que acende no passo `k`. */
  const em = (k: number) => ({ className: 'b-surge', 'data-on': passo >= k ? '' : undefined })
  const pago = passo >= 7
  return (
    <figure className="bancada">
      <svg ref={ref} className="bancada-svg" viewBox="0 0 400 500" role="img" data-passo={passo}
        aria-label="Animação: o cliente pergunta no WhatsApp, a IA responde e manda o link da loja, o pagamento sai no Pix, a integração baixa o estoque, emite a nota e agenda a entrega, e o pedido aparece no painel com os testes passando.">
        <g aria-hidden="true">
          {/* Celular com o WhatsApp */}
          <rect className="b-aparelho" x="16" y="24" width="152" height="300" rx="22" />
          <rect className="b-whats" x="22" y="30" width="140" height="34" rx="16" />
          <circle cx="40" cy="47" r="9" className="b-avatar" />
          <text x="55" y="45" className="b-t b-t-claro b-forte">Loja Exemplo</text>
          <text x="55" y="57" className="b-t b-t-claro b-mini">Atendimento com IA</text>

          <g {...em(1)}>
            <rect className="b-bolha-cliente" x="64" y="74" width="96" height="34" rx="10" />
            <text x="72" y="88" className="b-t">Tem o tênis</text>
            <text x="72" y="101" className="b-t">branco no 39?</text>
          </g>
          <g className="b-surge b-digitando" data-on={passo >= 2 && passo < 3 ? '' : undefined}>
            <rect className="b-bolha" x="24" y="116" width="44" height="22" rx="10" />
            {[36, 46, 56].map((x, i) => <circle key={x} cx={x} cy="127" r="2.6" className="b-ponto" style={{ animationDelay: `${i * 0.15}s` }} />)}
          </g>
          <g {...em(3)}>
            <rect className="b-bolha" x="24" y="116" width="112" height="34" rx="10" />
            <text x="32" y="130" className="b-t">Tem sim! Separei</text>
            <text x="32" y="143" className="b-t">um par pra você.</text>
            <circle cx="136" cy="118" r="7" className="b-sol" />
            <text x="136" y="121" className="b-t b-mini b-forte" textAnchor="middle">IA</text>
          </g>
          <g {...em(4)}>
            <rect className="b-bolha" x="24" y="158" width="118" height="46" rx="10" />
            <rect className="b-faixa" x="30" y="164" width="34" height="34" rx="6" />
            <path className="b-tenis" d="M34 188c4-1 8-7 10-11 3 3 8 5 13 6 3 1 4 3 4 5z" />
            <text x="70" y="177" className="b-t b-forte">Tênis branco</text>
            <text x="70" y="191" className="b-t b-mini b-suave">loja.exemplo.com</text>
          </g>
          <g {...em(13)}>
            <rect className="b-bolha" x="24" y="214" width="124" height="34" rx="10" />
            <text x="32" y="228" className="b-t">Pago! Chega quinta.</text>
            <text x="32" y="241" className="b-t">A nota vai no e-mail.</text>
          </g>
          <rect className="b-faixa" x="24" y="296" width="136" height="20" rx="10" />

          {/* Do link do WhatsApp para a loja */}
          <path className="b-fio" pathLength={1} data-on={passo >= 4 ? '' : undefined} d="M142 182C164 182 160 104 184 104" />

          {/* Navegador com a loja */}
          <rect className="b-aparelho" x="184" y="24" width="200" height="172" rx="10" />
          <path className="b-barra" d="M184 34a10 10 0 0 1 10-10h180a10 10 0 0 1 10 10v8H184z" />
          {[194, 202, 210].map((x) => <circle key={x} cx={x} cy="33" r="2.4" className="b-bolinha" />)}
          <text x="222" y="36" className="b-t b-mini b-suave">loja.exemplo.com</text>
          <g {...em(5)}>
            <rect className="b-faixa" x="194" y="52" width="76" height="96" rx="6" />
            <path className="b-tenis" d="M202 118c7-2 13-12 16-18 5 5 13 8 21 10 5 1 7 5 7 8z" />
            <text x="280" y="64" className="b-t b-forte">Tênis branco</text>
            <text x="280" y="82" className="b-t b-grande b-forte">R$ 249,90</text>
            {[38, 39, 40].map((n, i) => (
              <g key={n}>
                <rect x={280 + i * 26} y="92" width="22" height="18" rx="4" className={n === 39 ? 'b-sol' : 'b-faixa'} />
                <text x={291 + i * 26} y="105" className="b-t b-mini b-forte" textAnchor="middle">{n}</text>
              </g>
            ))}
            <rect x="280" y="122" width="94" height="24" rx="12" className={pago ? 'b-tinta' : 'b-sol'} />
            <text x="327" y="138" className={`b-t b-forte ${pago ? 'b-t-fundo' : ''}`} textAnchor="middle">
              {pago ? 'Pago no Pix ✓' : 'Comprar'}
            </text>
            <text x="194" y="170" className="b-t b-mini b-suave">Frete calculado pelo CEP</text>
            <rect className="b-faixa" x="194" y="178" width="180" height="6" rx="3" />
          </g>
          <g className="b-surge b-toque" data-on={passo >= 6 && passo < 8 ? '' : undefined}>
            <circle cx="348" cy="136" r="12" className="b-anel" />
            <path d="M344 132l0 15 3.6-3.4 2.4 5.6 2.6-1.1-2.4-5.4h5z" className="b-cursor" />
          </g>

          {/* Integração */}
          <text x="212" y="214" className="b-t b-mini b-forte b-suave">Integração</text>
          <path className="b-fio" pathLength={1} data-on={passo >= 8 ? '' : undefined} d="M200 196V303" />
          {[
            { k: 8, y: 224, texto: 'Estoque: 7 → 6 pares' },
            { k: 9, y: 256, texto: 'Nota fiscal emitida' },
            { k: 10, y: 288, texto: 'Entrega agendada' },
          ].map((c) => (
            <g key={c.k} {...em(c.k)}>
              <path className="b-fio-curto" d={`M200 ${c.y + 13}h12`} />
              <rect className="b-cartao" x="212" y={c.y} width="172" height="26" rx="8" />
              <text x="222" y={c.y + 17} className="b-t">{c.texto}</text>
              <circle cx="370" cy={c.y + 13} r="7" className="b-sol" />
              <path d={`M366.5 ${c.y + 13}l2.4 2.4 4.4-4.6`} className="b-check" />
            </g>
          ))}

          {/* Painel */}
          <rect className="b-aparelho" x="16" y="340" width="180" height="140" rx="14" />
          <text x="30" y="362" className="b-t b-forte">Painel</text>
          <text x="182" y="362" className="b-t b-mini b-suave" textAnchor="end">hoje</text>
          {[28, 40, 22, 46, 34].map((h, i) => (
            <rect key={i} x={32 + i * 24} y={440 - h} width="16" height={h} rx="3" className="b-faixa-forte" />
          ))}
          <rect x="152" y={passo >= 11 ? 384 : 434} width="16" height={passo >= 11 ? 56 : 6} rx="3" className="b-sol b-cresce" />
          <g {...em(11)}>
            <text x="30" y="466" className="b-t">Pedido 128 pago</text>
            <text x="182" y="466" className="b-t b-forte" textAnchor="end">R$ 249,90</text>
          </g>

          {/* Testes */}
          <rect className="b-aparelho" x="212" y="340" width="172" height="140" rx="14" />
          <text x="226" y="362" className="b-t b-forte">Testes</text>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={226 + (i % 2) * 10} y={376 + i * 12} width={[110, 84, 120, 70][i]} height="5" rx="2.5" className="b-faixa-forte" />
          ))}
          <rect x="226" y="432" width="144" height="8" rx="4" className="b-faixa" />
          <rect x="226" y="432" width={passo >= 12 ? 144 : 0} height="8" rx="4" className="b-sol b-enche" />
          <g {...em(12)}>
            <text x="226" y="466" className="b-t">128 de 128 passando</text>
            <circle cx="364" cy="462" r="7" className="b-sol" />
            <path d="M360.5 462l2.4 2.4 4.4-4.6" className="b-check" />
          </g>
        </g>
      </svg>
    </figure>
  )
}
