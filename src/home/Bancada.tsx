// Abertura desenhada (08/12/2026, pedido do dono: "uma animação svg com motion... mostrar site, loja, integração, ia,
// whatsapp", no lugar da foto do IMOB GLOBAL, como a antiga animação do Café Aroma). Um pedido só passa por tudo que
// a gente constrói: o cliente pergunta no WhatsApp, a IA responde e manda o link, a loja vende no Pix, a integração
// baixa o estoque, emite a nota e agenda a entrega, o painel registra e os testes passam. O exemplo é inventado.
// 28/12/2026, dono: "igual era antes só adicionando as novas etapas". O pedido segue igual; em cima dele entrou o começo
// do trabalho (briefing, estratégia, ideia, marca, arte e vídeo), no mesmo traço, e a loja termina "No ar". Sem imagens.
// Sem JavaScript, e com prefers-reduced-motion, fica o quadro final parado; fora da tela, a volta não roda.
import { useEffect, useRef, useState } from 'react'

/** Em que milissegundo da volta cada passo acende (o índice + 1 é o número do passo). */
// 15/12/2026: o pedido enche em 7 s (antes 9,3 s). 28/12/2026: antes dele vêm 6 passos do começo do trabalho, e no fim a publicação.
const COMECO = [200, 1100, 2000, 2900, 3700, 4500]
const PEDIDO = [200, 800, 1600, 2200, 2800, 3500, 3900, 4400, 4800, 5200, 5700, 6300, 7000].map((ms) => 5300 + ms)
export const PASSOS_DA_BANCADA: readonly number[] = [...COMECO, ...PEDIDO, 13100]

/** Quanto o quadro final fica parado antes de a volta recomeçar, e a pausa com a tela limpa. 08/12/2026, revisão:
 *  o quadro cheio ficava só 3 s na tela; agora fica 7 s. */
const FIM_DA_VOLTA = 20100
const PAUSA = 700
/** 15/12/2026: quem chega vê o desenho inteiro por este tempo, e só então a história começa. Antes a primeira coisa
 *  que aparecia eram os quadros vazios. */
