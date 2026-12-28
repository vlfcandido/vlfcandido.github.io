// Abertura desenhada (08/12/2026, pedido do dono: "uma animação svg com motion... mostrar site, loja, integração, ia,
// whatsapp", no lugar da foto do IMOB GLOBAL, como a antiga animação do Café Aroma). Um pedido só passa por tudo que
// a gente constrói: o cliente pergunta no WhatsApp, a IA responde e manda o link, a loja vende no Pix, a integração
// baixa o estoque, emite a nota e agenda a entrega, o painel registra e os testes passam. O exemplo é inventado.
// 28/12/2026, dono: "igual era antes só adicionando as novas etapas". Em cima do pedido entrou o começo do trabalho
// (briefing, estratégia, ideia, marca, arte e vídeo), no mesmo traço, e a loja termina "No ar". Sem imagens.
// 28/12/2026, dono: "tem que ser mais bonito, mais interativo, mais visual". Nenhum quadro fica vazio (o que ainda não
// aconteceu aparece apagado ou esperando), cada parte responde ao toque e ao mouse, e tocar na Marca troca a cor de tudo.
// Sem JavaScript, e com prefers-reduced-motion, fica o quadro final parado; fora da tela, a volta não roda.
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'

/** Em que milissegundo da volta cada passo acende (o índice + 1 é o número do passo). */
const COMECO = [200, 1100, 2000, 2900, 3700, 4500]
const PEDIDO = [200, 800, 1600, 2200, 2800, 3500, 3900, 4400, 4800, 5200, 5700, 6300, 7000].map((ms) => 5300 + ms)
export const PASSOS_DA_BANCADA: readonly number[] = [...COMECO, ...PEDIDO, 13100]
const TOTAL = PASSOS_DA_BANCADA.length

/** A volta inteira, com 7 s de quadro final parado, e a pausa antes do primeiro passo. */
const FIM_DA_VOLTA = 20100
const PAUSA = 700
/** Quem chega vê o desenho inteiro por este tempo, e só então a história começa (15/12/2026). */
const ESPERA_AO_ABRIR = 2500
/** Quem sai e volta à abertura reencontra o quadro final, que fica este tempo antes de a volta recomeçar. */
const ESPERA_AO_VOLTAR = 6000
/** A parte escolhida pelo toque fica em destaque por este tempo; com o mouse, solta logo que ele sai. */
const SOLTA_TOQUE = 9000
const SOLTA_MOUSE = 700
/** Intervalo entre os passos quando uma parte repete a própria cena. */
const RITMO_DA_PARTE = 600

/** Cada parte que se pode tocar: a área no desenho (x, y, largura, altura), os passos dela e o que ela faz. */
export const PARTES = [
  { id: 'briefing', nome: 'Briefing', texto: 'Pergunto até entender o que você precisa.', area: [16, 20, 65, 104], de: 1, ate: 1 },
  { id: 'estrategia', nome: 'Estratégia', texto: 'Escolho o caminho antes de desenhar.', area: [89, 20, 65, 104], de: 2, ate: 2 },
  { id: 'ideia', nome: 'Ideia', texto: 'Uma ideia só, que puxa todo o resto.', area: [162, 20, 65, 104], de: 3, ate: 3 },
  { id: 'marca', nome: 'Marca', texto: 'Toque e a cor muda no desenho todo.', area: [235, 20, 65, 104], de: 4, ate: 5 },
  { id: 'arte', nome: 'Arte e vídeo', texto: 'Posts e vídeos que levam gente até você.', area: [308, 20, 76, 104], de: 6, ate: 6 },
  { id: 'whats', nome: 'WhatsApp com IA', texto: 'Responde na hora e já manda o produto.', area: [16, 150, 152, 300], de: 7, ate: 10 },
  { id: 'loja', nome: 'Loja', texto: 'O cliente escolhe, toca e paga no Pix.', area: [184, 150, 200, 172], de: 11, ate: 13 },
  { id: 'integracao', nome: 'Integração', texto: 'Estoque, nota e entrega andam sozinhos.', area: [196, 326, 188, 118], de: 14, ate: 16 },
  { id: 'painel', nome: 'Painel', texto: 'Cada venda aparece para você na hora.', area: [16, 466, 180, 140], de: 17, ate: 17 },
  { id: 'testes', nome: 'Testes', texto: 'Confiro tudo antes de ir ao ar.', area: [212, 466, 172, 140], de: 18, ate: 18 },
] as const
type IdDaParte = (typeof PARTES)[number]['id']