const ESPERA_AO_ABRIR = 2500
/** Quem sai e volta à abertura reencontra o quadro final, que fica este tempo antes de a volta recomeçar. */
const ESPERA_AO_VOLTAR = 6000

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
    let jaRodou = false
    const olho = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        // A primeira vez o desenho cheio fica um instante e a volta começa; depois, quem rolou e voltou vê o quadro final antes de ela
        // recomeçar (08/12/2026, revisão: antes a pessoa voltava ao topo e achava os quadros vazios).
        limpar()
        relogios.push(window.setTimeout(volta, jaRodou ? ESPERA_AO_VOLTAR : ESPERA_AO_ABRIR))
        jaRodou = true
      } else {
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
  const pago = passo >= 13
  return (
    <figure className="bancada">
      <svg ref={ref} className="bancada-svg" viewBox="0 10 400 612" role="img" data-passo={passo}
        aria-label="Animação: o trabalho começa no briefing e passa por estratégia, ideia, marca, arte e vídeo. Depois o cliente pergunta no WhatsApp, a IA responde e manda o link da loja, o pagamento sai no Pix, a integração baixa o estoque, emite a nota e agenda a entrega, e o pedido aparece no painel com os testes passando e a loja no ar.">
        <g aria-hidden="true">
          {/* O começo do trabalho: cinco quadros em fila, ligados por um fio */}
          {['Briefing', 'Estratégia', 'Ideia', 'Marca', 'Arte e vídeo'].map((nome, i) => (
            <g key={nome}>
              <rect className="b-aparelho" x={16 + i * 73} y="20" width={i === 4 ? 76 : 65} height="104" rx="12" />
              <text x={i === 4 ? 346 : 48.5 + i * 73} y="38" className="b-t b-mini b-forte" textAnchor="middle">{nome}</text>
              {i > 0 && <path className="b-fio" pathLength={1} data-on={passo >= [0, 2, 3, 4, 6][i] ? '' : undefined} d={`M${8 + i * 73} 72h8`} />}
            </g>
          ))}
          {/* Briefing: a folha com o que o cliente contou */}
          <g transform="translate(-1.1 0)">
            <rect className="b-faixa" x="29" y="50" width="41" height="60" rx="5" />
            <rect className="b-faixa-forte" x="41" y="46" width="17" height="8" rx="3" />
            <g {...em(1)}>
              {[65, 80, 95].map((y) => (
                <g key={y}><path d={`M34 ${y}l2.3 2.3 4-4.4`} className="b-icone b-traco-sol" /><path d={`M45 ${y}h${y === 80 ? 14 : 19}`} className="b-icone" /></g>
              ))}
            </g>
          </g>
          {/* Estratégia: o caminho até o alvo */}
          <g transform="translate(-3.3 0)">
            <circle cx="108" cy="104" r="4.5" className="b-icone" />
            <g {...em(2)}>
              <path d="M112.5 104h17a9.5 9.5 0 0 0 0-19h-9a9.5 9.5 0 0 1-2.5-18.6" className="b-icone b-tracejado" />
              <circle cx="133" cy="62" r="12" className="b-icone" />
              <circle cx="133" cy="62" r="5" className="b-sol" />
            </g>
          </g>
          {/* Ideia: a lâmpada que acende */}
          <g transform="translate(-5.5 0)">
            <path d="M194 97v-5c-5-3.5-9-9-9-16a15 15 0 0 1 30 0c0 7-4 12.5-9 16v5z" className="b-icone" />
            <g {...em(3)}>
              <path d="M194 97v-5c-5-3.5-9-9-9-16a15 15 0 0 1 30 0c0 7-4 12.5-9 16v5z" className="b-sol" />
              <path d="M200 55v-6M181 62l-4-4M219 62l4-4M178 78h-5M222 78h5" className="b-icone b-traco-sol" />
            </g>
            <path d="M195 102h10M197 107h6" className="b-icone" />
          </g>
          {/* Marca: o rascunho com as guias, depois o símbolo e as cores */}
          <g transform="translate(-7.7 0)">
            <g {...em(4)}>
              <circle cx="275.2" cy="70" r="21" className="b-icone b-guia" />
              <path d="M248 70h54M275.2 46v48" className="b-icone b-guia" />
              <path className="b-tenis" d="M259 78c5-1 9-9 11.5-13 3.5 4 9.5 6 15.5 7.5 4 1 5 4 5 5.500z" />
            </g>
            <g {...em(5)}>
              <path className="b-tenis b-tenis-sol" d="M259 78c5-1 9-9 11.5-13 3.5 4 9.5 6 15.5 7.5 4 1 5 4 5 5.500z" />
              {['b-sol', 'b-tinta', 'b-faixa-forte'].map((cor, i) => <rect key={cor} x={255.2 + i * 14.5} y="101" width="11" height="11" rx="3" className={cor} />)}
            </g>
          </g>
          {/* Arte e vídeo: o post com o tênis e o vídeo na frente */}
          <g transform="translate(-4.4 0)">
            <rect className="b-faixa" x="325" y="50" width="38" height="46" rx="5" />
            <g {...em(6)}>
              <path className="b-tenis b-tenis-sol" d="M329 76c4-1 7-7 9-10.5 3 3 7.5 5 12.5 6 3 1 4 3 4 4.500z" />
              <path d="M330 85h17M330 90h10" className="b-icone" />
              <rect className="b-cartao b-video" x="350" y="70" width="24" height="42" rx="5" />
              <circle cx="362" cy="91" r="8" className="b-sol" /><path d="M359.8 87l6 4-6 4z" className="b-estrela" />
            </g>
          </g>
          {/* A arte traz o cliente para o WhatsApp */}
          <path className="b-fio" pathLength={1} data-on={passo >= 7 ? '' : undefined} d="M346 124v5a8 8 0 0 1-8 8H100a8 8 0 0 0-8 8v5" />
          <circle r="4" className="b-viajante" data-on={passo >= 7 && passo < 9 ? '' : undefined}
            style={{ offsetPath: "path('M346 124v5a8 8 0 0 1-8 8H100a8 8 0 0 0-8 8v5')" }} />

          <g transform="translate(0 126)">
          {/* Celular com o WhatsApp */}
          <rect className="b-aparelho" x="16" y="24" width="152" height="300" rx="22" />
          <rect className="b-whats" x="22" y="30" width="140" height="34" rx="16" />
          <circle cx="40" cy="47" r="9" className="b-avatar" />
          <text x="55" y="45" className="b-t b-t-claro b-forte">Loja Exemplo</text>
          <text x="55" y="57" className="b-t b-t-claro b-mini">Atendimento com IA</text>

          <g {...em(7)}>
            <rect className="b-bolha-cliente" x="58" y="74" width="102" height="36" rx="10" />
            <text x="66" y="88" className="b-t">Tem o tênis</text>
            <text x="66" y="101" className="b-t">branco no 39?</text>
            <path d="M144 104l2 2 3.5-3.8M148 104l2 2 3.5-3.8" className={`b-lido ${passo >= 9 ? 'b-lido-azul' : ''}`} />
          </g>
          <g className="b-surge b-digitando" data-on={passo >= 8 && passo < 9 ? '' : undefined}>
            <rect className="b-bolha" x="24" y="116" width="44" height="22" rx="10" />
            {[36, 46, 56].map((x, i) => <circle key={x} cx={x} cy="127" r="2.6" className="b-ponto" style={{ animationDelay: `${i * 0.15}s` }} />)}
          </g>
          <g {...em(9)}>
            <rect className="b-bolha" x="24" y="116" width="112" height="34" rx="10" />
            <text x="32" y="130" className="b-t">Tem sim! Separei</text>
            <text x="32" y="143" className="b-t">um par pra você.</text>
            <circle cx="136" cy="118" r="8" className="b-sol" />
            <path d="M136 112.6l1.4 3.9 3.9 1.5-3.9 1.4-1.4 3.9-1.4-3.9-3.9-1.4 3.9-1.5z" className="b-estrela" />
          </g>
          <g {...em(10)}>
            <rect className="b-bolha" x="24" y="158" width="130" height="46" rx="10" />
            <rect className="b-faixa" x="30" y="164" width="34" height="34" rx="6" />
            <path className="b-tenis" d="M34 188c4-1 8-7 10-11 3 3 8 5 13 6 3 1 4 3 4 5z" />
            <text x="70" y="177" className="b-t b-forte">Tênis branco</text>
            <text x="70" y="191" className="b-t b-mini b-suave">loja.exemplo.com</text>
          </g>
          <g {...em(19)}>
            <rect className="b-bolha" x="24" y="214" width="124" height="34" rx="10" />
            <text x="32" y="228" className="b-t">Pago! Chega quinta.</text>
            <text x="32" y="241" className="b-t">A nota vai no e-mail.</text>
          </g>
          <rect className="b-faixa" x="24" y="296" width="116" height="20" rx="10" />
          <text x="34" y="309" className="b-t b-mini b-suave">Mensagem</text>
          <circle cx="152" cy="306" r="10" className="b-whats" />
          <path d="M148 306h8M153 302.5l3.5 3.5-3.5 3.5" className="b-seta-envio" />

          {/* Do link do WhatsApp para a loja */}
          <path className="b-fio" pathLength={1} data-on={passo >= 10 ? '' : undefined} d="M154 182C172 182 164 104 184 104" />
          <circle r="4" className="b-viajante" data-on={passo >= 10 && passo < 12 ? '' : undefined}
            style={{ offsetPath: "path('M154 182C172 182 164 104 184 104')" }} />

          {/* Navegador com a loja */}
          <rect className="b-aparelho" x="184" y="24" width="200" height="172" rx="10" />
          <path className="b-barra" d="M184 34a10 10 0 0 1 10-10h180a10 10 0 0 1 10 10v8H184z" />
          {[194, 202, 210].map((x) => <circle key={x} cx={x} cy="33" r="2.4" className="b-bolinha" />)}
          <text x="222" y="36" className="b-t b-mini b-suave">loja.exemplo.com</text>
          <g {...em(20)}>
            <rect className="b-whats" x="330" y="26.5" width="48" height="13.5" rx="6.7" />
            <text x="354" y="36.7" className="b-t b-t-claro b-mini b-forte" textAnchor="middle">No ar</text>
          </g>
          <g {...em(11)}>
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
          <g className="b-toque" data-on={passo >= 12 && passo < 14 ? '' : undefined}>
            <circle cx="348" cy="136" r="12" className="b-anel" />
            <path d="M344 132l0 15 3.6-3.4 2.4 5.6 2.6-1.1-2.4-5.4h5z" className="b-cursor" />
          </g>

          {/* Integração */}
          <text x="212" y="214" className="b-t b-mini b-forte b-suave">Integração</text>
          <path className="b-fio" pathLength={1} data-on={passo >= 14 ? '' : undefined} d="M200 196V303" />
          <circle r="4" className="b-viajante b-viajante-longo" data-on={passo >= 14 && passo < 17 ? '' : undefined}
            style={{ offsetPath: "path('M200 196V303')" }} />
          {[
            { k: 14, y: 224, texto: 'Estoque: 7 → 6 pares', icone: 'M226 233l6-3 6 3v7l-6 3-6-3zM226 233l6 3 6-3M232 236v7' },
            { k: 15, y: 256, texto: 'Nota fiscal emitida', icone: 'M227 261h8l3 3v11h-11zM230 267h5M230 271h5' },
            { k: 16, y: 288, texto: 'Entrega agendada', icone: 'M225 296h9v8h-9zM234 299h4l2 3v2h-6M228 306a1.6 1.6 0 1 0 0 .1M237 306a1.6 1.6 0 1 0 0 .1' },
          ].map((c) => (
            <g key={c.k} {...em(c.k)}>
              <path className="b-fio-curto" d={`M200 ${c.y + 13}h12`} />
              <rect className="b-cartao" x="212" y={c.y} width="172" height="26" rx="8" />
              <path d={c.icone} className="b-icone" />
              <text x="246" y={c.y + 17} className="b-t">{c.texto}</text>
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
          <rect x="152" y={passo >= 17 ? 384 : 434} width="16" height={passo >= 17 ? 56 : 6} rx="3" className="b-sol b-cresce" />
          <g {...em(17)}>
            <text x="30" y="466" className="b-t">Pedido 128 pago</text>
            <text x="182" y="466" className="b-t b-forte" textAnchor="end">R$ 249,90</text>
          </g>

          {/* Testes */}
          <rect className="b-aparelho" x="212" y="340" width="172" height="140" rx="14" />
          <text x="226" y="362" className="b-t b-forte">Testes</text>
          {['o Pix confirma o pedido', 'o estoque baixa 1 par', 'a nota sai com o CPF'].map((nome, i) => (
            <g key={nome} className="b-surge" data-on={passo >= 18 ? '' : undefined} style={{ transitionDelay: passo >= 18 ? `${i * 180}ms` : '0ms' }}>
              <circle cx="231" cy={380 + i * 16} r="5" className="b-ok" />
              <path d={`M228.6 ${380 + i * 16}l1.7 1.7 3-3.2`} className="b-check-claro" />
              <text x="242" y={383.5 + i * 16} className="b-t b-mini">{nome}</text>
            </g>
          ))}
          <rect x="226" y="432" width="144" height="8" rx="4" className="b-faixa" />
          <rect x="226" y="432" width={passo >= 18 ? 144 : 0} height="8" rx="4" className="b-sol b-enche" />
          <g {...em(18)}>
            <text x="226" y="466" className="b-t">128 de 128 passando</text>
            <circle cx="364" cy="462" r="7" className="b-sol" />
            <path d="M360.5 462l2.4 2.4 4.4-4.6" className="b-check" />
          </g>
          </g>
        </g>
      </svg>
    </figure>
  )
}