/** As cores que a Marca oferece; a primeira é a do próprio site. */
const CORES = [undefined, '#ff8a63', '#f5b544', '#b79bff'] as const

/** O que a legenda conta enquanto a volta corre sozinha: uma frase por ato, para dar tempo de ler. */
function atoDo(passo: number) {
  if (passo < 1 || passo >= TOTAL) return 'Da primeira conversa ao site no ar'
  if (passo < 7) return 'Primeiro, entender o seu negócio'
  if (passo < 17) return 'Depois, o atendimento anda sozinho'
  return 'E tudo é testado antes de ir ao ar'
}

/** Roda a volta enquanto a animação está na tela e deixa a pessoa escolher uma parte, que repete a própria cena. */
function useVoltaDaBancada() {
  const [passo, setPasso] = useState<number>(TOTAL)
  const [escolhida, setEscolhida] = useState<IdDaParte | null>(null)
  const [passoDaParte, setPassoDaParte] = useState(0)
  const ref = useRef<SVGSVGElement>(null)
  const relogios = useRef<number[]>([])
  const parado = useRef(true)

  const limpar = useCallback(() => {
    relogios.current.forEach((r) => window.clearTimeout(r))
    relogios.current = []
  }, [])
  const depois = useCallback((ms: number, faz: () => void) => {
    relogios.current.push(window.setTimeout(faz, ms))
  }, [])
  const volta = useCallback(() => {
    limpar()
    if (parado.current) return
    const roda = () => {
      limpar()
      setPasso(0)
      PASSOS_DA_BANCADA.forEach((ms, i) => depois(PAUSA + ms, () => setPasso(i + 1)))
      depois(PAUSA + FIM_DA_VOLTA, roda)
    }
    roda()
  }, [depois, limpar])

  const soltar = useCallback((ms: number) => {
    limpar()
    depois(ms, () => {
      setEscolhida(null)
      setPasso(TOTAL)
      depois(ESPERA_AO_ABRIR, volta)
    })
  }, [depois, limpar, volta])

  const escolher = useCallback((id: IdDaParte, soltaEm?: number) => {
    const parte = PARTES.find((p) => p.id === id)!
    limpar()
    setEscolhida(id)
    setPasso(TOTAL)
    const fim = parte.ate + 1
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPassoDaParte(fim)
    else {
      setPassoDaParte(parte.de - 1)
      for (let k = parte.de; k <= fim; k++) depois(250 + (k - parte.de) * RITMO_DA_PARTE, () => setPassoDaParte(k))
    }
    if (soltaEm) {
      depois(soltaEm, () => {
        setEscolhida(null)
        depois(ESPERA_AO_ABRIR, volta)
      })
    }
  }, [depois, limpar, volta])

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let jaRodou = false
    const olho = new IntersectionObserver(([e]) => {
      limpar()
      parado.current = quieto || !e.isIntersecting
      if (parado.current) {
        setEscolhida(null)
        setPasso(TOTAL)
        return
      }
      // Na primeira vez o desenho cheio fica um instante; quem rolou e voltou vê o quadro final antes de a volta recomeçar.
      depois(jaRodou ? ESPERA_AO_VOLTAR : ESPERA_AO_ABRIR, volta)
      jaRodou = true
    })
    olho.observe(svg)
    return () => {
      olho.disconnect()
      limpar()
    }
  }, [depois, limpar, volta])

  return { passo, passoDaParte, escolhida, escolher, soltar, ref }
}

/** O tênis do exemplo, desenhado em traço num quadro de 100 por 56. Sem `cor`, fica só o risco. */
function Tenis({ x, y, largura, cor }: { x: number; y: number; largura: number; cor: boolean }) {
  const escala = largura / 100
  return (
    <g className="b-tenis" data-cor={cor ? '' : undefined} transform={`translate(${x} ${y}) scale(${escala})`}
      style={{ strokeWidth: Math.min(1.5 / escala, 4.4) }}>
      <path className="b-tenis-corpo" d="M8 42C6 30 8 17 11 8c5 5 15 5 21-3l10-2c7 12 18 21 33 24 13 3 21 7 21 15z" />
      <path className="b-tenis-faixa" d="M27 42c10-3 19-9 23-19l9 5c-4 8-10 12-18 14z" />
      <path className="b-tenis-sola" d="M6 41h91c1 8-3 11-9 11H14c-6 0-9-3-8-11z" />
      <path className="b-tenis-risco" d="M75 41c0-7 4-11 10-12M43 15l8-6M50 22l8-6M58 28l7-6" />
    </g>
  )
}

/** Abertura animada e tocável: do briefing ao site no ar, num desenho só. */
export function Bancada() {
  const { passo, passoDaParte, escolhida, escolher, soltar, ref } = useVoltaDaBancada()
  const [cor, setCor] = useState(0)
  const foco = PARTES.find((p) => p.id === escolhida)
  /** Se o passo `k` já aconteceu. Com uma parte escolhida, só os passos dela correm; o resto fica pronto. */
  const foi = (k: number) => (foco && k >= foco.de && k <= foco.ate ? passoDaParte >= k : passo >= k)
  /** Se o momento está entre os passos `a` (inclusive) e `b`, para o que aparece e some. */
  const entre = (a: number, b: number) => {
    const agora = foco ? passoDaParte : passo
    return agora >= a && agora < b
  }
  const on = (sim: boolean) => (sim ? '' : undefined)
  const em = (k: number) => ({ className: 'b-surge', 'data-on': on(foi(k)) })
  /** Atributos do grupo de uma parte: acesa na vez dela, crescida quando escolhida, apagada quando a escolhida é outra. */
  const parte = (id: IdDaParte) => {
    const p = PARTES.find((q) => q.id === id)!
    return {
      className: 'b-parte',
      'data-vez': on(!foco && passo < TOTAL && passo >= p.de && passo <= p.ate),
      'data-escolhida': on(escolhida === id),
      'data-apagada': on(!!foco && escolhida !== id),
    }
  }
  const quadro = (i: number, corDoQuadro: string, dentro: ReactNode) => {
    const p = PARTES[i]
    const [x, y, l, a] = p.area
    return (
      <g key={p.id} {...parte(p.id)} style={{ '--c': `var(--chip-${corDoQuadro})` } as CSSProperties}>
        <rect className="b-aparelho" x={x} y={y} width={l} height={a} rx="12" />
        <circle className="b-mancha" cx={x + l / 2} cy="78" r="27" />
        <text x={x + l / 2} y="38" className="b-t b-mini b-forte" textAnchor="middle">{p.nome}</text>
        {dentro}
      </g>
    )
  }
  const pago = foi(13)
  const vendeu = foi(17)
  const testou = foi(18)

  const doMouse = (faz: () => void) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') faz()
  }

  return (
    <figure className="bancada">
      <figcaption className="bancada-legenda" aria-live={foco ? 'polite' : 'off'}>
        <strong>{foco ? foco.nome : atoDo(passo)}</strong>
        <span>{foco ? foco.texto : 'Toque no desenho para ver cada parte.'}</span>
      </figcaption>
      <div className="bancada-quadro">
        <svg ref={ref} className="bancada-svg" viewBox="0 10 400 612" role="img" data-passo={passo}
          style={CORES[cor] ? ({ '--capa-sol': CORES[cor] } as CSSProperties) : undefined}
          aria-label="Animação: o trabalho começa no briefing e passa por estratégia, ideia, marca, arte e vídeo. Depois o cliente pergunta no WhatsApp, a IA responde e manda o link da loja, o pagamento sai no Pix, a integração baixa o estoque, emite a nota e agenda a entrega, e o pedido aparece no painel com os testes passando e a loja no ar.">
          <defs>
            <linearGradient id="b-vidro" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="b-vidro-alto" /><stop offset="1" className="b-vidro-baixo" />
            </linearGradient>
          </defs>
          <g aria-hidden="true">
            {/* O começo do trabalho: cinco quadros em fila, ligados por um fio */}
            {[2, 3, 4, 6].map((k, i) => (
              <path key={k} className="b-fio" pathLength={1} data-on={on(foi(k))} d={`M${81 + i * 73} 72h8`} />
            ))}
            {quadro(0, 'lilas', <>
              <rect className="b-folha" x="28" y="51" width="41" height="59" rx="5" />
              <rect className="b-cor" x="40" y="47" width="17" height="8" rx="3" />
              {[66, 81, 96].map((y, i) => (
                <g key={y}>
                  <rect className="b-caixinha" x="33" y={y - 4.5} width="9" height="9" rx="2.5" />
                  <path d={`M46 ${y}h${[18, 12, 16][i]}`} className="b-icone b-fraco" />
                  <path d={`M35 ${y}l2 2.2 4.4-5`} pathLength={1} data-on={on(foi(1))} className="b-risca b-traco-cor" style={{ transitionDelay: foi(1) ? `${i * 160}ms` : '0ms' }} />
                </g>
              ))}
            </>)}
            {quadro(1, 'coral', <>
              <path d="M109.2 104h17a9.5 9.5 0 0 0 0-19h-9a9.5 9.5 0 0 1-2.5-18.6" className="b-icone b-tracejado" />
              <circle cx="104.7" cy="104" r="4.5" className="b-icone b-cheio" />
              <circle cx="129.7" cy="62" r="12.5" className="b-icone b-cheio" />
              <circle cx="129.7" cy="62" r="7.5" className="b-icone b-traco-cor" />
              <circle cx="129.7" cy="62" r="3" className="b-cor" />
              <g {...em(2)}>
                <path d="M129.7 62l13-13M142.7 49v-5.5M142.7 49h5.5" className="b-icone b-seta" />
              </g>
              <circle r="3.6" className="b-anda" data-on={on(foi(2))}
                style={{ offsetPath: "path('M104.7 104h21.5a9.5 9.5 0 0 0 0-19h-9a9.5 9.5 0 0 1-2.5-18.6')" }} />
            </>)}
            {quadro(2, 'sol', <>
              <circle className="b-clarao" data-on={on(foi(3))} cx="194.5" cy="76" r="25" />
              <path d="M188.5 97v-5c-5-3.5-9-9-9-16a15 15 0 0 1 30 0c0 7-4 12.5-9 16v5z" className="b-lampada" data-on={on(foi(3))} />
              <path d="M190.5 91v-10l-3.5-4M198.5 91v-10l3.5-4" className="b-icone b-fraco" />
              <path d="M194.5 54v-6M175.5 61l-4-4M213.5 61l4-4M173 77h-5.5M216 77h5.5" className="b-surge b-icone b-traco-cor" data-on={on(foi(3))} />
              <path d="M189.5 102h10M191.5 107h6" className="b-icone" />
            </>)}
            {quadro(3, 'mar', <>
              <circle cx="267.5" cy="74" r="22" className="b-icone b-guia" />
              <path d="M240 74h55M267.5 49v48" className="b-icone b-guia" />
              <Tenis x={245.5} y={60} largura={44} cor={foi(5)} />
              {CORES.map((c, i) => (
                <circle key={i} cx={248 + i * 13} cy="108" r="4.6" className="b-amostra" data-on={on(i === cor)}
                  style={{ fill: c ?? 'var(--cor-do-site)' }} />
              ))}
            </>)}
            {quadro(4, 'mata', <>
              <rect className="b-folha" x="317" y="50" width="42" height="52" rx="5" />
              <rect className="b-cor b-meio" x="320" y="53" width="36" height="28" rx="3" />
              <Tenis x={322} y={59} largura={31} cor={foi(6)} />
              <path d="M322 87h15M322 93h9" className="b-icone b-fraco" />
              <g {...em(6)}>
                <rect className="b-video" x="345" y="68" width="29" height="45" rx="6" />
                <circle cx="359.5" cy="87" r="8" className="b-sol" /><path d="M357.3 83l6 4-6 4z" className="b-estrela" />
                <path d="M350 105h19" className="b-icone b-fraco" />
                <path d="M350 105h19" pathLength={1} data-on={on(foi(6))} className="b-risca b-toca" />
              </g>
            </>)}

            {/* A arte traz o cliente para o WhatsApp */}
            <path className="b-fio" pathLength={1} data-on={on(foi(7))} d="M346 124v5a8 8 0 0 1-8 8H100a8 8 0 0 0-8 8v5" />
            <circle r="4" className="b-viajante" data-on={on(entre(7, 9))}
              style={{ offsetPath: "path('M346 124v5a8 8 0 0 1-8 8H100a8 8 0 0 0-8 8v5')" }} />

            <g transform="translate(0 126)">
              {/* Celular com o WhatsApp */}
              <g {...parte('whats')}>
                <rect className="b-aparelho" x="16" y="24" width="152" height="300" rx="22" />
                <rect className="b-whats" x="22" y="30" width="140" height="34" rx="16" />
                <circle cx="40" cy="47" r="10" className="b-avatar" />
                <path d="M34.5 44.5l1-3.5h9l1 3.5a2.7 2.7 0 0 1-5.5 0 2.7 2.7 0 0 1-5.5 0zM36 47.5v5h8v-5" className="b-check b-fino" />
                <text x="56" y="45" className="b-t b-t-claro b-forte">Loja Exemplo</text>
                <text x="56" y="57" className="b-t b-t-claro b-mini">Atendimento com IA</text>
                <g {...em(7)}>
                  <path className="b-bolha-cliente" d="M68 72h82a10 10 0 0 1 10 10v26H68a10 10 0 0 1-10-10V82a10 10 0 0 1 10-10z" />
                  <text x="66" y="86" className="b-t">Tem o tênis</text>
                  <text x="66" y="99" className="b-t">branco no 39?</text>
                  <path d="M144 102l2 2 3.5-3.8M148 102l2 2 3.5-3.8" className={`b-lido ${foi(9) ? 'b-lido-azul' : ''}`} />
                </g>
                <g className="b-digitando" data-on={on(entre(8, 9))}>
                  <rect className="b-bolha" x="24" y="115" width="44" height="22" rx="10" />
                  {[36, 46, 56].map((x, i) => <circle key={x} cx={x} cy="126" r="2.6" className="b-ponto" style={{ animationDelay: `${i * 0.15}s` }} />)}
                </g>
                <g className="b-surge" data-on={on(foi(9))} data-some={on(entre(8, 9))}>
                  <path className="b-bolha" d="M34 115h92a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10H24v-24a10 10 0 0 1 10-10z" />
                  <text x="32" y="129" className="b-t">Tem sim! Separei</text>
                  <text x="32" y="142" className="b-t">um par pra você.</text>
                  <circle cx="136" cy="117" r="8" className="b-sol" />
                  <path d="M136 111.6l1.4 3.9 3.9 1.5-3.9 1.4-1.4 3.9-1.4-3.9-3.9-1.4 3.9-1.5z" className="b-estrela" />
                </g>
                <g {...em(10)}>
                  <rect className="b-bolha" x="24" y="156" width="138" height="62" rx="10" />
                  <rect className="b-vitrine" x="29" y="161" width="50" height="52" rx="7" />
                  <Tenis x={32} y={175} largura={44} cor={foi(10)} />
                  <text x="85" y="180" className="b-t b-forte">Tênis branco</text>
                  <text x="85" y="193" className="b-t b-mini b-suave">R$ 249,90</text>
                  <text x="85" y="207" className="b-t b-mini b-forte b-t-sol">Ver na loja</text>
                </g>
                <g {...em(19)}>
                  <path className="b-bolha" d="M34 225h104a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10H24v-24a10 10 0 0 1 10-10z" />
                  <text x="32" y="239" className="b-t">Pago! Chega quinta.</text>
                  <text x="32" y="252" className="b-t">A nota vai no e-mail.</text>
                </g>
                <rect className="b-folha" x="24" y="292" width="116" height="22" rx="11" />
                <text x="34" y="306.5" className="b-t b-mini b-suave">Mensagem</text>
                <circle cx="152" cy="303" r="10.5" className="b-whats" />
                <path d="M148 303h8M153 299.5l3.5 3.5-3.5 3.5" className="b-seta-envio" />
              </g>

              {/* Navegador com a loja */}
              <g {...parte('loja')}>
                <rect className="b-aparelho" x="184" y="24" width="200" height="172" rx="10" />
                <path className="b-barra" d="M184.8 34a9.2 9.2 0 0 1 9.2-9.2h180a9.2 9.2 0 0 1 9.2 9.2v8H184.8z" />
                {['coral', 'sol', 'mata'].map((c, i) => <circle key={c} cx={194 + i * 8} cy="33.5" r="2.5" style={{ fill: `var(--chip-${c})` }} />)}
                <text x="222" y="36.7" className="b-t b-mini b-suave">loja.exemplo.com</text>
                <g {...em(20)}>
                  <rect className="b-whats" x="332" y="26.8" width="47" height="13.5" rx="6.7" />
                  <text x="355.5" y="37" className="b-t b-t-claro b-mini b-forte" textAnchor="middle">No ar</text>
                </g>
                <rect className="b-vitrine" x="194" y="52" width="78" height="98" rx="8" />
                <circle className="b-palco" data-on={on(foi(11))} cx="233" cy="99" r="30" />
                <ellipse className="b-sombra" cx="233" cy="122" rx="28" ry="3" />
                <g className="b-flutua" data-on={on(foi(11))}><Tenis x={200} y={83} largura={66} cor={foi(11)} /></g>
                <g {...em(11)}>
                  <text x="282" y="64" className="b-t b-forte">Tênis branco</text>
                  <text x="282" y="82" className="b-t b-grande b-forte">R$ 249,90</text>
                </g>
                {[38, 39, 40].map((n, i) => (
                  <g key={n}>
                    <rect x={282 + i * 25} y="92" width="22" height="18" rx="5" className={n === 39 && foi(11) ? 'b-sol' : 'b-vitrine'} />
                    <text x={293 + i * 25} y="105" className={`b-t b-mini b-forte ${n === 39 && foi(11) ? 'b-t-on-sol' : ''}`} textAnchor="middle">{n}</text>
                  </g>
                ))}
                <g className="b-botao" data-on={on(entre(12, 13))}>
                  <rect x="282" y="122" width="93" height="26" rx="13" className={pago ? 'b-pago' : 'b-sol'} />
                  <text x="328.5" y="139" className={`b-t b-forte ${pago ? 'b-t-claro' : 'b-t-on-sol'}`} textAnchor="middle">
                    {pago ? 'Pago no Pix ✓' : 'Comprar'}
                  </text>
                </g>
                <text x="194" y="170" className="b-t b-mini b-suave">Frete calculado pelo CEP</text>
                <rect className="b-trilho" x="194" y="178" width="180" height="6" rx="3" />
                <rect className="b-sol b-enche" x="194" y="178" width={pago ? 180 : foi(11) ? 110 : 24} height="6" rx="3" />
                <g className="b-toque" data-on={on(entre(12, 14))}>
                  <circle cx="352" cy="138" r="12" className="b-anel" />
                  <path d="M348 134l0 15 3.6-3.4 2.4 5.6 2.6-1.1-2.4-5.4h5z" className="b-cursor" />
                </g>
              </g>

              {/* Do link do WhatsApp para a loja */}
              <path className="b-fio" pathLength={1} data-on={on(foi(10))} d="M162 187C176 187 164 104 184 104" />
              <circle r="4" className="b-viajante" data-on={on(entre(10, 12))}
                style={{ offsetPath: "path('M162 187C176 187 164 104 184 104')" }} />

              {/* Integração */}
              <g {...parte('integracao')}>
                <text x="212" y="214" className="b-t b-mini b-forte b-suave">Integração</text>
                <path className="b-fio-base" d="M200 197V301" />
                <path className="b-fio" pathLength={1} data-on={on(foi(14))} d="M200 197V301" />
                <circle r="4" className="b-viajante b-viajante-longo" data-on={on(entre(14, 17))}
                  style={{ offsetPath: "path('M200 197V301')" }} />
                {[
                  { k: 14, y: 222, cor: 'coral', texto: 'Estoque: 7 → 6 pares', icone: 'M0-6l6 3v6l-6 3-6-3v-6zM-6-3l6 3 6-3M0 0v6' },
                  { k: 15, y: 255, cor: 'lilas', texto: 'Nota fiscal emitida', icone: 'M-5-6h7l3 3v9H-5zM-2-1h4M-2 2.5h4' },
                  { k: 16, y: 288, cor: 'mar', texto: 'Entrega agendada', icone: 'M-7-4h8v7h-8zM1-1h3.5l2.5 2.5V3H1M-4 5.5a1.6 1.6 0 1 0 0-.1M4 5.5a1.6 1.6 0 1 0 0-.1' },
                ].map((c) => (
                  <g key={c.k} style={{ '--c': `var(--chip-${c.cor})` } as CSSProperties}>
                    <path className="b-fio-curto" data-on={on(foi(c.k))} d={`M200 ${c.y + 14}h12`} />
                    <rect className="b-cartao" data-on={on(foi(c.k))} x="212" y={c.y} width="172" height="28" rx="9" />
                    <rect className="b-mancha b-mancha-forte" x="217" y={c.y + 4} width="22" height="20" rx="6" />
                    <path d={c.icone} transform={`translate(228 ${c.y + 14})`} className="b-icone b-traco-cor b-fino" />
                    <text x="245" y={c.y + 18} className={`b-t ${foi(c.k) ? '' : 'b-espera'}`}>{c.texto}</text>
                    <circle cx="371" cy={c.y + 14} r="6.5" className="b-vaga" />
                    <g className="b-estala" data-on={on(foi(c.k))}>
                      <circle cx="371" cy={c.y + 14} r="7" className="b-sol" />
                      <path d={`M367.5 ${c.y + 14}l2.4 2.4 4.4-4.6`} className="b-check" />
                    </g>
                  </g>
                ))}
              </g>

              {/* Painel: já abre com as vendas do dia, e a nova entra por cima */}
              <g {...parte('painel')}>
                <rect className="b-aparelho" x="16" y="340" width="180" height="140" rx="14" />
                <text x="30" y="361" className="b-t b-forte">Painel</text>
                <text x="182" y="361" className="b-t b-mini b-suave" textAnchor="end">hoje</text>
                <text x="30" y="380" className="b-t b-grande b-forte">{vendeu ? 'R$ 1.499,40' : 'R$ 1.249,50'}</text>
                <text x="182" y="380" className="b-t b-mini b-suave" textAnchor="end">{vendeu ? '6 vendas' : '5 vendas'}</text>
                <path d="M30 441.5h152" className="b-icone b-guia" />
                {[20, 29, 16, 35, 26].map((h, i) => (
                  <rect key={i} x={32 + i * 25} y={440 - h} width="17" height={h} rx="4" className="b-coluna" />
                ))}
                <rect x="157" y={vendeu ? 392 : 418} width="17" height={vendeu ? 48 : 22} rx="4" className="b-sol b-cresce" />
                <path d="M40.5 414L65.5 405 90.5 418 115.5 399 140.5 408" className="b-icone b-linha" />
                <circle cx="35" cy="458.5" r="4" className={vendeu ? 'b-sol' : 'b-coluna'} />
                <text x="44" y="462" className="b-t b-mini">{vendeu ? 'Pedido 128 pago' : 'Pedido 127 pago'}</text>
                <text x="182" y="462" className="b-t b-mini b-forte" textAnchor="end">R$ 249,90</text>
              </g>

              {/* Testes: a lista já está lá, esperando a vez */}
              <g {...parte('testes')}>
                <rect className="b-aparelho" x="212" y="340" width="172" height="140" rx="14" />
                <text x="226" y="361" className="b-t b-forte">Testes</text>
                <text x="370" y="361" className="b-t b-mini b-suave" textAnchor="end">{testou ? 'tudo certo' : 'na fila'}</text>
                {['o Pix confirma o pedido', 'o estoque baixa 1 par', 'a nota sai com o CPF'].map((nome, i) => (
                  <g key={nome}>
                    <circle cx="232" cy={380 + i * 18} r="5.5" className="b-vaga" />
                    <g className="b-estala" data-on={on(testou)} style={{ transitionDelay: testou ? `${i * 200}ms` : '0ms' }}>
                      <circle cx="232" cy={380 + i * 18} r="6" className="b-ok" />
                      <path d={`M229.2 ${380 + i * 18}l2 2 3.6-3.9`} className="b-check-claro" />
                    </g>
                    <text x="244" y={383.5 + i * 18} className="b-t b-mini">{nome}</text>
                  </g>
                ))}
                <rect x="226" y="434" width="144" height="8" rx="4" className="b-trilho" />
                <rect x="226" y="434" width={testou ? 144 : 14} height="8" rx="4" className="b-sol b-enche" />
                <text x="226" y="462" className="b-t b-mini b-forte">{testou ? '128 de 128 passando' : '128 prontos para rodar'}</text>
              </g>
            </g>
          </g>
        </svg>
        {/* As partes tocáveis ficam por cima do desenho, como botões de verdade: teclado e leitor de tela alcançam. */}
        {PARTES.map((p) => (
          <button key={p.id} type="button" className="bancada-parte" aria-pressed={escolhida === p.id}
            aria-label={`${p.nome}: ${p.id === 'marca' ? 'troca a cor do desenho' : p.texto}`}
            style={{
              left: `${p.area[0] / 4}%`, top: `${((p.area[1] - 10) / 612) * 100}%`,
              width: `${p.area[2] / 4}%`, height: `${(p.area[3] / 612) * 100}%`,
            }}
            onPointerEnter={doMouse(() => escolher(p.id))}
            onPointerLeave={doMouse(() => soltar(SOLTA_MOUSE))}
            onClick={() => {
              if (p.id === 'marca') setCor((c) => (c + 1) % CORES.length)
              escolher(p.id, SOLTA_TOQUE)
            }}
          />
        ))}
      </div>
    </figure>
  )
}
